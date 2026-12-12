<?php

namespace App\Services;

use App\Enums\AuditAction;
use App\Enums\IncomeEntryType;
use App\Models\AuditLog;
use App\Models\Business;
use App\Models\Income;
use App\Models\Staff;
use App\Models\User;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class IncomeService
{
    public function __construct(
        private CommissionService $commission,
        private DailyClosingService $closings,
    ) {}

    /**
     * Save an income, or a correction of one. The commission split is always worked
     * out here, from the stored rate, never taken from the browser.
     *
     * @param  array{date: string, amount: int, payment_method: string, entry_type: string, description?: string|null, idempotency_key?: string|null, reason?: string|null}  $data
     */
    public function record(Business $business, Staff $staff, array $data, User $user, ?Income $replacing = null): Income
    {
        try {
            return DB::transaction(function () use ($business, $staff, $data, $user, $replacing) {
                if ($existing = $this->findByKey($data['idempotency_key'] ?? null)) {
                    return $existing;
                }

                Staff::whereKey($staff->id)->lockForUpdate()->first();

                $entryType = IncomeEntryType::from($data['entry_type']);
                $this->assertNotDoubleCounted($staff, $data['date'], $entryType, $replacing);

                // A correction for the same person keeps the rate that applied back then.
                $bps = $replacing && $replacing->staff_id === $staff->id
                    ? $replacing->commission_bps
                    : $staff->currentCommissionBps();
                $split = $this->commission->split($data['amount'], $bps);

                $replacing?->markVoided($user, $data['reason'] ?? null);

                $income = Income::create([
                    'business_id' => $business->id,
                    'staff_id' => $staff->id,
                    'date' => $data['date'],
                    'entry_type' => $entryType,
                    'amount' => $data['amount'],
                    'payment_method' => $data['payment_method'],
                    'commission_bps' => $bps,
                    'commission_amount' => $split['commission'],
                    'business_share' => $split['share'],
                    'description' => $data['description'] ?? null,
                    'idempotency_key' => $data['idempotency_key'] ?? null,
                    'created_by' => $user->id,
                    'replaces_id' => $replacing?->id,
                ]);

                if ($replacing) {
                    AuditLog::record($income, $business->id, $user, AuditAction::Corrected, $replacing->only($this->audited()), $income->only($this->audited()), $data['reason'] ?? null);
                    $this->closings->refreshIfClosed($business, $replacing->date);
                } else {
                    AuditLog::record($income, $business->id, $user, AuditAction::Created, null, $income->only($this->audited()), $data['reason'] ?? null);
                }
                $this->closings->refreshIfClosed($business, $income->date);

                return $income;
            });
        } catch (UniqueConstraintViolationException $e) {
            // Two requests raced: the same form twice, or two daily totals at once.
            if ($existing = $this->findByKey($data['idempotency_key'] ?? null)) {
                return $existing;
            }

            throw ValidationException::withMessages(['staff_id' => __('app.income.daily_total_exists')]);
        }
    }

    public function void(Business $business, Income $income, User $user, ?string $reason): void
    {
        DB::transaction(function () use ($business, $income, $user, $reason) {
            $income->markVoided($user, $reason);
            AuditLog::record($income, $business->id, $user, AuditAction::Voided, $income->only($this->audited()), null, $reason);
            $this->closings->refreshIfClosed($business, $income->date);
        });
    }

    /**
     * One recording mode per staff member per day, so the same work is never counted twice:
     * either a single daily total, or individual entries — not both.
     */
    private function assertNotDoubleCounted(Staff $staff, string $date, IncomeEntryType $type, ?Income $replacing): void
    {
        $existing = Income::active()
            ->where('staff_id', $staff->id)
            ->where('date', $date)
            ->when($replacing, fn ($q) => $q->whereKeyNot($replacing->id))
            ->pluck('entry_type');

        if ($existing->contains(IncomeEntryType::DailyTotal)) {
            throw ValidationException::withMessages(['staff_id' => __('app.income.daily_total_exists')]);
        }

        if ($type === IncomeEntryType::DailyTotal && $existing->isNotEmpty()) {
            throw ValidationException::withMessages(['staff_id' => __('app.income.individual_exists')]);
        }
    }

    private function findByKey(?string $key): ?Income
    {
        return $key ? Income::where('idempotency_key', $key)->first() : null;
    }

    /**
     * @return list<string>
     */
    private function audited(): array
    {
        return ['staff_id', 'date', 'entry_type', 'amount', 'payment_method', 'commission_bps', 'commission_amount', 'description'];
    }
}
