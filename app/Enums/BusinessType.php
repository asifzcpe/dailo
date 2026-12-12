<?php

namespace App\Enums;

enum BusinessType: string
{
    use HasLabel;

    case Salon = 'salon';
    case Barbershop = 'barbershop';
    case Furniture = 'furniture';
    case Tailor = 'tailor';
    case Workshop = 'workshop';
    case Other = 'other';

    public static function translationKey(): string
    {
        return 'business_type';
    }
}
