import { shiftDate, todayString, useT } from '@/lib/i18n';
import { cn } from '@/lib/utils';

/**
 * Today / yesterday as one tap, any other day through the native date picker.
 */
export function DateFilter({
    value,
    onChange,
    max = todayString(),
    id = 'date',
}: {
    value: string;
    onChange: (date: string) => void;
    max?: string;
    id?: string;
}) {
    const { t } = useT();
    const today = todayString();
    const yesterday = shiftDate(today, -1);

    const chip = (date: string, label: string) => (
        <button
            type="button"
            onClick={() => onChange(date)}
            className={cn(
                'h-11 rounded-full border px-4 font-medium',
                value === date
                    ? 'border-foreground bg-foreground text-background'
                    : 'bg-background',
            )}
        >
            {label}
        </button>
    );

    return (
        <div className="flex flex-wrap items-center gap-2">
            {chip(today, t('common.today'))}
            {chip(yesterday, t('common.yesterday'))}
            <label htmlFor={id} className="sr-only">
                {t('common.date')}
            </label>
            <input
                id={id}
                type="date"
                value={value}
                max={max}
                onChange={(e) => e.target.value && onChange(e.target.value)}
                className="h-11 rounded-full border bg-background px-3 text-base"
            />
        </div>
    );
}
