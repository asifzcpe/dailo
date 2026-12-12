<?php

namespace App\Policies;

use App\Models\Income;
use App\Models\Staff;
use App\Models\User;

class IncomePolicy
{
    /**
     * The owner may correct any income (closed days also need a reason, checked elsewhere).
     * Staff may correct only their own entry from today.
     */
    public function correct(User $user, Income $income): bool
    {
        if ($income->isVoided()) {
            return false;
        }

        if ($income->business->isOwnedBy($user)) {
            return true;
        }

        return $income->date === now()->toDateString()
            && Staff::whereKey($income->staff_id)->where('user_id', $user->id)->where('is_active', true)->exists();
    }
}
