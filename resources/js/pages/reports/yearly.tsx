import { router, usePage } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MonthlyIncomeExpenseChart, ProfitChart } from '@/components/charts';
import { Money } from '@/components/money';
import { PageHeader } from '@/components/page-header';
import { ProfitHero, ReportTabs } from '@/components/report-tabs';
import { SummaryCard } from '@/components/summary-card';
import { localDigits, useT } from '@/lib/i18n';
import { monthly, yearly } from '@/routes/reports';

type Month = {
    month: string;
    income: number;
    commission: number;
    wages: number;
    salary: number;
    expenses: number;
    profit: number;
    salary_is_estimate: boolean;
};
type Report = {
    year: number;
    months: Month[];
    totals: {
        income: number;
        expenses: number;
        staff_cost: number;
        profit: number;
    };
};

export default function YearlyReport({ report }: { report: Report }) {
    const { business } = usePage().props;
    const { t, date, locale } = useT();
    const id = business!.id;
    const go = (y: number) =>
        router.get(yearly.url(id, { query: { year: y } }));

    return (
        <div className="space-y-4">
            <PageHeader title={t('reports.title')} />
            <ReportTabs active="yearly" />
            <div className="flex items-center justify-between">
                <button
                    type="button"
                    onClick={() => go(report.year - 1)}
                    className="grid size-11 place-items-center rounded-full border"
                    aria-label={t('common.previous')}
                >
                    <ChevronLeft className="size-5" />
                </button>
                <p className="text-lg font-bold">
                    {localDigits(report.year, locale)}
                </p>
                <button
                    type="button"
                    disabled={report.year >= new Date().getFullYear()}
                    onClick={() => go(report.year + 1)}
                    className="grid size-11 place-items-center rounded-full border disabled:opacity-30"
                    aria-label={t('common.next')}
                >
                    <ChevronRight className="size-5" />
                </button>
            </div>

            <ProfitHero
                profit={report.totals.profit}
                help={t('reports.profit_help')}
            />
            <div className="grid grid-cols-3 gap-2">
                <SummaryCard
                    label={t('reports.income')}
                    value={report.totals.income}
                    tone="income"
                />
                <SummaryCard
                    label={t('reports.expenses')}
                    value={report.totals.expenses}
                    tone="expense"
                />
                <SummaryCard
                    label={t('reports.staff_cost')}
                    value={report.totals.staff_cost}
                />
            </div>

            {report.months.length > 0 && (
                <>
                    <section className="space-y-2 rounded-2xl border p-3">
                        <h2 className="font-bold">
                            {t('reports.income_vs_expense')}
                        </h2>
                        <MonthlyIncomeExpenseChart data={report.months} />
                    </section>
                    <section className="space-y-2 rounded-2xl border p-3">
                        <h2 className="font-bold">
                            {t('reports.profit_trend')}
                        </h2>
                        <ProfitChart data={report.months} />
                    </section>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b text-left text-muted-foreground">
                                    <th className="py-2 font-medium">
                                        {t('common.month')}
                                    </th>
                                    <th className="py-2 text-right font-medium">
                                        {t('reports.income')}
                                    </th>
                                    <th className="py-2 text-right font-medium">
                                        {t('reports.expenses')}
                                    </th>
                                    <th className="py-2 text-right font-medium">
                                        {t('reports.profit')}
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {report.months.map((m) => (
                                    <tr key={m.month} className="border-b">
                                        <td className="py-2">
                                            <button
                                                type="button"
                                                className="font-semibold underline"
                                                onClick={() =>
                                                    router.get(
                                                        monthly.url(id, {
                                                            query: {
                                                                month: m.month,
                                                            },
                                                        }),
                                                    )
                                                }
                                            >
                                                {date(`${m.month}-01`, {
                                                    month: 'long',
                                                })}
                                            </button>
                                        </td>
                                        <td className="py-2 text-right">
                                            <Money
                                                value={m.income}
                                                tone="income"
                                            />
                                        </td>
                                        <td className="py-2 text-right">
                                            <Money
                                                value={m.expenses}
                                                tone="expense"
                                            />
                                        </td>
                                        <td className="py-2 text-right">
                                            <Money
                                                value={m.profit}
                                                tone={
                                                    m.profit < 0
                                                        ? 'expense'
                                                        : 'neutral'
                                                }
                                            />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
        </div>
    );
}
