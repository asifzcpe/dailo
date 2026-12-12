<?php

namespace App\Enums;

enum PaymentKind: string
{
    use HasLabel;

    case Settlement = 'settlement';
    case Advance = 'advance';

    public static function translationKey(): string
    {
        return 'payment_kind';
    }
}
