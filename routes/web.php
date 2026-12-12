<?php

use App\Http\Controllers\BusinessController;
use App\Http\Controllers\ClosingController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ExpenseCategoryController;
use App\Http\Controllers\ExpenseController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\IncomeController;
use App\Http\Controllers\MeController;
use App\Http\Controllers\OwnerTransactionController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\StaffController;
use App\Http\Controllers\StaffPaymentController;
use App\Http\Controllers\TransactionController;
use Illuminate\Support\Facades\Route;

Route::get('/', HomeController::class)->name('home');

Route::middleware('auth')->group(function () {
    Route::get('businesses', [BusinessController::class, 'index'])->name('businesses.index');
    Route::get('businesses/create', [BusinessController::class, 'create'])->name('businesses.create');
    Route::post('businesses', [BusinessController::class, 'store'])->name('businesses.store');

    // Everything inside a business. Child models are resolved through the business
    // (scoped bindings), so an id from another business is a 404.
    Route::prefix('b/{business}')->middleware('business')->scopeBindings()->group(function () {
        Route::get('/', DashboardController::class)->name('dashboard');
        Route::get('me', MeController::class)->name('me');

        // Staff may record their own income for today; the request enforces the rest.
        Route::get('incomes/create', [IncomeController::class, 'create'])->name('incomes.create');
        Route::post('incomes', [IncomeController::class, 'store'])->name('incomes.store');
        Route::get('incomes/{income}/correct', [IncomeController::class, 'edit'])->name('incomes.edit');
        Route::post('incomes/{income}/correct', [IncomeController::class, 'update'])->name('incomes.update');
        Route::post('incomes/{income}/void', [IncomeController::class, 'void'])->name('incomes.void');

        Route::middleware('owner')->group(function () {
            Route::get('settings', [BusinessController::class, 'edit'])->name('businesses.edit');
            Route::put('settings', [BusinessController::class, 'update'])->name('businesses.update');

            Route::get('categories', [ExpenseCategoryController::class, 'index'])->name('categories.index');
            Route::post('categories', [ExpenseCategoryController::class, 'store'])->name('categories.store');
            Route::put('categories/{expenseCategory}', [ExpenseCategoryController::class, 'update'])->name('categories.update');

            Route::get('transactions', TransactionController::class)->name('transactions.index');

            Route::get('expenses/create', [ExpenseController::class, 'create'])->name('expenses.create');
            Route::post('expenses', [ExpenseController::class, 'store'])->name('expenses.store');
            Route::get('expenses/{expense}/correct', [ExpenseController::class, 'edit'])->name('expenses.edit');
            Route::post('expenses/{expense}/correct', [ExpenseController::class, 'update'])->name('expenses.update');
            Route::post('expenses/{expense}/void', [ExpenseController::class, 'void'])->name('expenses.void');

            Route::get('owner-money/create', [OwnerTransactionController::class, 'create'])->name('owner-money.create');
            Route::post('owner-money', [OwnerTransactionController::class, 'store'])->name('owner-money.store');
            Route::post('owner-money/{ownerTransaction}/void', [OwnerTransactionController::class, 'void'])->name('owner-money.void');

            Route::get('staff', [StaffController::class, 'index'])->name('staff.index');
            Route::get('staff/create', [StaffController::class, 'create'])->name('staff.create');
            Route::post('staff', [StaffController::class, 'store'])->name('staff.store');
            Route::get('staff/{staff}', [StaffController::class, 'show'])->name('staff.show');
            Route::get('staff/{staff}/edit', [StaffController::class, 'edit'])->name('staff.edit');
            Route::post('staff/{staff}', [StaffController::class, 'update'])->name('staff.update');
            Route::put('staff/{staff}/account', [StaffController::class, 'account'])->name('staff.account');
            Route::post('staff/{staff}/attendance', [StaffController::class, 'attendance'])->name('staff.attendance');

            Route::get('staff/{staff}/pay', [StaffPaymentController::class, 'create'])->name('payments.create');
            Route::post('staff/{staff}/pay', [StaffPaymentController::class, 'store'])->name('payments.store');
            Route::post('payments/{staffPayment}/void', [StaffPaymentController::class, 'void'])->name('payments.void');

            Route::get('closing/{date?}', [ClosingController::class, 'show'])->name('closing.show');
            Route::post('closing/{date}', [ClosingController::class, 'store'])->name('closing.store');

            Route::get('reports', [ReportController::class, 'daily'])->name('reports.daily');
            Route::get('reports/monthly', [ReportController::class, 'monthly'])->name('reports.monthly');
            Route::get('reports/yearly', [ReportController::class, 'yearly'])->name('reports.yearly');
            Route::get('reports/staff/{staff?}', [ReportController::class, 'staff'])->name('reports.staff');
        });
    });
});

require __DIR__.'/settings.php';
