<?php

namespace App\Http\Controllers;

use App\Enums\PaymentMethod;
use App\Http\Requests\StoreExpenseRequest;
use App\Http\Requests\VoidRecordRequest;
use App\Models\Business;
use App\Models\Expense;
use App\Models\ExpenseCategory;
use App\Services\DailyClosingService;
use App\Services\LedgerService;
use App\Support\BusinessContext;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ExpenseController extends Controller
{
    public function __construct(private LedgerService $ledger) {}

    public function create(Request $request, Business $business): Response
    {
        return Inertia::render('expenses/create', $this->formProps($business, $request->filled('date') ? (string) $request->query('date') : now()->toDateString(), null));
    }

    public function store(StoreExpenseRequest $request, Business $business): RedirectResponse
    {
        $expense = $this->ledger->save($business, Expense::class, $request->attributesForSave(), $request->user(), reason: $request->validated('reason'));

        Inertia::flash('toast', ['type' => 'success', 'message' => __('app.toast.expense_saved')]);

        return to_route('expenses.create', ['business' => $business, 'date' => $expense->date]);
    }

    public function edit(Business $business, Expense $expense): Response
    {
        abort_if($expense->isVoided(), 404);

        return Inertia::render('expenses/create', $this->formProps($business, $expense->date, $expense));
    }

    public function update(StoreExpenseRequest $request, Business $business, Expense $expense): RedirectResponse
    {
        abort_if($expense->isVoided(), 404);

        $this->ledger->save($business, Expense::class, $request->attributesForSave(), $request->user(), $expense, $request->validated('reason'));

        Inertia::flash('toast', ['type' => 'success', 'message' => __('app.toast.corrected')]);

        return to_route('transactions.index', $business);
    }

    public function void(VoidRecordRequest $request, Business $business, Expense $expense, BusinessContext $context, DailyClosingService $closings): RedirectResponse
    {
        abort_if($expense->isVoided(), 404);
        $closings->assertWritable($business, $expense->date, $context, $request->validated('reason'));

        $this->ledger->void($business, $expense, $request->user(), $request->validated('reason'));

        Inertia::flash('toast', ['type' => 'success', 'message' => __('app.toast.voided')]);

        return back();
    }

    /**
     * @return array<string, mixed>
     */
    private function formProps(Business $business, string $date, ?Expense $expense): array
    {
        return [
            'date' => $date,
            'isClosed' => $business->isClosedOn($date),
            'idempotencyKey' => (string) Str::uuid(),
            'categories' => $business->expenseCategories()->available()->get()
                ->map(fn (ExpenseCategory $c) => ['id' => $c->id, 'label' => $c->label, 'icon' => $c->icon]),
            'methods' => PaymentMethod::values(),
            'expense' => $expense?->only(['id', 'expense_category_id', 'amount', 'date', 'payment_method', 'note']),
        ];
    }
}
