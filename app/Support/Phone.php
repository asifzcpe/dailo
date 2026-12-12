<?php

namespace App\Support;

class Phone
{
    /**
     * Normalize a Bangladeshi mobile number to the 11-digit local form (01XXXXXXXXX).
     *
     * Accepts Bangla digits, spaces, dashes and a +880 / 880 prefix. Anything that
     * can't be normalized is returned digit-stripped so validation can reject it.
     */
    public static function normalize(?string $value): string
    {
        $digits = preg_replace('/\D+/', '', Digits::toLatin((string) $value)) ?? '';

        if (str_starts_with($digits, '880')) {
            $digits = substr($digits, 2);
        }

        return $digits;
    }

    public static function isValid(string $normalized): bool
    {
        return (bool) preg_match('/^01[3-9]\d{8}$/', $normalized);
    }
}
