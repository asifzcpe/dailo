<?php

namespace App\Models;

use App\Enums\IncomeEntryType;
use App\Enums\PaymentMethod;
use App\Models\Concerns\IsFinancialRecord;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @property int $id
 * @property int $business_id
 * @property int $staff_id
 * @property string $date
 * @property IncomeEntryType $entry_type
 * @property int $amount
 * @property PaymentMethod $payment_method
 * @property int $commission_bps
 * @property int $commission_amount
 * @property int $business_share
 * @property string|null $description
 */
class Income extends Model
{
    use IsFinancialRecord;

    protected $guarded = ['id'];

    protected function casts(): array
    {
        return [
            'entry_type' => IncomeEntryType::class,
            'payment_method' => PaymentMethod::class,
            'amount' => 'integer',
            'commission_bps' => 'integer',
            'commission_amount' => 'integer',
            'business_share' => 'integer',
            'voided_at' => 'datetime',
        ];
    }

    public function staff(): BelongsTo
    {
        return $this->belongsTo(Staff::class);
    }
}
