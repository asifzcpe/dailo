<?php

namespace App\Http\Middleware;

use App\Models\Business;
use App\Models\Staff;
use App\Support\BusinessContext;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Every /b/{business} request: the user must own the business or be one of its active staff.
 */
class EnsureBusinessMember
{
    public function __construct(private BusinessContext $context) {}

    public function handle(Request $request, Closure $next): Response
    {
        $business = $request->route('business');
        $user = $request->user();

        // Implicit binding only runs for actions that type-hint Business; resolve it here otherwise.
        if (is_string($business) && ctype_digit($business)) {
            $business = Business::find($business);
            $request->route()->setParameter('business', $business);
        }

        abort_unless($business instanceof Business && $user, 404);

        $this->context->business = $business;
        $this->context->user = $user;

        if (! $business->isOwnedBy($user)) {
            $profile = Staff::where('business_id', $business->id)
                ->where('user_id', $user->id)
                ->where('is_active', true)
                ->first();

            abort_unless($profile, 403);
            $this->context->staffProfile = $profile;
        }

        if ($user->last_business_id !== $business->id) {
            $user->forceFill(['last_business_id' => $business->id])->save();
        }

        return $next($request);
    }
}
