import { router, usePage } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CategoryIcon } from '@/components/category-icon';
import { DailyIncomeChart } from '@/components/charts';
import { Money } from '@/components/money';
import { PageHeader } from '@/components/page-header';
import { ProfitHero, ReportTabs } from '@/components/report-tabs';
import { SummaryCard } from '@/components/summary-card';
import { formatMonth, useT } from '@/lib/i18n';
import { monthly } from '@/routes/reports';

type Report = {
    month: string;
    totals: {
        income: number;
        commission: number;
        wages: number;
        salary: number;
        expenses: number;
        profit: number;
        salary_is_estimate: boolean;
    };
    trend: { date: string; income: number; expense: number }[];
    expense_breakdown: { category: string; icon: string; total: number }[];
    outstanding: number;
    advances: number;
};

function shiftMonth(ym: string, by: number): string {
    const [y, m] = ym.split('-').map(Number);
    const d = new Date(y, m - 1 + by, 1);

    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export default function MonthlyReport({ report }: { report: Report }) {
    const { business } = usePage().props;
    const { t, locale } = useT();
    const id = business!.id;
    const go = (m: string) =>
        router.get(monthly.url(id, { query: { month: m } }));
    const now = new Date();
    const current = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const { totals } = report;
    const maxExpense = Math.max(
        1,
        ...report.expense_breakdown.map((e) => e.total),
    );

    return (
        <div className="space-y-4">
            <PageHeader title={t('reports.title')} />
            <ReportTabs active="monthly" />
            <div className="flex items-center justify-between">
                <button
                    type="button"
                    onClick={() => go(shiftMonth(report.month, -1))}
                    className="grid size-11 place-items-center rounded-full border"
                    aria-label={t('common.previous')}
                >
                    <ChevronLeft className="size-5" />
                </button>
                <p className="text-lg font-bold">
                    {formatMonth(report.month, locale)}
                </p>
                <button
                    type="button"
                    disabled={report.month >= current}
                    onClick={() => go(shiftMonth(report.month, 1))}
                    className="grid size-11 place-items-center rounded-full border disabled:opacity-30"
                    aria-label={t('common.next')}
                >
                    <ChevronRight className="size-5" />
                </button>
            </div>

            <ProfitHero
                profit={totals.profit}
                help={t('reports.profit_help')}
            />

            <div className="grid grid-cols-2 gap-2">
                <SummaryCard
                    label={`↑ ${t('reports.income')}`}
                    value={totals.income}
                    tone="income"
                />
                <SummaryCard
                    label={`↓ ${t('reports.expenses')}`}
                    value={totals.expenses}
                    tone="expense"
                />
                <SummaryCard
                    label={t('reports.commission_wages')}
                    value={totals.commission + totals.wages}
                />
                <SummaryCard
                    label={
                        totals.salary_is_estimate
                            ? t('reports.salary_estimate')
                            : t('reports.salary')
                    }
                    value={totals.salary}
                />
                <SummaryCard
                    label={`! ${t('reports.outstanding')}`}
                    value={report.outstanding}
                    tone="owed"
                />
                <SummaryCard
                    label={t('reports.advances')}
                    value={report.advances}
                />
            </div>

            <section className="space-y-2 rounded-2xl border p-3">
                <h2 className="font-bold">{t('reports.daily_trend')}</h2>
                <DailyIncomeChart data={report.trend} />
            </section>

            <section className="space-y-2 rounded-2xl border p-3">
                <h2 className="font-bold">{t('reports.expense_breakdown')}</h2>
                {report.expense_breakdown.length === 0 ? (
                    <p className="text-muted-foreground">
                        {t('reports.no_data')}
                    </p>
                ) : (
                    <ul className="space-y-2">
                        {report.expense_breakdown.map((e) => (
                            <li key={e.category}>
                                <div className="flex items-center gap-2">
                                    <CategoryIcon
                                        name={e.icon}
                                        className="size-4 text-expense"
                                    />
                                    <span className="flex-1">{e.category}</span>
                                    <Money value={e.total} />
                                </div>
                                <div className="mt-1 h-2 rounded-full bg-muted">
                                    <div
                                        className="h-2 rounded-full bg-expense"
                                        style={{
                                            width: `${(e.total / maxExpense) * 100}%`,
                                        }}
                                    />
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    );
}
