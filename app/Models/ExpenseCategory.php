<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @property int $id
 * @property int $business_id
 * @property string|null $key
 * @property string|null $name
 * @property string $icon
 * @property int $sort
 */
#[Fillable(['key', 'name', 'icon', 'sort', 'archived_at'])]
class ExpenseCategory extends Model
{
    public const DEFAULTS = [
        'rent' => 'store',
        'electricity' => 'zap',
        'water' => 'droplet',
        'equipment' => 'wrench',
        'materials' => 'package',
        'maintenance' => 'hammer',
        'food' => 'utensils',
        'transport' => 'bus',
        'other' => 'ellipsis',
    ];

    protected $appends = ['label'];

    protected function casts(): array
    {
        return ['archived_at' => 'datetime'];
    }

    public function business(): BelongsTo
    {
        return $this->belongsTo(Business::class);
    }

    /**
     * @param  Builder<ExpenseCategory>  $query
     */
    public function scopeAvailable(Builder $query): void
    {
        $query->whereNull('archived_at')->orderBy('sort')->orderBy('id');
    }

    public function getLabelAttribute(): string
    {
        return $this->key ? __('app.category.'.$this->key) : (string) $this->name;
    }
}
