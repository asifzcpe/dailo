import { Link, usePage } from '@inertiajs/react';
import { useT } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { daily, monthly, staff, yearly } from '@/routes/reports';

export function ReportTabs({
    active,
}: {
    active: 'daily' | 'monthly' | 'yearly' | 'staff';
}) {
    const { business } = usePage().props;
    const { t } = useT();
    const id = business!.id;
    const tabs = [
        { key: 'daily', href: daily.url(id) },
        { key: 'monthly', href: monthly.url(id) },
        { key: 'yearly', href: yearly.url(id) },
        { key: 'staff', href: staff.url({ business: id }) },
    ] as const;

    return (
        <nav
            className="mb-4 grid grid-cols-4 gap-1 rounded-2xl bg-muted p-1"
            aria-label={t('reports.title')}
        >
            {tabs.map((tab) => (
                <Link
                    key={tab.key}
                    href={tab.href}
                    aria-current={active === tab.key ? 'page' : undefined}
                    className={cn(
                        'flex h-11 items-center justify-center rounded-xl font-semibold',
                        active === tab.key
                            ? 'bg-background shadow-sm'
                            : 'text-muted-foreground',
                    )}
                >
                    {t(`reports.${tab.key}`)}
                </Link>
            ))}
        </nav>
    );
}

export function ProfitHero({ profit, help }: { profit: number; help: string }) {
    const { t, money } = useT();

    return (
        <div
            className={cn(
                'rounded-2xl p-4',
                profit >= 0 ? 'bg-income-soft' : 'bg-expense-soft',
            )}
        >
            <p className="font-semibold">
                {profit >= 0
                    ? `↑ ${t('reports.profit')}`
                    : `↓ ${t('reports.loss')}`}
            </p>
            <p
                className={cn(
                    'tabular text-4xl font-bold',
                    profit >= 0 ? 'text-income' : 'text-expense',
                )}
            >
                {money(Math.abs(profit))}
            </p>
            <p className="mt-1 text-xs text-foreground/70">{help}</p>
        </div>
    );
}
