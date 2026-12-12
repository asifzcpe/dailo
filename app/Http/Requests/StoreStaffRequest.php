<?php

namespace App\Http\Requests;

use App\Enums\CompensationType;
use App\Http\Requests\Concerns\NormalizesNumbers;
use App\Rules\BangladeshiPhone;
use App\Support\Money;
use App\Support\Phone;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreStaffRequest extends FormRequest
{
    use NormalizesNumbers;

    protected function prepareForValidation(): void
    {
        $this->normalizeNumbers(['commission_percent', 'monthly_salary', 'daily_wage']);

        if ($this->filled('phone')) {
            $this->merge(['phone' => Phone::normalize($this->input('phone'))]);
        }
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $staff = $this->route('staff');
        $isOwnerProfile = $staff?->is_owner ?? false;
        $type = $this->input('compensation_type');

        return [
            'name' => ['required', 'string', 'max:100'],
            'phone' => ['nullable', 'string', new BangladeshiPhone],
            'photo' => ['nullable', 'image', 'max:5120'],
            'compensation_type' => $isOwnerProfile
                ? ['required', Rule::in([CompensationType::Owner->value])]
                : ['required', Rule::enum(CompensationType::class)->except([CompensationType::Owner])],
            // Percent with up to two decimals (e.g. 37.5), stored as basis points.
            'commission_percent' => [Rule::requiredIf(in_array($type, ['percentage', 'hybrid'], true)), 'nullable', 'numeric', 'min:0', 'max:100', 'decimal:0,2'],
            'monthly_salary' => [Rule::requiredIf(in_array($type, ['monthly', 'hybrid'], true)), 'nullable', 'integer', 'min:0', 'max:'.Money::MAX_TAKA],
            'daily_wage' => [Rule::requiredIf($type === 'daily'), 'nullable', 'integer', 'min:0', 'max:'.Money::MAX_TAKA],
            'joined_on' => ['nullable', 'date_format:Y-m-d', 'before_or_equal:today'],
        ];
    }

    /**
     * Pay terms in storage units. Fields that don't apply to the chosen type are zeroed.
     *
     * @return array<string, mixed>
     */
    public function terms(): array
    {
        $type = CompensationType::from($this->validated('compensation_type'));
        // "37.5" → 3750 without floating point.
        $percent = (string) ($this->validated('commission_percent') ?? '0');
        [$whole, $fraction] = array_pad(explode('.', $percent, 2), 2, '');
        $bps = (int) $whole * 100 + (int) str_pad(substr($fraction, 0, 2), 2, '0');

        return [
            'compensation_type' => $type,
            'commission_bps' => $type->earnsCommission() ? $bps : 0,
            'monthly_salary' => $type->earnsMonthlySalary() ? Money::fromTaka((int) $this->validated('monthly_salary')) : 0,
            'daily_wage' => $type->earnsDailyWage() ? Money::fromTaka((int) $this->validated('daily_wage')) : 0,
        ];
    }
}
