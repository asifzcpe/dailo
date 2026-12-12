<?php

namespace App\Services;

use App\Enums\AuditAction;
use App\Enums\EarningType;
use App\Enums\PaymentKind;
use App\Models\AuditLog;
use App\Models\Business;
use App\Models\Income;
use App\Models\Staff;
use App\Models\StaffEarning;
use App\Models\StaffPayment;
use App\Models\User;
use App\Support\Money;
use Carbon\CarbonImmutable;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

/**
 * Staff balance = earned (commission on incomes + salary and wage rows) − paid.
 * Above zero the business owes the staff member (পাওনা); below zero it is an advance (অগ্রিম).
 */
class StaffPaymentService
{
    public function __construct(
        private LedgerService $ledger,
        private DailyClosingService $closings,
    ) {}

    /**
     * Balances for many staff in three aggregate queries.
     *
     * @param  list<int>|null  $staffIds
     * @return array<int, array{commission: int, salary: int, wage: int, earned: int, paid: int, balance: int}>
     */
    public function balances(Business $business, ?array $staffIds = null): array
    {
        $scope = fn ($q) => $q->where('business_id', $business->id)
            ->whereNull('voided_at')
            ->when($staffIds !== null, fn ($q) => $q->whereIn('staff_id', $staffIds));

        $commission = Income::query()->tap($scope)
            ->groupBy('staff_id')->selectRaw('staff_id, SUM(commission_amount) as total')
            ->pluck('total', 'staff_id');

        $earnings = StaffEarning::query()->tap($scope)
            ->groupBy('staff_id', 'type')->selectRaw('staff_id, type, SUM(amount) as total')
            ->get();

        $paid = StaffPayment::query()->tap($scope)
            ->groupBy('staff_id')->selectRaw('staff_id, SUM(amount) as total')
            ->pluck('total', 'staff_id');

        $ids = $staffIds ?? $business->staff()->pluck('id')->all();
        $result = [];

        foreach ($ids as $id) {
            $salary = (int) $earnings->where('staff_id', $id)->where('type', EarningType::MonthlySalary)->sum('total');
            $wage = (int) $earnings->where('staff_id', $id)->where('type', EarningType::DailyWage)->sum('total');
            $c = (int) ($commission[$id] ?? 0);
            $earned = $c + $salary + $wage;
            $p = (int) ($paid[$id] ?? 0);

            $result[$id] = [
                'commission' => $c,
                'salary' => $salary,
                'wage' => $wage,
                'earned' => $earned,
                'paid' => $p,
                'balance' => $earned - $p,
            ];
        }

        return $result;
    }

    public function balance(Staff $staff): int
    {
        return $this->balances($staff->business, [$staff->id])[$staff->id]['balance'];
    }

    /**
     * Pay a staff member. A settlement can't exceed what is owed; anything beyond that
     * must be given knowingly as an advance. "Pay all" must match the amount the owner saw.
     *
     * @param  array{amount: int, kind: string, payment_method: string, date: string, note?: string|null, idempotency_key?: string|null, expected_balance?: int|null}  $data
     */
    public function pay(Business $business, Staff $staff, array $data, User $user): StaffPayment
    {
        if (! empty($data['idempotency_key']) && ($existing = StaffPayment::where('idempotency_key', $data['idempotency_key'])->first())) {
            return $existing;
        }

        $this->accrueMonthlySalary($staff);

        try {
            return DB::transaction(function () use ($business, $staff, $data, $user) {
                // Serialize payments per staff member so two taps can't both pass the balance check.
                Staff::whereKey($staff->id)->lockForUpdate()->first();

                $owed = max(0, $this->balance($staff));

                if (array_key_exists('expected_balance', $data) && $data['expected_balance'] !== null && $data['expected_balance'] !== $owed) {
                    throw ValidationException::withMessages(['amount' => __('app.payment.balance_changed')]);
                }

                if ($data['kind'] === PaymentKind::Settlement->value && $data['amount'] > $owed) {
                    throw ValidationException::withMessages(['amount' => __('app.payment.more_than_owed')]);
                }

                return $this->ledger->save($business, StaffPayment::class, [
                    'staff_id' => $staff->id,
                    'date' => $data['date'],
                    'amount' => $data['amount'],
                    'kind' => $data['kind'],
                    'payment_method' => $data['payment_method'],
                    'note' => $data['note'] ?? null,
                    'idempotency_key' => $data['idempotency_key'] ?? null,
                ], $user);
            });
        } catch (UniqueConstraintViolationException $e) {
            if (! empty($data['idempotency_key']) && ($existing = StaffPayment::where('idempotency_key', $data['idempotency_key'])->first())) {
                return $existing;
            }

            throw $e;
        }
    }

