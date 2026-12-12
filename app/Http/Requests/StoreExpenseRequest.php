<?php

namespace App\Http\Requests;

use App\Enums\PaymentMethod;
use App\Http\Requests\Concerns\NormalizesNumbers;
use App\Services\DailyClosingService;
use App\Support\BusinessContext;
use App\Support\Money;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class StoreExpenseRequest extends FormRequest
{
    use NormalizesNumbers;

    protected function prepareForValidation(): void
    {
        $this->normalizeNumbers(['amount']);
        if (! $this->filled('date')) {
            $this->merge(['date' => now()->toDateString()]);
        }
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'expense_category_id' => ['required', 'integer', Rule::exists('expense_categories', 'id')->where('business_id', $this->route('business')->id)],
            'amount' => ['required', 'integer', 'min:1', 'max:'.Money::MAX_TAKA],
            'date' => ['required', 'date_format:Y-m-d', 'before_or_equal:today'],
            'payment_method' => ['required', Rule::enum(PaymentMethod::class)],
            'note' => ['nullable', 'string', 'max:255'],
            'idempotency_key' => ['nullable', 'uuid'],
            'reason' => ['nullable', 'string', 'max:255'],
        ];
    }

    public function after(): array
    {
        return [
            function (Validator $validator) {
                if ($validator->errors()->isEmpty()) {
                    app(DailyClosingService::class)->assertWritable($this->route('business'), $this->input('date'), app(BusinessContext::class), $this->input('reason'));
                }
            },
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function attributesForSave(): array
    {
        return [
            'expense_category_id' => $this->validated('expense_category_id'),
            'amount' => Money::fromTaka($this->validated('amount')),
            'date' => $this->validated('date'),
            'payment_method' => $this->validated('payment_method'),
            'note' => $this->validated('note'),
            'idempotency_key' => $this->validated('idempotency_key'),
        ];
    }
}
