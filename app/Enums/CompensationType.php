<?php

namespace App\Enums;

enum CompensationType: string
{
    use HasLabel;

    case Percentage = 'percentage';
    case Monthly = 'monthly';
    case Daily = 'daily';
    case Hybrid = 'hybrid';
    case Owner = 'owner';

    public function earnsCommission(): bool
    {
        return in_array($this, [self::Percentage, self::Hybrid], true);
    }

    public function earnsMonthlySalary(): bool
    {
        return in_array($this, [self::Monthly, self::Hybrid], true);
    }

    public function earnsDailyWage(): bool
    {
        return $this === self::Daily;
    }

    public static function translationKey(): string
    {
        return 'compensation';
    }
}
