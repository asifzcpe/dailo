<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('businesses', function (Blueprint $table) {
            $table->id();
            $table->foreignId('owner_id')->constrained('users');
            $table->string('name', 120);
            $table->string('type', 20);
            $table->timestamps();
        });

        Schema::create('staff', function (Blueprint $table) {
            $table->id();
            $table->foreignId('business_id')->constrained();
            $table->foreignId('user_id')->nullable()->constrained();
            $table->string('name', 100);
            $table->string('phone', 20)->nullable();
            $table->string('photo_path')->nullable();
            $table->boolean('is_owner')->default(false);
            $table->string('compensation_type', 20);
            // Basis points: 4000 = 40.00%.
            $table->unsignedSmallInteger('commission_bps')->default(0);
            // Money is always integer poisha (৳1 = 100).
            $table->unsignedBigInteger('monthly_salary')->default(0);
            $table->unsignedBigInteger('daily_wage')->default(0);
            $table->date('joined_on');
            $table->date('left_on')->nullable();
            $table->boolean('is_active')->default(true);
            $table->foreignId('created_by')->constrained('users');
            $table->timestamps();

            $table->index(['business_id', 'is_active']);
            $table->unique(['business_id', 'user_id']);
        });

        Schema::create('expense_categories', function (Blueprint $table) {
            $table->id();
            $table->foreignId('business_id')->constrained();
            // Default categories carry a translation key; custom ones carry a name.
            $table->string('key', 30)->nullable();
            $table->string('name', 60)->nullable();
            $table->string('icon', 30)->default('circle');
            $table->unsignedSmallInteger('sort')->default(100);
            $table->timestamp('archived_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('expense_categories');
        Schema::dropIfExists('staff');
        Schema::dropIfExists('businesses');
    }
};
