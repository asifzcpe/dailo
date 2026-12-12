<?php

namespace App\Models;

use App\Enums\PaymentMethod;
use App\Models\Concerns\IsFinancialRecord;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @property int $id
 * @property int $business_id
 * @property int $expense_category_id
 * @property string $date
 * @property int $amount
 * @property PaymentMethod $payment_method
 * @property string|null $note
 */
class Expense extends Model
{
    use IsFinancialRecord;

    protected $guarded = ['id'];

    protected function casts(): array
    {
        return [
            'payment_method' => PaymentMethod::class,
            'amount' => 'integer',
            'voided_at' => 'datetime',
        ];
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(ExpenseCategory::class, 'expense_category_id');
    }
}
