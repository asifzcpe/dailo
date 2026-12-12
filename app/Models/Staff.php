<?php

namespace App\Models;

use App\Enums\CompensationType;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Facades\Storage;

/**
 * Current pay terms only. Past incomes and earnings carry their own rate snapshots.
 *
 * @property int $id
 * @property int $business_id
 * @property int|null $user_id
 * @property string $name
 * @property string|null $phone
 * @property string|null $photo_path
 * @property bool $is_owner
 * @property CompensationType $compensation_type
 * @property int $commission_bps
 * @property int $monthly_salary
 * @property int $daily_wage
 * @property string $joined_on
 * @property string|null $left_on
 * @property bool $is_active
 */
#[Fillable(['name', 'phone', 'compensation_type', 'commission_bps', 'monthly_salary', 'daily_wage', 'joined_on', 'left_on', 'is_active'])]
class Staff extends Model
{
    use HasFactory;

    protected $table = 'staff';

    protected $appends = ['photo_url'];

    protected function casts(): array
    {
        return [
            'compensation_type' => CompensationType::class,
            'is_owner' => 'boolean',
            'is_active' => 'boolean',
            'commission_bps' => 'integer',
            'monthly_salary' => 'integer',
            'daily_wage' => 'integer',
        ];
    }

    public function business(): BelongsTo
    {
        return $this->belongsTo(Business::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function incomes(): HasMany
    {
        return $this->hasMany(Income::class);
    }

    public function earnings(): HasMany
    {
        return $this->hasMany(StaffEarning::class);
    }

    public function payments(): HasMany
    {
        return $this->hasMany(StaffPayment::class);
    }

    /**
     * @param  Builder<Staff>  $query
     */
    public function scopeActive(Builder $query): void
    {
        $query->where('is_active', true);
    }

    /**
     * The commission rate that applies to new income. The owner never pays themselves commission.
     */
    public function currentCommissionBps(): int
    {
        return $this->compensation_type->earnsCommission() ? $this->commission_bps : 0;
    }

    public function getPhotoUrlAttribute(): ?string
    {
        return $this->photo_path ? Storage::disk(config('app.photo_disk'))->url($this->photo_path) : null;
    }
}
