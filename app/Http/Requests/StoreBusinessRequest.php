<?php

namespace App\Http\Requests;

use App\Enums\BusinessType;
use App\Enums\PaymentMethod;
use App\Support\Digits;
use App\Support\Money;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreBusinessRequest extends FormRequest
{
    protected function prepareForValidation(): void
    {
        $opening = [];
        foreach (PaymentMethod::values() as $m) {
            $v = $this->input("opening.$m");
            $opening[$m] = is_string($v) ? str_replace([',', ' '], '', Digits::toLatin($v)) : $v;
        }
        $this->merge(['opening' => $opening]);
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $rules = [
            'name' => ['required', 'string', 'max:120'],
            'type' => ['required', Rule::enum(BusinessType::class)],
        ];

        if ($this->isMethod('post')) {
            $rules['opening'] = ['array'];
            foreach (PaymentMethod::values() as $m) {
                $rules["opening.$m"] = ['nullable', 'integer', 'min:0', 'max:'.Money::MAX_TAKA];
            }
        }

        return $rules;
    }

    /**
     * @return array<string, int>
     */
    public function openingBalances(): array
    {
        return collect($this->validated('opening', []))
            ->map(fn ($taka) => Money::fromTaka((int) $taka))
            ->all();
    }
}
