<?php

namespace App\Support;

class Digits
{
    private const BANGLA = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

    /**
     * Convert Bangla digits to Latin digits, leaving everything else untouched.
     */
    public static function toLatin(string $value): string
    {
        return str_replace(self::BANGLA, ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'], $value);
    }
}
