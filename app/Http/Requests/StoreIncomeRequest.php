<?php

namespace App\Http\Requests;

use App\Enums\IncomeEntryType;
use App\Enums\PaymentMethod;
use App\Http\Requests\Concerns\NormalizesNumbers;
use App\Services\DailyClosingService;
use App\Support\BusinessContext;
use App\Support\Money;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class StoreIncomeRequest extends FormRequest
{
    use NormalizesNumbers;

    protected function prepareForValidation(): void
    {
        $this->normalizeNumbers(['amount']);
        $context = app(BusinessContext::class);

        // Staff record only their own income, only for today.
        if (! $context->isOwner()) {
            $this->merge(['staff_id' => $context->staffProfile?->id, 'date' => now()->toDateString()]);
        }
        if (! $this->filled('date')) {
            $this->merge(['date' => now()->toDateString()]);
        }
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $business = $this->route('business');

        return [
            'staff_id' => ['required', 'integer', Rule::exists('staff', 'id')->where('business_id', $business->id)->where('is_active', true)],
            'amount' => ['required', 'integer', 'min:1', 'max:'.Money::MAX_TAKA],
            'date' => ['required', 'date_format:Y-m-d', 'before_or_equal:today'],
            'payment_method' => ['required', Rule::enum(PaymentMethod::class)],
            'entry_type' => ['required', Rule::enum(IncomeEntryType::class)],
            'description' => ['nullable', 'string', 'max:255'],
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
     * @return array{date: string, amount: int, payment_method: string, entry_type: string, description: string|null, idempotency_key: string|null, reason: string|null}
     */
    public function incomeData(): array
    {
        return [
            'date' => $this->validated('date'),
            'amount' => Money::fromTaka($this->validated('amount')),
            'payment_method' => $this->validated('payment_method'),
            'entry_type' => $this->validated('entry_type'),
            'description' => $this->validated('description'),
            'idempotency_key' => $this->validated('idempotency_key'),
            'reason' => $this->validated('reason'),
        ];
    }
}
