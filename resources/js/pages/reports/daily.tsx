import { router, usePage } from '@inertiajs/react';
import { Lock } from 'lucide-react';
import { DateFilter } from '@/components/date-filter';
import { Money } from '@/components/money';
import { PageHeader } from '@/components/page-header';
import { ReportTabs } from '@/components/report-tabs';
import { SummaryCard } from '@/components/summary-card';
import { useT } from '@/lib/i18n';
import { daily } from '@/routes/reports';
import type { DaySummary } from '@/types';

export default function DailyReport({
    date,
    summary,
    staff,
    isClosed,
}: {
    date: string;
    summary: DaySummary;
    staff: Record<number, string>;
    isClosed: boolean;
}) {
    const { business } = usePage().props;
    const { t } = useT();
    const id = business!.id;
    const rows = Object.entries(summary.by_staff);

    return (
        <div className="space-y-4">
            <PageHeader title={t('reports.title')} />
            <ReportTabs active="daily" />
            <DateFilter
                value={date}
                onChange={(d) =>
                    router.get(daily.url(id, { query: { date: d } }))
                }
            />
            {isClosed && (
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Lock className="size-4" /> {t('dashboard.day_closed')}
                </p>
            )}
            <div className="grid grid-cols-2 gap-2">
                <SummaryCard
                    label={t('reports.income')}
                    value={summary.income}
                    tone="income"
                />
                <SummaryCard
                    label={t('reports.expenses')}
                    value={summary.expenses}
                    tone="expense"
                />
                <SummaryCard
                    label={t('reports.commission_wages')}
                    value={summary.staff_earned}
                />
                <SummaryCard
                    label={t('closing.staff_paid')}
                    value={summary.staff_paid}
                />
                <SummaryCard
                    className="col-span-2"
                    big
                    label={t('closing.remaining')}
                    value={summary.remaining}
                    tone={summary.remaining < 0 ? 'expense' : 'income'}
                    hint={t('dashboard.remaining_help')}
                />
            </div>
            {rows.length > 0 ? (
                <table className="w-full text-base">
                    <thead>
                        <tr className="border-b text-left text-sm text-muted-foreground">
                            <th className="py-2 font-medium">
                                {t('staff.name')}
                            </th>
                            <th className="py-2 text-right font-medium">
                                {t('reports.income')}
                            </th>
                            <th className="py-2 text-right font-medium">
                                {t('reports.commission_wages')}
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map(([sid, r]) => (
                            <tr key={sid} className="border-b">
                                <td className="py-2 font-semibold">
                                    {staff[Number(sid)]}
                                </td>
                                <td className="py-2 text-right">
                                    <Money value={r.income} tone="income" />
                                </td>
                                <td className="py-2 text-right">
                                    <Money value={r.commission + r.wage} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <p className="text-muted-foreground">{t('reports.no_data')}</p>
            )}
        </div>
    );
}
