<?php

namespace App\Models\Concerns;

use App\Models\Business;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * Shared behaviour for rows that hold money: business scoping, creator, and voiding.
 * Voided rows stay in the table for history and are excluded by the active() scope.
 */
trait IsFinancialRecord
{
    public function business(): BelongsTo
    {
        return $this->belongsTo(Business::class);
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function voider(): BelongsTo
    {
        return $this->belongsTo(User::class, 'voided_by');
    }

    public function replaces(): BelongsTo
    {
        return $this->belongsTo(static::class, 'replaces_id');
    }

    /**
     * @param  Builder<static>  $query
     */
    public function scopeActive(Builder $query): void
    {
        $query->whereNull($this->qualifyColumn('voided_at'));
    }

    public function isVoided(): bool
    {
        return $this->voided_at !== null;
    }

    public function markVoided(User $by, ?string $reason): void
    {
        $this->forceFill([
            'voided_at' => now(),
            'voided_by' => $by->id,
            'void_reason' => $reason,
        ])->save();
    }
}
