import { Check } from 'lucide-react';
import { StaffAvatar } from '@/components/staff-avatar';
import { useT } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import type { StaffLite } from '@/types';

export function StaffPicker<T extends StaffLite>({
    staff,
    value,
    onChange,
    caption,
}: {
    staff: T[];
    value: number | null;
    onChange: (id: number) => void;
    caption?: (s: T) => React.ReactNode;
}) {
    const { t } = useT();

    return (
        <div
            role="radiogroup"
            aria-label={t('income.who')}
            className="grid grid-cols-3 gap-2 sm:grid-cols-4"
        >
            {staff.map((s) => {
                const selected = value === s.id;

                return (
                    <button
                        key={s.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => onChange(s.id)}
                        className={cn(
                            'relative flex flex-col items-center gap-1 rounded-2xl border-2 px-1 py-2 text-center',
                            selected
                                ? 'border-income bg-income-soft'
                                : 'border-border bg-background',
                        )}
                    >
                        {selected && (
                            <Check
                                className="absolute top-1.5 right-1.5 size-4 text-income"
                                aria-hidden
                            />
                        )}
                        <StaffAvatar
                            name={s.name}
                            photoUrl={s.photo_url}
                            isOwner={s.is_owner}
                            className="size-14"
                        />
                        <span className="line-clamp-1 text-sm font-semibold">
                            {s.is_owner ? `${s.name}` : s.name}
                        </span>
                        {caption && (
                            <span className="text-xs text-muted-foreground">
                                {caption(s)}
                            </span>
                        )}
                    </button>
                );
            })}
        </div>
    );
}
