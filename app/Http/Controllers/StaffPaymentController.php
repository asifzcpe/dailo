<?php

namespace App\Http\Controllers;

use App\Enums\PaymentMethod;
use App\Http\Requests\StorePaymentRequest;
use App\Http\Requests\VoidRecordRequest;
use App\Models\Business;
use App\Models\Staff;
use App\Models\StaffPayment;
use App\Services\DailyClosingService;
use App\Services\LedgerService;
use App\Services\StaffPaymentService;
use App\Support\BusinessContext;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class StaffPaymentController extends Controller
{
    public function __construct(private StaffPaymentService $payments) {}

    public function create(Business $business, Staff $staff): Response
    {
        $this->payments->accrueMonthlySalary($staff);

        return Inertia::render('payments/create', [
            'staff' => [
                'id' => $staff->id,
                'name' => $staff->name,
                'photo_url' => $staff->photo_url,
                'compensation_type' => $staff->compensation_type,
            ],
            'balance' => $this->payments->balances($business, [$staff->id])[$staff->id],
            'methods' => PaymentMethod::values(),
            'date' => now()->toDateString(),
            'idempotencyKey' => (string) Str::uuid(),
        ]);
    }

    public function store(StorePaymentRequest $request, Business $business, Staff $staff): RedirectResponse
    {
        $payment = $this->payments->pay($business, $staff, $request->paymentData(), $request->user());

        Inertia::flash('toast', ['type' => 'success', 'message' => __('app.toast.paid', ['name' => $staff->name, 'amount' => intdiv($payment->amount, 100)])]);

        return to_route('staff.show', [$business, $staff]);
    }

    public function void(VoidRecordRequest $request, Business $business, StaffPayment $staffPayment, BusinessContext $context, DailyClosingService $closings, LedgerService $ledger): RedirectResponse
    {
        abort_if($staffPayment->isVoided(), 404);
        $closings->assertWritable($business, $staffPayment->date, $context, $request->validated('reason'));

        $ledger->void($business, $staffPayment, $request->user(), $request->validated('reason'));

        Inertia::flash('toast', ['type' => 'success', 'message' => __('app.toast.voided')]);

        return back();
    }
}
