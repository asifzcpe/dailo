<?php

namespace App\Models;

use App\Enums\PaymentKind;
use App\Enums\PaymentMethod;
use App\Models\Concerns\IsFinancialRecord;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * Money actually handed to staff. Never an expense: it settles pay already counted as earned.
 *
 * @property int $id
 * @property int $business_id
 * @property int $staff_id
 * @property string $date
 * @property int $amount
 * @property PaymentKind $kind
 * @property PaymentMethod $payment_method
 * @property string|null $note
 */
class StaffPayment extends Model
{
    use IsFinancialRecord;

    protected $guarded = ['id'];

    protected function casts(): array
    {
        return [
            'kind' => PaymentKind::class,
            'payment_method' => PaymentMethod::class,
            'amount' => 'integer',
            'voided_at' => 'datetime',
        ];
    }

    public function staff(): BelongsTo
    {
        return $this->belongsTo(Staff::class);
    }
}
