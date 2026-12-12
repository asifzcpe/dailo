<?php

namespace Database\Seeders;

use App\Actions\CreateBusiness;
use App\Enums\BusinessType;
use App\Enums\CompensationType;
use App\Enums\IncomeEntryType;
use App\Enums\PaymentKind;
use App\Models\Business;
use App\Models\Expense;
use App\Models\Staff;
use App\Models\User;
use App\Services\DailyClosingService;
use App\Services\IncomeService;
use App\Services\LedgerService;
use App\Services\StaffPaymentService;
use Carbon\CarbonImmutable;
use Illuminate\Database\Seeder;

/**
 * A realistic salon with about 60 days of history, entered through the same services
 * the app uses, so every rule (commission snapshots, salary accrual, closings) applies.
 *
 * Owner login: 01700000000 / 123456 — Staff login (রহিম): 01800000000 / 123456
 */
class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        mt_srand(42);

        $owner = User::create(['name' => 'আব্দুর রহমান', 'phone' => '01700000000', 'password' => '123456', 'locale' => 'bn']);
        $business = app(CreateBusiness::class)->handle($owner, 'ভাই ভাই হেয়ার কাটিং', BusinessType::Barbershop, ['cash' => 500000, 'bkash' => 200000]);

        $start = CarbonImmutable::today()->subDays(60);
        $rahim = $this->staff($business, $start, ['name' => 'রহিম', 'phone' => '01800000000', 'compensation_type' => CompensationType::Percentage, 'commission_bps' => 4000]);
        $karim = $this->staff($business, $start, ['name' => 'করিম', 'compensation_type' => CompensationType::Percentage, 'commission_bps' => 3500]);
        $jamal = $this->staff($business, $start, ['name' => 'জামাল', 'compensation_type' => CompensationType::Monthly, 'monthly_salary' => 1200000]);
        $sumon = $this->staff($business, $start, ['name' => 'সুমন', 'compensation_type' => CompensationType::Daily, 'daily_wage' => 50000]);
        $ownerProfile = $business->ownerProfile;

        $rahim->user()->associate(User::create(['name' => 'রহিম', 'phone' => '01800000000', 'password' => '123456', 'locale' => 'bn']))->save();

        $incomes = app(IncomeService::class);
        $ledger = app(LedgerService::class);
        $payments = app(StaffPaymentService::class);
        $closings = app(DailyClosingService::class);
        $categories = $business->expenseCategories()->pluck('id', 'key');
        $methods = ['cash', 'cash', 'cash', 'bkash', 'nagad'];

        for ($day = $start; $day->lt(CarbonImmutable::today()); $day = $day->addDay()) {
            $date = $day->toDateString();
            $friday = $day->isFriday();

            foreach ([[$rahim, 1800, 3200], [$karim, 1400, 2800], [$jamal, 1000, 2200], [$ownerProfile, 800, 2000]] as [$staff, $min, $max]) {
                if (mt_rand(1, 10) === 1) {
                    continue; // day off
                }
                $amount = mt_rand($min, $max) * ($friday ? 130 : 100);
                $incomes->record($business, $staff, [
                    'date' => $date,
                    'amount' => intdiv($amount, 1000) * 1000,
                    'payment_method' => $methods[array_rand($methods)],
                    'entry_type' => IncomeEntryType::DailyTotal->value,
                ], $owner);
            }

            if (mt_rand(1, 3) === 1) {
                $ledger->save($business, Expense::class, ['expense_category_id' => $categories['materials'], 'date' => $date, 'amount' => mt_rand(3, 12) * 10000, 'payment_method' => 'cash', 'note' => 'শ্যাম্পু, ব্লেড'], $owner);
            }
            if (mt_rand(1, 2) === 1) {
                $ledger->save($business, Expense::class, ['expense_category_id' => $categories['food'], 'date' => $date, 'amount' => mt_rand(8, 20) * 1000, 'payment_method' => 'cash', 'note' => 'চা-নাস্তা'], $owner);
            }
            if ($day->day === 5) {
                $ledger->save($business, Expense::class, ['expense_category_id' => $categories['rent'], 'date' => $date, 'amount' => 1500000, 'payment_method' => 'bkash', 'note' => 'দোকান ভাড়া'], $owner);
                $ledger->save($business, Expense::class, ['expense_category_id' => $categories['electricity'], 'date' => $date, 'amount' => mt_rand(28, 40) * 10000, 'payment_method' => 'cash'], $owner);
            }

            // Commission staff are paid most evenings; one advance mid-period.
            foreach ([$rahim, $karim] as $staff) {
                $owed = $payments->balance($staff);
                if ($owed > 0 && mt_rand(1, 3) > 1) {
                    $payments->pay($business, $staff, ['amount' => $owed, 'kind' => PaymentKind::Settlement->value, 'payment_method' => 'cash', 'date' => $date], $owner);
                }
            }
            if ($day->day === 15) {
                $payments->pay($business, $jamal, ['amount' => 300000, 'kind' => PaymentKind::Advance->value, 'payment_method' => 'cash', 'date' => $date, 'note' => 'অগ্রিম'], $owner);
            }

            // Close each past day; Sumon (daily wage) misses about one day in eight.
            $closings->close($business, $date, $owner, [$sumon->id => mt_rand(1, 8) !== 1], null, null);

            if ($day->day === 1) {
                $payments->accrueForBusiness($business);
            }
        }

        $payments->accrueForBusiness($business);
    }

    /**
     * @param  array<string, mixed>  $attributes
     */
    private function staff(Business $business, CarbonImmutable $start, array $attributes): Staff
    {
        $staff = $business->staff()->make([...$attributes, 'joined_on' => $start->toDateString()]);
        $staff->created_by = $business->owner_id;
        $staff->created_at = $start;
        $staff->save();

        return $staff->refresh();
    }
}
