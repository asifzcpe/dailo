<?php

namespace App\Services;

use App\Enums\AuditAction;
use App\Models\AuditLog;
use App\Models\Business;
use App\Models\DailyClosing;
use App\Models\Staff;
use App\Models\User;
use App\Support\BusinessContext;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

/**
 * A closed day is locked: staff can't change it, and the owner can only with a written reason.
 * Any authorized change after closing refreshes the stored totals and marks the closing corrected.
 */
class DailyClosingService
{
    /**
     * Stop writes that the user may not make on this date.
     */
    public function assertWritable(Business $business, string $date, BusinessContext $context, ?string $reason): void
    {
        if ($date > now()->toDateString()) {
            throw ValidationException::withMessages(['date' => __('app.closing.future_date')]);
        }

        if (! $context->isOwner()) {
            if ($date !== now()->toDateString()) {
                throw ValidationException::withMessages(['date' => __('app.closing.staff_today_only')]);
            }
            if ($business->isClosedOn($date)) {
                throw ValidationException::withMessages(['date' => __('app.closing.day_closed_staff')]);
            }

            return;
        }

        if ($business->isClosedOn($date) && trim((string) $reason) === '') {
            throw ValidationException::withMessages(['reason' => __('app.closing.reason_required')]);
        }
    }

    /**
     * @param  array<int, bool>  $attendance  staff_id => worked, for daily-wage staff
     */
    public function close(Business $business, string $date, User $user, array $attendance, ?int $countedCash, ?string $note): DailyClosing
    {
        return DB::transaction(function () use ($business, $date, $user, $attendance, $countedCash, $note) {
            if ($business->dailyClosings()->where('date', $date)->lockForUpdate()->exists()) {
                throw ValidationException::withMessages(['date' => __('app.closing.already_closed')]);
            }

            $payments = app(StaffPaymentService::class);
            $dailyStaff = $business->staff()->whereIn('id', array_keys($attendance))->get();
            foreach ($dailyStaff as $staff) {
                /** @var Staff $staff */
                $payments->setAttendance($business, $staff, $date, (bool) $attendance[$staff->id], $user);
            }

            $closing = $business->dailyClosings()->create([
                ...$this->snapshot($business, $date),
                'date' => $date,
                'counted_cash' => $countedCash,
                'note' => $note,
                'closed_by' => $user->id,
                'closed_at' => now(),
            ]);

            AuditLog::record($closing, $business->id, $user, AuditAction::Closed, null, $closing->only(['date', 'income_total', 'expense_total', 'remaining', 'expected_cash', 'counted_cash']));

            return $closing;
        });
    }

    public function refreshIfClosed(Business $business, string $date): void
    {
        $closing = $business->dailyClosings()->where('date', $date)->first();

        $closing?->update([...$this->snapshot($business, $date), 'corrected_at' => now()]);
    }

    /**
     * @return array<string, int>
     */
    private function snapshot(Business $business, string $date): array
    {
        $summary = app(ReportService::class)->daySummary($business, $date);

        return [
            'income_total' => $summary['income'],
            'staff_earned_total' => $summary['staff_earned'],
            'expense_total' => $summary['expenses'],
            'staff_paid_total' => $summary['staff_paid'],
            'remaining' => $summary['remaining'],
            'expected_cash' => $summary['cash']['cash'],
        ];
    }
}
