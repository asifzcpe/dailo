<?php

namespace App\Services;

class CommissionService
{
    /**
     * Commission = amount × rate, rounded half up to the nearest poisha. Business share is
     * the remainder, so the two always add back to the amount exactly.
     *
     * @return array{commission: int, share: int}
     */
    public function split(int $amount, int $bps): array
    {
        $commission = intdiv($amount * $bps + 5000, 10000);

        return ['commission' => $commission, 'share' => $amount - $commission];
    }
}
