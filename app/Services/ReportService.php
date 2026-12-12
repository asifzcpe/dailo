<?php

namespace App\Services;

use App\Enums\EarningType;
use App\Enums\OwnerTransactionType;
use App\Enums\PaymentKind;
use App\Enums\PaymentMethod;
use App\Models\Business;
use App\Models\Expense;
use App\Models\ExpenseCategory;
use App\Models\Income;
use App\Models\OwnerTransaction;
use App\Models\Staff;
use App\Models\StaffEarning;
use App\Models\StaffPayment;
use Carbon\CarbonImmutable;
use Illuminate\Contracts\Pagination\Paginator;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;

/**
 * All totals come from SQL aggregates over active (non-voided) rows.
 *
 *  - Remaining income for a day = income − commission − wages earned − expenses
 *  - Net profit for a period    = income − expenses − commission − wages − salary
 *  - Cash per payment method    = opening + deposits + income − expenses − staff payments − withdrawals
 *
 * Staff payments and owner withdrawals never reduce profit.
 */
class ReportService
{
    public function __construct(private StaffPaymentService $payments) {}

    /**
     * @return array<string, mixed>
     */
    public function daySummary(Business $business, string $date): array
    {
        $incomes = $this->active(Income::query(), $business)->where('date', $date);

        $byStaff = (clone $incomes)
            ->groupBy('staff_id')
            ->selectRaw('staff_id, SUM(amount) as income, SUM(commission_amount) as commission, COUNT(*) as entries')
            ->get()
            ->keyBy('staff_id');

        $wages = $this->active(StaffEarning::query(), $business)
            ->where('type', EarningType::DailyWage)
            ->where('period_start', $date)
            ->pluck('amount', 'staff_id');

        $incomeTotal = (int) $byStaff->sum('income');
        $commission = (int) $byStaff->sum('commission');
        $wageTotal = (int) $wages->sum();
        $expenseTotal = (int) $this->active(Expense::query(), $business)->where('date', $date)->sum('amount');
        $paidTotal = (int) $this->active(StaffPayment::query(), $business)->where('date', $date)->sum('amount');

        $staffRows = [];
        foreach ($byStaff->keys()->merge($wages->keys())->unique() as $staffId) {
            $staffRows[$staffId] = [
                'income' => (int) ($byStaff[$staffId]->income ?? 0),
                'commission' => (int) ($byStaff[$staffId]->commission ?? 0),
                'wage' => (int) ($wages[$staffId] ?? 0),
                'entries' => (int) ($byStaff[$staffId]->entries ?? 0),
            ];
        }

        return [
            'date' => $date,
            'income' => $incomeTotal,
            'commission' => $commission,
            'wages' => $wageTotal,
            'staff_earned' => $commission + $wageTotal,
            'expenses' => $expenseTotal,
            'staff_paid' => $paidTotal,
            'remaining' => $incomeTotal - $commission - $wageTotal - $expenseTotal,
            'income_by_method' => $this->byMethod((clone $incomes)),
            'expense_by_method' => $this->byMethod($this->active(Expense::query(), $business)->where('date', $date)),
            'by_staff' => $staffRows,
            'cash' => $this->cashBalances($business, $date),
        ];
    }

    /**
     * Money that should be in each place (drawer, bKash…) at the end of a date.
     *
     * @return array<string, int>
     */
    public function cashBalances(Business $business, string $upTo): array
    {
        $in = fn (Builder $q) => $this->byMethod($this->active($q, $business)->where('date', '<=', $upTo));

        $incomes = $in(Income::query());
        $expenses = $in(Expense::query());
        $paid = $in(StaffPayment::query());
        $added = $in(OwnerTransaction::query()->whereIn('type', [OwnerTransactionType::Opening, OwnerTransactionType::Deposit]));
        $withdrawn = $in(OwnerTransaction::query()->where('type', OwnerTransactionType::Withdrawal));

        $result = [];
        foreach (PaymentMethod::values() as $method) {
            $result[$method] = $incomes[$method] + $added[$method] - $expenses[$method] - $paid[$method] - $withdrawn[$method];
        }

        return $result;
    }

