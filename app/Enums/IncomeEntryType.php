<?php

namespace App\Enums;

enum IncomeEntryType: string
{
    use HasLabel;

    case DailyTotal = 'daily_total';
    case Individual = 'individual';

    public static function translationKey(): string
    {
        return 'entry_type';
    }
}
