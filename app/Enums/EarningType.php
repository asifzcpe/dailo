<?php

namespace App\Enums;

enum EarningType: string
{
    use HasLabel;

    case MonthlySalary = 'monthly_salary';
    case DailyWage = 'daily_wage';

    public static function translationKey(): string
    {
        return 'earning';
    }
}
