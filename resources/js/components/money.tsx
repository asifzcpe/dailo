import { useT } from '@/lib/i18n';
import { cn } from '@/lib/utils';

export type Tone = 'income' | 'expense' | 'owed' | 'neutral';

export const toneText: Record<Tone, string> = {
    income: 'text-income',
    expense: 'text-expense',
    owed: 'text-owed',
    neutral: 'text-foreground',
};

export function Money({
    value,
    tone = 'neutral',
    className,
}: {
    value: number;
    tone?: Tone;
    className?: string;
}) {
    const { money } = useT();

    return (
        <span
            className={cn(
                'tabular font-semibold whitespace-nowrap',
                toneText[tone],
                className,
            )}
        >
            {money(value)}
        </span>
    );
}
