<?php

namespace App\Enums;

trait HasLabel
{
    public function label(): string
    {
        return __('app.enum.'.static::translationKey().'.'.$this->value);
    }

    /**
     * @return list<string>
     */
    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
}
