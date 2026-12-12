<?php

namespace App\Enums;

enum AuditAction: string
{
    use HasLabel;

    case Created = 'created';
    case Corrected = 'corrected';
    case Voided = 'voided';
    case Closed = 'closed';
    case StaffTermsChanged = 'staff_terms_changed';
    case Attendance = 'attendance';

    public static function translationKey(): string
    {
        return 'audit';
    }
}
