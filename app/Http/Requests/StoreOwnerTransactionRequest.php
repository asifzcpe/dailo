<?php

namespace App\Http\Requests;

use App\Enums\OwnerTransactionType;
use App\Enums\PaymentMethod;
use App\Http\Requests\Concerns\NormalizesNumbers;
use App\Services\DailyClosingService;
use App\Support\BusinessContext;
use App\Support\Money;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class StoreOwnerTransactionRequest extends FormRequest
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
            'type' => ['required', Rule::enum(OwnerTransactionType::class)],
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
}
