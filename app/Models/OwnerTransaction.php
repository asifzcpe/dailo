<?php

namespace App\Models;

use App\Enums\OwnerTransactionType;
use App\Enums\PaymentMethod;
use App\Models\Concerns\IsFinancialRecord;
use Illuminate\Database\Eloquent\Model;

/**
 * Opening balance, owner deposits and withdrawals: they move cash, never profit.
 *
 * @property int $id
 * @property int $business_id
 * @property OwnerTransactionType $type
 * @property string $date
 * @property int $amount
 * @property PaymentMethod $payment_method
 * @property string|null $note
 */
class OwnerTransaction extends Model
{
    use IsFinancialRecord;

    protected $guarded = ['id'];

    protected function casts(): array
    {
        return [
            'type' => OwnerTransactionType::class,
            'payment_method' => PaymentMethod::class,
            'amount' => 'integer',
            'voided_at' => 'datetime',
        ];
    }
}