    /**
     * @return array{income: int, commission: int, wages: int, salary: int, expenses: int, profit: int, salary_is_estimate: bool}
     */
    public function periodTotals(Business $business, string $from, string $to): array
    {
        $incomes = $this->active(Income::query(), $business)->whereBetween('date', [$from, $to])
            ->selectRaw('COALESCE(SUM(amount), 0) as income, COALESCE(SUM(commission_amount), 0) as commission')
            ->first();

        $earnings = $this->active(StaffEarning::query(), $business)->whereBetween('period_start', [$from, $to])
            ->groupBy('type')->selectRaw('type, SUM(amount) as total')->pluck('total', 'type');

        $expenses = (int) $this->active(Expense::query(), $business)->whereBetween('date', [$from, $to])->sum('amount');

        $salary = (int) ($earnings[EarningType::MonthlySalary->value] ?? 0);
        $estimate = false;

        // Salary for the running month is counted only when it ends; until then show an estimate.
        $today = CarbonImmutable::today();
        $currentMonth = $today->startOfMonth();
        if ($from <= $today->toDateString() && $to >= $currentMonth->toDateString()) {
            $salary += $this->currentMonthSalaryEstimate($business, $currentMonth, $today->min(CarbonImmutable::parse($to)));
            $estimate = true;
        }

        $income = (int) $incomes->income;
        $commission = (int) $incomes->commission;
        $wages = (int) ($earnings[EarningType::DailyWage->value] ?? 0);

        return [
            'income' => $income,
            'commission' => $commission,
            'wages' => $wages,
            'salary' => $salary,
            'expenses' => $expenses,
            'profit' => $income - $expenses - $commission - $wages - $salary,
            'salary_is_estimate' => $estimate,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function monthReport(Business $business, CarbonImmutable $month): array
    {
        $from = $month->startOfMonth()->toDateString();
        $to = $month->endOfMonth()->toDateString();

        $incomeByDay = $this->active(Income::query(), $business)->whereBetween('date', [$from, $to])
            ->groupBy('date')->selectRaw('date, SUM(amount) as total')->pluck('total', 'date');
        $expenseByDay = $this->active(Expense::query(), $business)->whereBetween('date', [$from, $to])
            ->groupBy('date')->selectRaw('date, SUM(amount) as total')->pluck('total', 'date');

        $trend = [];
        for ($d = $month->startOfMonth(); $d->lte($month->endOfMonth()); $d = $d->addDay()) {
            $key = $d->toDateString();
            $trend[] = ['date' => $key, 'income' => (int) ($incomeByDay[$key] ?? 0), 'expense' => (int) ($expenseByDay[$key] ?? 0)];
        }

        $categories = ExpenseCategory::where('business_id', $business->id)->get()->keyBy('id');
        $breakdown = $this->active(Expense::query(), $business)->whereBetween('date', [$from, $to])
            ->groupBy('expense_category_id')->selectRaw('expense_category_id, SUM(amount) as total')
            ->orderByDesc('total')->get()
            ->map(fn ($row) => [
                'category' => $categories[$row->expense_category_id]->label ?? '',
                'icon' => $categories[$row->expense_category_id]->icon ?? 'circle',
                'total' => (int) $row->total,
            ])->values()->all();

        return [
            'month' => $month->format('Y-m'),
            'totals' => $this->periodTotals($business, $from, $to),
            'trend' => $trend,
            'expense_breakdown' => $breakdown,
            ...$this->staffDebts($business),
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function yearReport(Business $business, int $year): array
    {
        $months = [];
        for ($m = 1; $m <= 12; $m++) {
            $month = CarbonImmutable::create($year, $m, 1);
            if ($month->gt(CarbonImmutable::today())) {
                break;
            }
            $months[] = ['month' => $month->format('Y-m'), ...$this->periodTotals($business, $month->toDateString(), $month->endOfMonth()->toDateString())];
        }

        $sum = fn (string $k) => array_sum(array_column($months, $k));

        return [
            'year' => $year,
            'months' => $months,
            'totals' => [
                'income' => $sum('income'),
                'expenses' => $sum('expenses'),
                'staff_cost' => $sum('commission') + $sum('wages') + $sum('salary'),
                'profit' => $sum('profit'),
            ],
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function staffReport(Business $business, Staff $staff, string $from, string $to): array
    {
        $this->payments->accrueMonthlySalary($staff);

        $incomes = Income::active()->where('staff_id', $staff->id)->whereBetween('date', [$from, $to])
            ->selectRaw('COALESCE(SUM(amount), 0) as income, COALESCE(SUM(commission_amount), 0) as commission')->first();
        $earnings = StaffEarning::active()->where('staff_id', $staff->id)->whereBetween('period_start', [$from, $to])
            ->groupBy('type')->selectRaw('type, SUM(amount) as total')->pluck('total', 'type');
        $paid = StaffPayment::active()->where('staff_id', $staff->id)->whereBetween('date', [$from, $to])
            ->groupBy('kind')->selectRaw('kind, SUM(amount) as total')->pluck('total', 'kind');

        $balance = $this->payments->balance($staff);

        return [
            'from' => $from,
            'to' => $to,
            'income' => (int) $incomes->income,
            'commission' => (int) $incomes->commission,
            'salary' => (int) ($earnings[EarningType::MonthlySalary->value] ?? 0),
            'wages' => (int) ($earnings[EarningType::DailyWage->value] ?? 0),
            'advances' => (int) ($paid[PaymentKind::Advance->value] ?? 0),
            'paid' => (int) (($paid[PaymentKind::Advance->value] ?? 0) + ($paid[PaymentKind::Settlement->value] ?? 0)),
            'balance' => $balance,
        ];
    }

    /**
     * What the business owes its staff in total, and advances given beyond earnings.
     *
     * @return array{outstanding: int, advances: int}
     */
    public function staffDebts(Business $business): array
    {
        $this->payments->accrueForBusiness($business);
        $balances = array_column($this->payments->balances($business), 'balance');

        return [
            'outstanding' => array_sum(array_filter($balances, fn ($b) => $b > 0)),
            'advances' => -array_sum(array_filter($balances, fn ($b) => $b < 0)),
        ];
    }

    /**
     * Every money movement, newest first, for the হিসাব tab.
     *
     * @param  array{type?: string|null, from?: string|null, to?: string|null, staff_id?: int|null}  $filters
     */
    public function feed(Business $business, array $filters, int $perPage = 25): Paginator
    {
        $base = fn (string $table, string $kind, string $label, string $ref) => DB::table($table)
            ->where('business_id', $business->id)
            ->when($filters['from'] ?? null, fn ($q, $v) => $q->where('date', '>=', $v))
            ->when($filters['to'] ?? null, fn ($q, $v) => $q->where('date', '<=', $v))
            ->selectRaw("id, '{$kind}' as kind, date, amount, payment_method, {$label} as label, {$ref} as ref_id, voided_at, void_reason, replaces_id, created_at");

        $parts = [
            'income' => $base('incomes', 'income', 'description', 'staff_id'),
            'expense' => $base('expenses', 'expense', 'note', 'expense_category_id'),
            'payment' => $base('staff_payments', 'payment', 'kind', 'staff_id'),
            'owner' => $base('owner_transactions', 'owner', 'type', 'NULL'),
        ];

        if ($staffId = $filters['staff_id'] ?? null) {
            $parts = ['income' => $parts['income']->where('staff_id', $staffId), 'payment' => $parts['payment']->where('staff_id', $staffId)];
        }

        if (($type = $filters['type'] ?? null) && isset($parts[$type])) {
            $parts = [$type => $parts[$type]];
        }

        $query = array_shift($parts);
        foreach ($parts as $part) {
            $query->unionAll($part);
        }

        return DB::query()->fromSub($query, 'feed')
            ->orderByDesc('date')->orderByDesc('created_at')->orderByDesc('id')
            ->simplePaginate($perPage)
            ->withQueryString();
    }

    /**
     * Give feed rows a human title: the staff member, the expense category, or the owner action.
     *
     * @param  iterable<object>  $rows
     * @return list<array<string, mixed>>
     */
    public function presentFeed(Business $business, iterable $rows): array
    {
        $rows = collect($rows);
        $staff = Staff::where('business_id', $business->id)
            ->whereIn('id', $rows->whereIn('kind', ['income', 'payment'])->pluck('ref_id')->filter()->unique())
            ->get(['id', 'name', 'photo_path'])->keyBy('id');
        $categories = ExpenseCategory::where('business_id', $business->id)
            ->whereIn('id', $rows->where('kind', 'expense')->pluck('ref_id')->filter()->unique())
            ->get()->keyBy('id');

        return $rows->map(function ($row) use ($staff, $categories) {
            $title = match ($row->kind) {
                'income', 'payment' => $staff[$row->ref_id]->name ?? '',
                'expense' => $categories[$row->ref_id]->label ?? '',
                'owner' => OwnerTransactionType::from($row->label)->label(),
            };
            $note = match ($row->kind) {
                'payment' => PaymentKind::from($row->label)->label(),
                'owner' => null,
                default => $row->label,
            };

            return [
                'id' => (int) $row->id,
                'kind' => $row->kind,
                'date' => $row->date,
                'amount' => (int) $row->amount,
                'payment_method' => $row->payment_method,
                'title' => $title,
                'note' => $note,
                'staff_id' => in_array($row->kind, ['income', 'payment'], true) ? (int) $row->ref_id : null,
                'voided' => $row->voided_at !== null,
                'void_reason' => $row->void_reason,
                'is_correction' => $row->replaces_id !== null,
            ];
        })->values()->all();
    }

    private function currentMonthSalaryEstimate(Business $business, CarbonImmutable $monthStart, CarbonImmutable $upTo): int
    {
        return $business->staff()
            ->whereIn('compensation_type', ['monthly', 'hybrid'])
            ->where('monthly_salary', '>', 0)
            ->get()
            ->sum(fn (Staff $staff) => $this->payments->salaryEstimate($staff, $monthStart, $upTo));
    }

    /**
     * @template TModel of \Illuminate\Database\Eloquent\Model
     *
     * @param  Builder<TModel>  $query
     * @return Builder<TModel>
     */
    private function active(Builder $query, Business $business): Builder
    {
        return $query->where('business_id', $business->id)->whereNull('voided_at');
    }

    /**
     * @param  Builder<Model>  $query
     * @return array<string, int>
     */
    private function byMethod(Builder $query): array
    {
        $totals = $query->groupBy('payment_method')
            ->selectRaw('payment_method, SUM(amount) as total')
            ->toBase()
            ->pluck('total', 'payment_method');

        return collect(PaymentMethod::values())
            ->mapWithKeys(fn ($m) => [$m => (int) ($totals[$m] ?? 0)])
            ->all();
    }
}
