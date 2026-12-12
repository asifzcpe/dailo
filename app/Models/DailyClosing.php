<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @property int $id
 * @property int $business_id
 * @property string $date
 * @property int $income_total
 * @property int $staff_earned_total
 * @property int $expense_total
 * @property int $staff_paid_total
 * @property int $remaining
 * @property int $expected_cash
 * @property int|null $counted_cash
 * @property string|null $note
 */
class DailyClosing extends Model
{
    protected $guarded = ['id'];

    protected function casts(): array
    {
        return [
            'income_total' => 'integer',
            'staff_earned_total' => 'integer',
            'expense_total' => 'integer',
            'staff_paid_total' => 'integer',
            'remaining' => 'integer',
            'expected_cash' => 'integer',
            'counted_cash' => 'integer',
            'closed_at' => 'datetime',
            'corrected_at' => 'datetime',
        ];
    }

    public function closer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'closed_by');
    }
}
