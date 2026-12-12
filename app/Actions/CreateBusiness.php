<?php

namespace App\Actions;

use App\Enums\BusinessType;
use App\Enums\CompensationType;
use App\Enums\OwnerTransactionType;
use App\Enums\PaymentMethod;
use App\Models\Business;
use App\Models\ExpenseCategory;
use App\Models\OwnerTransaction;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class CreateBusiness
{
    /**
     * A new business comes with the owner's own staff profile ("আমি"), the default
     * expense categories, and the money already on hand as opening balances.
     *
     * @param  array<string, int>  $openingBalances  payment method => poisha
     */
    public function handle(User $owner, string $name, BusinessType $type, array $openingBalances = []): Business
    {
        return DB::transaction(function () use ($owner, $name, $type, $openingBalances) {
            $business = new Business(['name' => $name, 'type' => $type]);
            $business->owner_id = $owner->id;
            $business->save();

            $profile = $business->staff()->make([
                'name' => $owner->name,
                'phone' => $owner->phone,
                'compensation_type' => CompensationType::Owner,
                'joined_on' => now()->toDateString(),
            ]);
            $profile->forceFill(['is_owner' => true, 'user_id' => $owner->id, 'created_by' => $owner->id])->save();

            $sort = 10;
            foreach (ExpenseCategory::DEFAULTS as $key => $icon) {
                $business->expenseCategories()->create(['key' => $key, 'icon' => $icon, 'sort' => $sort += 10]);
            }

            foreach ($openingBalances as $method => $amount) {
                if ($amount > 0) {
                    OwnerTransaction::create([
                        'business_id' => $business->id,
                        'type' => OwnerTransactionType::Opening,
                        'date' => now()->toDateString(),
                        'amount' => $amount,
                        'payment_method' => PaymentMethod::from($method),
                        'created_by' => $owner->id,
                    ]);
                }
            }

            $owner->update(['last_business_id' => $business->id]);

            return $business;
        });
    }
}
