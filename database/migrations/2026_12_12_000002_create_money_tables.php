<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Financial records are never deleted or edited in place. A correction voids the
 * old row (voided_* columns) and inserts a replacement pointing at it (replaces_id).
 * Every amount is integer poisha.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('incomes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('business_id')->constrained();
            $table->foreignId('staff_id')->constrained('staff');
            $table->date('date');
            $table->string('entry_type', 20);
            $table->unsignedBigInteger('amount');
            $table->string('payment_method', 10);
            // Snapshot of the rate and split at the time of saving: history never changes.
            $table->unsignedSmallInteger('commission_bps');
            $table->unsignedBigInteger('commission_amount');
            $table->unsignedBigInteger('business_share');
            $table->string('description', 255)->nullable();
            $this->recordColumns($table, 'incomes');
            // 1 only for an active daily total, so (staff, date, flag) allows one per day
            // while voided rows and individual entries (NULL) never collide.
            $table->unsignedTinyInteger('daily_total_flag')->nullable()
                ->storedAs("CASE WHEN voided_at IS NULL AND entry_type = 'daily_total' THEN 1 ELSE NULL END");

            $table->index(['business_id', 'date']);
            $table->index(['staff_id', 'date']);
            $table->unique(['staff_id', 'date', 'daily_total_flag']);
        });

        Schema::create('expenses', function (Blueprint $table) {
            $table->id();
            $table->foreignId('business_id')->constrained();
            $table->foreignId('expense_category_id')->constrained();
            $table->date('date');
            $table->unsignedBigInteger('amount');
            $table->string('payment_method', 10);
            $table->string('note', 255)->nullable();
            $this->recordColumns($table, 'expenses');

            $table->index(['business_id', 'date']);
        });

        Schema::create('staff_earnings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('business_id')->constrained();
            $table->foreignId('staff_id')->constrained('staff');
            $table->string('type', 20);
            $table->date('period_start');
            $table->date('period_end');
            $table->unsignedBigInteger('amount');
            // Monthly salary or daily wage used for this row, and days counted (proration).
            $table->unsignedBigInteger('rate_snapshot');
            $table->unsignedSmallInteger('days_counted')->default(1);
            $this->recordColumns($table, 'staff_earnings', idempotent: false);
            $table->unsignedTinyInteger('active_flag')->nullable()
                ->storedAs('CASE WHEN voided_at IS NULL THEN 1 ELSE NULL END');

            $table->index(['business_id', 'period_start']);
            // A period is earned once: one active salary per month, one wage per day.
            $table->unique(['staff_id', 'type', 'period_start', 'active_flag']);
        });

        Schema::create('staff_payments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('business_id')->constrained();
            $table->foreignId('staff_id')->constrained('staff');
            $table->date('date');
            $table->unsignedBigInteger('amount');
            $table->string('kind', 20);
            $table->string('payment_method', 10);
            $table->string('note', 255)->nullable();
            $this->recordColumns($table, 'staff_payments');

            $table->index(['business_id', 'date']);
            $table->index(['staff_id', 'date']);
        });

        Schema::create('owner_transactions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('business_id')->constrained();
            $table->string('type', 20);
            $table->date('date');
            $table->unsignedBigInteger('amount');
            $table->string('payment_method', 10);
            $table->string('note', 255)->nullable();
            $this->recordColumns($table, 'owner_transactions');

            $table->index(['business_id', 'date']);
        });

        Schema::create('daily_closings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('business_id')->constrained();
            $table->date('date');
            // What the owner confirmed (refreshed if an authorized correction follows).
            $table->unsignedBigInteger('income_total');
            $table->unsignedBigInteger('staff_earned_total');
            $table->unsignedBigInteger('expense_total');
            $table->unsignedBigInteger('staff_paid_total');
            $table->bigInteger('remaining');
            $table->bigInteger('expected_cash');
            $table->bigInteger('counted_cash')->nullable();
            $table->string('note', 255)->nullable();
            $table->foreignId('closed_by')->constrained('users');
            $table->timestamp('closed_at');
            $table->timestamp('corrected_at')->nullable();
            $table->timestamps();

            $table->unique(['business_id', 'date']);
        });

        Schema::create('audit_logs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('business_id')->constrained();
            $table->foreignId('user_id')->nullable()->constrained();
            $table->string('subject_type', 40);
            $table->unsignedBigInteger('subject_id');
            $table->string('action', 30);
            $table->json('before')->nullable();
            $table->json('after')->nullable();
            $table->string('reason', 255)->nullable();
            $table->timestamp('created_at');

            $table->index(['business_id', 'created_at']);
            $table->index(['subject_type', 'subject_id']);
        });
    }

    private function recordColumns(Blueprint $table, string $self, bool $idempotent = true): void
    {
        if ($idempotent) {
            // One key per rendered form: a double tap or a resent request saves once.
            $table->uuid('idempotency_key')->nullable()->unique();
        }
        $table->foreignId('created_by')->constrained('users');
        $table->timestamp('voided_at')->nullable();
        $table->foreignId('voided_by')->nullable()->constrained('users');
        $table->string('void_reason', 255)->nullable();
        $table->foreignId('replaces_id')->nullable()->constrained($self);
        $table->timestamps();
    }

    public function down(): void
    {
        Schema::dropIfExists('audit_logs');
        Schema::dropIfExists('daily_closings');
        Schema::dropIfExists('owner_transactions');
        Schema::dropIfExists('staff_payments');
        Schema::dropIfExists('staff_earnings');
        Schema::dropIfExists('expenses');
        Schema::dropIfExists('incomes');
    }
};
