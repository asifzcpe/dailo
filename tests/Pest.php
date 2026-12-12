<?php

use App\Actions\CreateBusiness;
use App\Enums\BusinessType;
use App\Enums\CompensationType;
use App\Models\Business;
use App\Models\Staff;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

pest()->extend(TestCase::class)
    ->use(RefreshDatabase::class)
    ->in('Feature');

/**
 * A business with its owner, owner profile and default categories.
 */
function makeBusiness(?User $owner = null, array $opening = []): Business
{
    $owner ??= User::factory()->create();

    return app(CreateBusiness::class)->handle($owner, 'ভাই ভাই হেয়ার কাটিং', BusinessType::Salon, $opening);
}

/**
 * Staff with pay terms in storage units (basis points, poisha).
 */
function makeStaff(Business $business, array $attributes = []): Staff
{
    $staff = $business->staff()->make([
        'name' => 'রহিম',
        'compensation_type' => CompensationType::Percentage,
        'commission_bps' => 4000,
        'joined_on' => now()->toDateString(),
        ...$attributes,
    ]);
    $staff->created_by = $business->owner_id;
    if (isset($attributes['created_at'])) {
        $staff->created_at = $attributes['created_at'];
    }
    $staff->save();

    return $staff->refresh();
}

function staffUser(Staff $staff): User
{
    $user = User::factory()->create();
    $staff->user()->associate($user)->save();

    return $user;
}
