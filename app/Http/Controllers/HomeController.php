<?php

namespace App\Http\Controllers;

use App\Models\Business;
use App\Models\Staff;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class HomeController extends Controller
{
    /**
     * Send people straight to the business they used last.
     */
    public function __invoke(Request $request): RedirectResponse
    {
        $user = $request->user();

        if (! $user) {
            return to_route('login');
        }

        $ids = $user->ownedBusinesses()->pluck('id')
            ->merge(Staff::where('user_id', $user->id)->where('is_active', true)->pluck('business_id'));

        if ($ids->isEmpty()) {
            return to_route('businesses.create');
        }

        $id = $ids->contains($user->last_business_id) ? $user->last_business_id : $ids->first();

        return to_route('dashboard', Business::findOrFail($id));
    }
}
