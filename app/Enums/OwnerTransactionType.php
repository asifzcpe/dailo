<?php

namespace App\Enums;

enum OwnerTransactionType: string
{
    use HasLabel;

    case Opening = 'opening';
    case Deposit = 'deposit';
    case Withdrawal = 'withdrawal';

    public static function translationKey(): string
    {
        return 'owner_tx';
    }
}
