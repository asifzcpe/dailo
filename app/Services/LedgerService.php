<?php

namespace App\Services;

use App\Enums\AuditAction;
use App\Models\AuditLog;
use App\Models\Business;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Support\Facades\DB;

/**
 * Saving, correcting and voiding simple money rows (expenses, owner deposits/withdrawals,
 * staff payments): idempotent create, void + replace for corrections, audit trail, and
 * a refresh of the day's closing when a closed day changes.
 */
class LedgerService
{
    public function __construct(private DailyClosingService $closings) {}

    /**
     * @template T of Model
     *
     * @param  class-string<T>  $class
     * @param  array<string, mixed>  $attributes
     * @return T
     */
    public function save(Business $business, string $class, array $attributes, User $user, ?Model $replacing = null, ?string $reason = null): Model
    {
        $key = $attributes['idempotency_key'] ?? null;

        try {
            return DB::transaction(function () use ($business, $class, $attributes, $user, $replacing, $reason, $key) {
                if ($key && ($existing = $class::where('idempotency_key', $key)->first())) {
                    return $existing;
                }

                $replacing?->markVoided($user, $reason);

                $record = $class::create([
                    ...$attributes,
                    'business_id' => $business->id,
                    'created_by' => $user->id,
                    'replaces_id' => $replacing?->getKey(),
                ]);

                AuditLog::record(
                    $record,
                    $business->id,
                    $user,
                    $replacing ? AuditAction::Corrected : AuditAction::Created,
                    $replacing ? $this->snapshot($replacing) : null,
                    $this->snapshot($record),
                    $reason,
                );

                if ($replacing) {
                    $this->closings->refreshIfClosed($business, $replacing->date);
                }
                $this->closings->refreshIfClosed($business, $record->date);

                return $record;
            });
        } catch (UniqueConstraintViolationException $e) {
            if ($key && ($existing = $class::where('idempotency_key', $key)->first())) {
                return $existing;
            }

            throw $e;
        }
    }

    public function void(Business $business, Model $record, User $user, ?string $reason): void
    {
        DB::transaction(function () use ($business, $record, $user, $reason) {
            $record->markVoided($user, $reason);
            AuditLog::record($record, $business->id, $user, AuditAction::Voided, $this->snapshot($record), null, $reason);
            $this->closings->refreshIfClosed($business, $record->date ?? $record->period_start);
        });
    }

    /**
     * @return array<string, mixed>
     */
    private function snapshot(Model $record): array
    {
        return collect($record->getAttributes())
            ->except(['id', 'business_id', 'created_by', 'voided_at', 'voided_by', 'void_reason', 'replaces_id', 'created_at', 'updated_at', 'idempotency_key', 'daily_total_flag', 'active_flag'])
            ->all();
    }
}
