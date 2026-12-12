import { useT } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { METHODS, type Method } from '@/types';

export function MethodPicker({
    value,
    onChange,
    methods = METHODS,
}: {
    value: Method;
    onChange: (m: Method) => void;
    methods?: Method[];
}) {
    const { t } = useT();

    return (
        <div
            role="radiogroup"
            aria-label={t('common.method')}
            className="flex flex-wrap gap-2"
        >
            {methods.map((m) => (
                <button
                    key={m}
                    type="button"
                    role="radio"
                    aria-checked={value === m}
                    onClick={() => onChange(m)}
                    className={cn(
                        'h-11 rounded-full border px-4 text-base font-medium',
                        value === m
                            ? 'border-foreground bg-foreground text-background'
                            : 'border-input bg-background',
                    )}
                >
                    {t(`enum.method.${m}`)}
                </button>
            ))}
        </div>
    );
}
