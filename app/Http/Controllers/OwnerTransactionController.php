<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreOwnerTransactionRequest;
use App\Http\Requests\VoidRecordRequest;
use App\Models\Business;
use App\Models\OwnerTransaction;
use App\Services\DailyClosingService;
use App\Services\LedgerService;
use App\Services\ReportService;
use App\Support\BusinessContext;
use App\Support\Money;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class OwnerTransactionController extends Controller
{
    public function __construct(private LedgerService $ledger) {}

    public function create(Request $request, Business $business, ReportService $reports): Response
    {
        return Inertia::render('owner-money/create', [
            'date' => now()->toDateString(),
            'type' => $request->query('type') === 'deposit' ? 'deposit' : 'withdrawal',
            'idempotencyKey' => (string) Str::uuid(),
            'cash' => $reports->cashBalances($business, now()->toDateString()),
        ]);
    }

    public function store(StoreOwnerTransactionRequest $request, Business $business): RedirectResponse
    {
        $this->ledger->save($business, OwnerTransaction::class, [
            'type' => $request->validated('type'),
            'date' => $request->validated('date'),
            'amount' => Money::fromTaka($request->validated('amount')),
            'payment_method' => $request->validated('payment_method'),
            'note' => $request->validated('note'),
            'idempotency_key' => $request->validated('idempotency_key'),
        ], $request->user(), reason: $request->validated('reason'));

        Inertia::flash('toast', ['type' => 'success', 'message' => __('app.toast.saved')]);

        return to_route('dashboard', $business);
    }

    public function void(VoidRecordRequest $request, Business $business, OwnerTransaction $ownerTransaction, BusinessContext $context, DailyClosingService $closings): RedirectResponse
    {
        abort_if($ownerTransaction->isVoided(), 404);
        $closings->assertWritable($business, $ownerTransaction->date, $context, $request->validated('reason'));

        $this->ledger->void($business, $ownerTransaction, $request->user(), $request->validated('reason'));

        Inertia::flash('toast', ['type' => 'success', 'message' => __('app.toast.voided')]);

        return back();
    }
}
