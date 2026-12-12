<?php

use App\Models\Business;
use App\Services\StaffPaymentService;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('salaries:accrue', function (StaffPaymentService $payments) {
    Business::query()->each(fn (Business $business) => $payments->accrueForBusiness($business));
    $this->info('Monthly salaries counted for finished months.');
})->purpose('Count monthly salaries for every finished month (safe to run repeatedly)');

Schedule::command('salaries:accrue')->dailyAt('00:10');
