<?php

namespace App\Enums;

enum PaymentMethod: string
{
    use HasLabel;

    case Cash = 'cash';
    case Bkash = 'bkash';
    case Nagad = 'nagad';
    case Bank = 'bank';
    case Other = 'other';

    public static function translationKey(): string
    {
        return 'method';
    }
}
