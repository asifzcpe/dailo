<?php

namespace App\Http\Requests\Concerns;

use App\Support\Digits;

trait NormalizesNumbers
{
    /**
     * Accept Bangla digits and thousands separators in numeric fields.
     *
     * @param  list<string>  $fields
     */
    protected function normalizeNumbers(array $fields): void
    {
        $clean = [];
        foreach ($fields as $field) {
            $value = $this->input($field);
            if (is_string($value)) {
                $clean[$field] = str_replace([',', ' '], '', Digits::toLatin($value));
            }
        }
        $this->merge($clean);
    }
}
