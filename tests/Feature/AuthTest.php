<?php

use App\Models\User;

it('shows the login screen in Bangla by default', function () {
    $this->get(route('login'))->assertOk()->assertInertia(fn ($page) => $page->component('auth/login')->where('locale', 'bn'));
});

it('logs in with a phone number written in any common form', function (string $typed) {
    $user = User::factory()->create(['phone' => '01712345678']);

    $this->post(route('login.store'), ['phone' => $typed, 'password' => 'password'])
        ->assertRedirect('/');

    $this->assertAuthenticatedAs($user);
})->with([
    'local' => '01712345678',
    'with country code' => '+880 1712-345678',
    'bangla digits' => '০১৭১২৩৪৫৬৭৮',
]);

it('rejects a wrong password', function () {
    User::factory()->create(['phone' => '01712345678']);

    $this->post(route('login.store'), ['phone' => '01712345678', 'password' => 'wrong'])
        ->assertSessionHasErrors('phone');

    $this->assertGuest();
});

it('registers with phone and a 6-digit PIN, email optional', function () {
    $this->post(route('register.store'), [
        'name' => 'করিম',
        'phone' => '০১৮১২৩৪৫৬৭৮',
        'password' => '123456',
        'password_confirmation' => '123456',
    ])->assertRedirect('/');

    $user = User::sole();
    expect($user->phone)->toBe('01812345678')
        ->and($user->email)->toBeNull();
});

it('rejects invalid and duplicate phone numbers', function () {
    User::factory()->create(['phone' => '01812345678']);

    $this->post(route('register.store'), ['name' => 'X', 'phone' => '12345', 'password' => '123456', 'password_confirmation' => '123456'])
        ->assertSessionHasErrors('phone');
    $this->post(route('register.store'), ['name' => 'X', 'phone' => '01812345678', 'password' => '123456', 'password_confirmation' => '123456'])
        ->assertSessionHasErrors('phone');
});

it('sends a new user without a business to create one', function () {
    $this->actingAs(User::factory()->create())->get('/')->assertRedirect(route('businesses.create'));
});

it('switches language and remembers it on the user', function () {
    $user = User::factory()->create();

    $this->actingAs($user)->post(route('locale.update'), ['locale' => 'en'])->assertRedirect();

    expect($user->fresh()->locale)->toBe('en');
    $this->get(route('profile.edit'))->assertInertia(fn ($page) => $page->where('locale', 'en'));
});

it('updates profile and password', function () {
    $user = User::factory()->create();

    $this->actingAs($user)->patch(route('profile.update'), ['name' => 'নতুন নাম', 'phone' => '01912345678', 'email' => '', 'locale' => 'bn'])
        ->assertSessionHasNoErrors();
    expect($user->fresh()->phone)->toBe('01912345678');

    $this->put(route('user-password.update'), ['current_password' => 'password', 'password' => '654321', 'password_confirmation' => '654321'])
        ->assertSessionHasNoErrors();
});
