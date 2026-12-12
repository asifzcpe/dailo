<?php

namespace App\Support;

/**
 * All money is integer poisha (৳1 = 100). Screens take whole taka.
 */
class Money
{
    public const MAX_TAKA = 10_000_000;

    public static function fromTaka(int|string $taka): int
    {
        return (int) $taka * 100;
    }

    /**
     * Round half up a non-negative fraction numerator/denominator to an integer.
     */
    public static function divRound(int $numerator, int $denominator): int
    {
        return intdiv(2 * $numerator + $denominator, 2 * $denominator);
    }
}
