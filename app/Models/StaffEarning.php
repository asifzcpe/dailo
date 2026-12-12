<?php

namespace App\Models;

use App\Enums\EarningType;
use App\Models\Concerns\IsFinancialRecord;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * Salary and daily wages. Commission is not stored here: it lives on each income row.
 *
 * @property int $id
 * @property int $business_id
 * @property int $staff_id
 * @property EarningType $type
 * @property string $period_start
 * @property string $period_end
 * @property int $amount
 * @property int $rate_snapshot
 * @property int $days_counted
 */
class StaffEarning extends Model
{
    use IsFinancialRecord;

    protected $guarded = ['id'];

    protected function casts(): array
    {
        return [
            'type' => EarningType::class,
            'amount' => 'integer',
            'rate_snapshot' => 'integer',
            'days_counted' => 'integer',
            'voided_at' => 'datetime',
        ];
    }

    public function staff(): BelongsTo
    {
        return $this->belongsTo(Staff::class);
    }
}
