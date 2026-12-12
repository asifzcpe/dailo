import type { LucideIcon } from 'lucide-react';
import { Money, type Tone } from '@/components/money';
import { cn } from '@/lib/utils';

const bg: Record<Tone, string> = {
    income: 'bg-income-soft',
    expense: 'bg-expense-soft',
    owed: 'bg-owed-soft',
    neutral: 'bg-muted',
};

export function SummaryCard({
    label,
    value,
    tone = 'neutral',
    icon: Icon,
    hint,
    className,
    big = false,
}: {
    label: string;
    value: number;
    tone?: Tone;
    icon?: LucideIcon;
    hint?: string;
    className?: string;
    big?: boolean;
}) {
    return (
        <div className={cn('rounded-2xl p-3', bg[tone], className)}>
            <div className="flex items-center gap-1.5 text-sm font-medium text-foreground/75">
                {Icon && <Icon className="size-4 shrink-0" aria-hidden />}
                <span>{label}</span>
            </div>
            <Money
                value={value}
                tone={tone}
                className={cn('mt-0.5 block', big ? 'text-3xl' : 'text-2xl')}
            />
            {hint && (
                <p className="mt-0.5 text-xs text-foreground/60">{hint}</p>
            )}
        </div>
    );
}
