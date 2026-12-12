<?php

namespace App\Support;

use App\Models\Business;
use App\Models\Staff;
use App\Models\User;

/**
 * Who the current user is inside the business named in the URL. Filled by EnsureBusinessMember.
 */
class BusinessContext
{
    public ?Business $business = null;

    public ?User $user = null;

    /** The staff profile linked to a staff (non-owner) user. */
    public ?Staff $staffProfile = null;

    public function isOwner(): bool
    {
        return $this->business !== null && $this->user !== null && $this->business->isOwnedBy($this->user);
    }

    public function role(): ?string
    {
        if ($this->business === null) {
            return null;
        }

        return $this->isOwner() ? 'owner' : 'staff';
    }
}
