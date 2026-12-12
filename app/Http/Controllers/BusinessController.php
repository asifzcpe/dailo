<?php

namespace App\Http\Controllers;

use App\Actions\CreateBusiness;
use App\Enums\BusinessType;
use App\Http\Requests\StoreBusinessRequest;
use App\Models\Business;
use App\Models\Staff;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class BusinessController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();

        return Inertia::render('businesses/index', [
            'owned' => $user->ownedBusinesses()->orderBy('name')->get(['id', 'name', 'type']),
            'working' => Business::whereIn('id', Staff::where('user_id', $user->id)->where('is_active', true)->where('is_owner', false)->pluck('business_id'))
                ->orderBy('name')->get(['id', 'name', 'type']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('businesses/create', [
            'types' => BusinessType::values(),
        ]);
    }

    public function store(StoreBusinessRequest $request, CreateBusiness $create): RedirectResponse
    {
        $business = $create->handle(
            $request->user(),
            $request->validated('name'),
            BusinessType::from($request->validated('type')),
            $request->openingBalances(),
        );

        Inertia::flash('toast', ['type' => 'success', 'message' => __('app.toast.business_created')]);

        return to_route('dashboard', $business);
    }

    public function edit(Business $business): Response
    {
        return Inertia::render('businesses/edit', [
            'business' => $business->only(['id', 'name', 'type']),
            'types' => BusinessType::values(),
        ]);
    }

    public function update(StoreBusinessRequest $request, Business $business): RedirectResponse
    {
        $business->update($request->safe()->only(['name', 'type']));

        Inertia::flash('toast', ['type' => 'success', 'message' => __('app.toast.saved')]);

        return to_route('businesses.edit', $business);
    }
}
