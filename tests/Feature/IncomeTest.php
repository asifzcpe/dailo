<?php

use App\Enums\CompensationType;
use App\Models\AuditLog;
use App\Models\Income;
use Illuminate\Support\Str;

function incomePayload(array $overrides = []): array
{
    return [
        'amount' => '2000',
        'payment_method' => 'cash',
        'entry_type' => 'daily_total',
        'idempotency_key' => (string) Str::uuid(),
        ...$overrides,
    ];
}

beforeEach(function () {
    $this->business = makeBusiness();
    $this->owner = $this->business->owner;
    $this->rahim = makeStaff($this->business);
});

it('calculates commission and business share on the server', function () {
    $this->actingAs($this->owner)
        ->post(route('incomes.store', $this->business), incomePayload([
            'staff_id' => $this->rahim->id,
            // Anything the browser claims about commission is ignored.
            'commission_amount' => 1,
        ]))
        ->assertSessionHasNoErrors();

    $income = Income::sole();
    expect($income->amount)->toBe(200000)
        ->and($income->commission_bps)->toBe(4000)
        ->and($income->commission_amount)->toBe(80000)
        ->and($income->business_share)->toBe(120000)
        ->and($income->date)->toBe(now()->toDateString());
});

it('accepts Bangla digits in the amount', function () {
    $this->actingAs($this->owner)
        ->post(route('incomes.store', $this->business), incomePayload(['staff_id' => $this->rahim->id, 'amount' => '২,৫০০']))
        ->assertSessionHasNoErrors();

    expect(Income::sole()->amount)->toBe(250000);
});

it('takes no commission from income the owner earns', function () {
    $this->actingAs($this->owner)
        ->post(route('incomes.store', $this->business), incomePayload(['staff_id' => $this->business->ownerProfile->id]))
        ->assertSessionHasNoErrors();

    expect(Income::sole())->commission_amount->toBe(0)->business_share->toBe(200000);
});

it('takes no commission from monthly-salary staff income', function () {
    $karim = makeStaff($this->business, ['name' => 'করিম', 'compensation_type' => CompensationType::Monthly, 'commission_bps' => 4000, 'monthly_salary' => 1200000]);

    $this->actingAs($this->owner)->post(route('incomes.store', $this->business), incomePayload(['staff_id' => $karim->id]));

    expect(Income::sole()->commission_amount)->toBe(0);
});

it('keeps old income at the old rate when the commission rate changes', function () {
    $this->actingAs($this->owner)->post(route('incomes.store', $this->business), incomePayload(['staff_id' => $this->rahim->id, 'date' => now()->subDay()->toDateString()]));

    $this->post(route('staff.update', [$this->business, $this->rahim]), ['name' => 'রহিম', 'compensation_type' => 'percentage', 'commission_percent' => '50'])
        ->assertSessionHasNoErrors();

    $this->post(route('incomes.store', $this->business), incomePayload(['staff_id' => $this->rahim->id]));

    [$old, $new] = Income::orderBy('id')->get();
    expect($old->commission_amount)->toBe(80000)
        ->and($new->commission_amount)->toBe(100000)
        ->and(AuditLog::where('action', 'staff_terms_changed')->count())->toBe(1);

    // Correcting the old entry keeps the rate from that day.
    $this->post(route('incomes.update', [$this->business, $old]), incomePayload(['staff_id' => $this->rahim->id, 'date' => $old->date, 'amount' => '3000']))
        ->assertSessionHasNoErrors();

    $replacement = Income::active()->where('replaces_id', $old->id)->sole();
    expect($replacement->commission_bps)->toBe(4000)
        ->and($replacement->commission_amount)->toBe(120000)
        ->and($old->fresh()->voided_at)->not->toBeNull();
});

it('allows only one daily total per person per day', function () {
    $this->actingAs($this->owner);
    $this->post(route('incomes.store', $this->business), incomePayload(['staff_id' => $this->rahim->id]))->assertSessionHasNoErrors();

    $this->post(route('incomes.store', $this->business), incomePayload(['staff_id' => $this->rahim->id]))
        ->assertSessionHasErrors('staff_id');

    expect(Income::count())->toBe(1);
});

it('never mixes a daily total with individual entries on the same day', function () {
    $this->actingAs($this->owner);
    $this->post(route('incomes.store', $this->business), incomePayload(['staff_id' => $this->rahim->id, 'entry_type' => 'individual', 'amount' => '300']));
    $this->post(route('incomes.store', $this->business), incomePayload(['staff_id' => $this->rahim->id, 'entry_type' => 'individual', 'amount' => '500']))->assertSessionHasNoErrors();

    $this->post(route('incomes.store', $this->business), incomePayload(['staff_id' => $this->rahim->id, 'entry_type' => 'daily_total']))
        ->assertSessionHasErrors('staff_id');

    $other = makeStaff($this->business, ['name' => 'সুমন']);
    $this->post(route('incomes.store', $this->business), incomePayload(['staff_id' => $other->id]));
    $this->post(route('incomes.store', $this->business), incomePayload(['staff_id' => $other->id, 'entry_type' => 'individual']))
        ->assertSessionHasErrors('staff_id');

    expect(Income::where('staff_id', $this->rahim->id)->sum('amount'))->toBe(80000);
});

it('lets a voided daily total be written again', function () {
    $this->actingAs($this->owner);
    $this->post(route('incomes.store', $this->business), incomePayload(['staff_id' => $this->rahim->id]));
    $this->post(route('incomes.void', [$this->business, Income::sole()]), ['reason' => 'ভুল'])->assertSessionHasNoErrors();

    $this->post(route('incomes.store', $this->business), incomePayload(['staff_id' => $this->rahim->id, 'amount' => '1500']))->assertSessionHasNoErrors();

    expect(Income::active()->sole()->amount)->toBe(150000)
        ->and(Income::count())->toBe(2);
});

it('saves a double-submitted form only once', function () {
    $payload = incomePayload(['staff_id' => $this->rahim->id, 'entry_type' => 'individual']);

    $this->actingAs($this->owner)->post(route('incomes.store', $this->business), $payload)->assertSessionHasNoErrors();
    $this->post(route('incomes.store', $this->business), $payload)->assertSessionHasNoErrors();

    expect(Income::count())->toBe(1);
});

it('rejects future dates and inactive staff', function () {
    $this->actingAs($this->owner);
    $this->post(route('incomes.store', $this->business), incomePayload(['staff_id' => $this->rahim->id, 'date' => now()->addDay()->toDateString()]))
        ->assertSessionHasErrors('date');

    $this->rahim->update(['is_active' => false]);
    $this->post(route('incomes.store', $this->business), incomePayload(['staff_id' => $this->rahim->id]))
        ->assertSessionHasErrors('staff_id');
});
