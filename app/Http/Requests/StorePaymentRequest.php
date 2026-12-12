<?php

namespace App\Http\Requests;

use App\Enums\PaymentKind;
use App\Enums\PaymentMethod;
use App\Http\Requests\Concerns\NormalizesNumbers;
use App\Services\DailyClosingService;
use App\Support\BusinessContext;
use App\Support\Money;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class StorePaymentRequest extends FormRequest
{
    use NormalizesNumbers;

    protected function prepareForValidation(): void
    {
        $this->normalizeNumbers(['amount', 'expected_balance']);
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
            'amount' => ['required', 'integer', 'min:1', 'max:'.Money::MAX_TAKA],
            'kind' => ['required', Rule::enum(PaymentKind::class)],
            'payment_method' => ['required', Rule::enum(PaymentMethod::class)],
            'date' => ['required', 'date_format:Y-m-d', 'before_or_equal:today'],
            'note' => ['nullable', 'string', 'max:255'],
            'idempotency_key' => ['nullable', 'uuid'],
            // Poisha balance the owner saw when choosing "pay all"; a mismatch means it changed meanwhile.
            'expected_balance' => ['nullable', 'integer'],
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
     * @return array{amount: int, kind: string, payment_method: string, date: string, note: string|null, idempotency_key: string|null, expected_balance: int|null}
     */
    public function paymentData(): array
    {
        $expected = $this->validated('expected_balance');

        return [
            'amount' => Money::fromTaka($this->validated('amount')),
            'kind' => $this->validated('kind'),
            'payment_method' => $this->validated('payment_method'),
            'date' => $this->validated('date'),
            'note' => $this->validated('note'),
            'idempotency_key' => $this->validated('idempotency_key'),
            'expected_balance' => $expected === null ? null : (int) $expected,
        ];
    }
}
