<?php

namespace App\Http\Middleware;

use App\Models\Business;
use App\Models\Staff;
use App\Support\BusinessContext;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $locale = app()->getLocale();
        $user = $request->user();
        $context = app(BusinessContext::class);

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'photosEnabled' => (bool) config('app.photos'),
            'locale' => $locale,
            // Sent once per language and cached by the client between visits.
            'translations' => Inertia::once(fn () => trans('app', [], $locale))->as("translations.$locale"),
            'auth' => [
                'user' => $user?->only(['id', 'name', 'phone', 'email', 'locale']),
            ],
            'business' => fn () => $context->business ? [
                'id' => $context->business->id,
                'name' => $context->business->name,
                'type' => $context->business->type,
                'role' => $context->role(),
                'staff_id' => $context->staffProfile?->id,
            ] : null,
            'businesses' => fn () => $user ? $this->businessesFor($user->id) : [],
        ];
    }

    /**
     * @return list<array{id: int, name: string, role: string}>
     */
    private function businessesFor(int $userId): array
    {
        $owned = Business::where('owner_id', $userId)->orderBy('name')->get(['id', 'name'])
            ->map(fn ($b) => ['id' => $b->id, 'name' => $b->name, 'role' => 'owner']);
        $working = Business::whereIn('id', Staff::where('user_id', $userId)->where('is_active', true)->where('is_owner', false)->pluck('business_id'))
            ->orderBy('name')->get(['id', 'name'])
            ->map(fn ($b) => ['id' => $b->id, 'name' => $b->name, 'role' => 'staff']);

        return $owned->concat($working)->values()->all();
    }
}
