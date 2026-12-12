<?php

use App\Services\CommissionService;

it('splits income into commission and business share', function (int $amount, int $bps, int $commission, int $share) {
    expect((new CommissionService)->split($amount, $bps))->toBe(['commission' => $commission, 'share' => $share]);
})->with([
    'spec example: ৳2,000 at 40%' => [200000, 4000, 80000, 120000],
    'owner: no commission' => [200000, 0, 0, 200000],
    'fractional rate 37.5%' => [100000, 3750, 37500, 62500],
    'rounds half up to the poisha' => [1005, 5000, 503, 502],
    'rounds down below half' => [1001, 3333, 334, 667],
    'full 100%' => [50000, 10000, 50000, 0],
]);

it('always adds back to the original amount', function () {
    $service = new CommissionService;
    foreach ([1, 7, 99, 12345, 999999] as $amount) {
        foreach ([1, 333, 3333, 6667, 9999] as $bps) {
            $split = $service->split($amount, $bps);
            expect($split['commission'] + $split['share'])->toBe($amount);
        }
    }
});