    /**
     * Create the salary rows for every finished month not yet counted. Runs from a daily
     * schedule and before any balance is shown, and is safe to run any number of times.
     *
     * Rules: counting starts from the later of the joining date and the day the staff member
     * was added to the app; a part month is prorated by calendar days; the salary in force
     * when the month is counted applies to that whole month.
     */
    public function accrueMonthlySalary(Staff $staff, ?CarbonImmutable $today = null): int
    {
        if (! $staff->compensation_type->earnsMonthlySalary() || $staff->monthly_salary <= 0) {
            return 0;
        }

        $today ??= CarbonImmutable::today();
        $start = CarbonImmutable::parse(max($staff->joined_on, $staff->created_at->toDateString()));
        $leftOn = $staff->left_on ? CarbonImmutable::parse($staff->left_on) : null;
        $lastFinished = $today->startOfMonth()->subMonth();

        $done = StaffEarning::active()
            ->where('staff_id', $staff->id)
            ->where('type', EarningType::MonthlySalary)
            ->pluck('period_start')
            ->flip();

        $created = 0;

        for ($month = $start->startOfMonth(); $month->lte($lastFinished); $month = $month->addMonth()) {
            if ($leftOn && $leftOn->lt($month)) {
                break;
            }
            if ($done->has($month->toDateString())) {
                continue;
            }

            $from = $start->max($month);
            $to = $leftOn ? $leftOn->min($month->endOfMonth()) : $month->endOfMonth();
            $days = (int) $from->diffInDays($to->startOfDay()) + 1;
            $amount = Money::divRound($staff->monthly_salary * $days, $month->daysInMonth);

            try {
                DB::transaction(function () use ($staff, $month, $days, $amount) {
                    $earning = StaffEarning::create([
                        'business_id' => $staff->business_id,
                        'staff_id' => $staff->id,
                        'type' => EarningType::MonthlySalary,
                        'period_start' => $month->toDateString(),
                        'period_end' => $month->endOfMonth()->toDateString(),
                        'amount' => $amount,
                        'rate_snapshot' => $staff->monthly_salary,
                        'days_counted' => $days,
                        'created_by' => $staff->business->owner_id,
                    ]);
                    AuditLog::record($earning, $staff->business_id, null, AuditAction::Created, null, $earning->only(['staff_id', 'type', 'period_start', 'amount', 'days_counted']));
                });
                $created++;
            } catch (UniqueConstraintViolationException) {
                // Another request counted this month first.
            }
        }

        return $created;
    }

    public function accrueForBusiness(Business $business): void
    {
        $business->staff()
            ->whereIn('compensation_type', ['monthly', 'hybrid'])
            ->where('monthly_salary', '>', 0)
            ->with('business')
            ->get()
            ->each(fn (Staff $staff) => $this->accrueMonthlySalary($staff));
    }

    /**
     * Salary earned so far in an unfinished month — an estimate for reports, never stored.
     */
    public function salaryEstimate(Staff $staff, CarbonImmutable $monthStart, CarbonImmutable $upTo): int
    {
        if (! $staff->compensation_type->earnsMonthlySalary() || $staff->monthly_salary <= 0) {
            return 0;
        }

        $start = CarbonImmutable::parse(max($staff->joined_on, $staff->created_at->toDateString()))->max($monthStart);
        $end = $staff->left_on ? CarbonImmutable::parse($staff->left_on)->min($upTo) : $upTo;

        if ($end->lt($start)) {
            return 0;
        }

        $days = (int) $start->diffInDays($end) + 1;

        return Money::divRound($staff->monthly_salary * $days, $monthStart->daysInMonth);
    }

    /**
     * Mark whether a daily-wage staff member worked on a date. One wage row per staff per day.
     */
    public function setAttendance(Business $business, Staff $staff, string $date, bool $worked, User $user, ?string $reason = null): void
    {
        if (! $staff->compensation_type->earnsDailyWage()) {
            return;
        }

        DB::transaction(function () use ($business, $staff, $date, $worked, $user, $reason) {
            $existing = StaffEarning::active()
                ->where('staff_id', $staff->id)
                ->where('type', EarningType::DailyWage)
                ->where('period_start', $date)
                ->lockForUpdate()
                ->first();

            if ($worked && ! $existing && $staff->daily_wage > 0) {
                try {
                    $earning = StaffEarning::create([
                        'business_id' => $business->id,
                        'staff_id' => $staff->id,
                        'type' => EarningType::DailyWage,
                        'period_start' => $date,
                        'period_end' => $date,
                        'amount' => $staff->daily_wage,
                        'rate_snapshot' => $staff->daily_wage,
                        'days_counted' => 1,
                        'created_by' => $user->id,
                    ]);
                } catch (UniqueConstraintViolationException) {
                    return;
                }
                AuditLog::record($earning, $business->id, $user, AuditAction::Attendance, null, ['worked' => true, 'date' => $date, 'amount' => $earning->amount], $reason);
            } elseif (! $worked && $existing) {
                $existing->markVoided($user, $reason ?? 'absent');
                AuditLog::record($existing, $business->id, $user, AuditAction::Attendance, ['worked' => true, 'date' => $date], ['worked' => false], $reason);
            } else {
                return;
            }

            $this->closings->refreshIfClosed($business, $date);
        });
    }
}
