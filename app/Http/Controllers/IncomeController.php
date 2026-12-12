<?php

namespace App\Http\Controllers;

use App\Enums\IncomeEntryType;
use App\Http\Requests\StoreIncomeRequest;
use App\Http\Requests\VoidRecordRequest;
use App\Models\Business;
use App\Models\Income;
use App\Models\Staff;
use App\Services\DailyClosingService;
use App\Services\IncomeService;
use App\Support\BusinessContext;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class IncomeController extends Controller
{
    public function __construct(private IncomeService $incomes) {}

    public function create(Request $request, Business $business, BusinessContext $context): Response
    {
        $date = $context->isOwner() && $request->filled('date') ? (string) $request->query('date') : now()->toDateString();

        return Inertia::render('incomes/create', [
            ...$this->formProps($business, $context, $date),
            'income' => null,
            'preselect' => $request->integer('staff') ?: null,
        ]);
    }

    public function store(StoreIncomeRequest $request, Business $business): RedirectResponse
    {
        $staff = $business->staff()->findOrFail($request->validated('staff_id'));
        $income = $this->incomes->record($business, $staff, $request->incomeData(), $request->user());

        Inertia::flash('toast', ['type' => 'success', 'message' => __('app.toast.income_saved', ['name' => $staff->name])]);

        return to_route('incomes.create', ['business' => $business, 'date' => $income->date]);
    }

    public function edit(Business $business, Income $income, BusinessContext $context): Response
    {
        Gate::authorize('correct', $income);

        return Inertia::render('incomes/create', [
            ...$this->formProps($business, $context, $income->date),
            'income' => $income->only(['id', 'staff_id', 'date', 'entry_type', 'amount', 'payment_method', 'description', 'commission_bps']),
            'preselect' => $income->staff_id,
        ]);
    }

    public function update(StoreIncomeRequest $request, Business $business, Income $income): RedirectResponse
    {
        Gate::authorize('correct', $income);

        $staff = $business->staff()->findOrFail($request->validated('staff_id'));
        $this->incomes->record($business, $staff, $request->incomeData(), $request->user(), $income);

        Inertia::flash('toast', ['type' => 'success', 'message' => __('app.toast.corrected')]);

        return $request->user()->id === $business->owner_id
            ? to_route('transactions.index', $business)
            : to_route('me', $business);
    }

    public function void(VoidRecordRequest $request, Business $business, Income $income, BusinessContext $context, DailyClosingService $closings): RedirectResponse
    {
        Gate::authorize('correct', $income);
        $closings->assertWritable($business, $income->date, $context, $request->validated('reason'));

        $this->incomes->void($business, $income, $request->user(), $request->validated('reason'));

        Inertia::flash('toast', ['type' => 'success', 'message' => __('app.toast.voided')]);

        return back();
    }

    /**
     * @return array<string, mixed>
     */
    private function formProps(Business $business, BusinessContext $context, string $date): array
    {
        $staffQuery = $business->staff()->active()->orderByDesc('is_owner')->orderBy('name');
        if (! $context->isOwner()) {
            $staffQuery->whereKey($context->staffProfile->id);
        }

        // What is already recorded that day, so the screen can steer away from double counting.
        $recorded = Income::active()
            ->where('business_id', $business->id)
            ->where('date', $date)
            ->groupBy('staff_id')
            ->selectRaw("staff_id, SUM(amount) as total, MAX(CASE WHEN entry_type = 'daily_total' THEN id END) as daily_total_id, COUNT(*) as entries")
            ->get()
            ->keyBy('staff_id');

        return [
            'date' => $date,
            'isOwner' => $context->isOwner(),
            'isClosed' => $business->isClosedOn($date),
            'idempotencyKey' => (string) Str::uuid(),
            'staff' => $staffQuery->get()->map(fn (Staff $s) => [
                'id' => $s->id,
                'name' => $s->name,
                'photo_url' => $s->photo_url,
                'is_owner' => $s->is_owner,
                'compensation_type' => $s->compensation_type,
                'commission_bps' => $s->currentCommissionBps(),
                'recorded_total' => (int) ($recorded[$s->id]->total ?? 0),
                'daily_total_id' => isset($recorded[$s->id]->daily_total_id) ? (int) $recorded[$s->id]->daily_total_id : null,
                'entries' => (int) ($recorded[$s->id]->entries ?? 0),
            ]),
            'entryTypes' => IncomeEntryType::values(),
        ];
    }
}
