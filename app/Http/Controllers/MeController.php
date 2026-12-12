<?php

namespace App\Http\Controllers;

use App\Models\Business;
use App\Models\Income;
use App\Services\ReportService;
use App\Services\StaffPaymentService;
use App\Support\BusinessContext;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

/**
 * A staff member's own page: their income, earnings, payments and balance — nothing else.
 */
class MeController extends Controller
{
    public function __invoke(Business $business, BusinessContext $context, ReportService $reports, StaffPaymentService $payments): Response|RedirectResponse
    {
        if ($context->isOwner()) {
            return to_route('dashboard', $business);
        }

        $staff = $context->staffProfile;
        $payments->accrueMonthlySalary($staff);
        $today = now()->toDateString();

        return Inertia::render('staff/me', [
            'staff' => ['id' => $staff->id, 'name' => $staff->name, 'photo_url' => $staff->photo_url, 'compensation_type' => $staff->compensation_type, 'commission_bps' => $staff->commission_bps],
            'today' => $reports->staffReport($business, $staff, $today, $today),
            'month' => $reports->staffReport($business, $staff, now()->startOfMonth()->toDateString(), $today),
            'isClosed' => $business->isClosedOn($today),
            'todayIncomes' => Income::active()->where('staff_id', $staff->id)->where('date', $today)->latest('id')
                ->get(['id', 'amount', 'commission_amount', 'payment_method', 'entry_type', 'description']),
            'payments' => $staff->payments()->active()->latest('date')->latest('id')->limit(10)
                ->get(['id', 'date', 'amount', 'kind', 'payment_method']),
        ]);
    }
}
