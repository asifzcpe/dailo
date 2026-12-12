import {
    Bar,
    BarChart,
    CartesianGrid,
    Legend,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';
import { formatMoney, localDigits, useT } from '@/lib/i18n';

const INCOME = '#0f8f63';
const EXPENSE = '#cf3a2c';
const AXIS = { fontSize: 12, fill: '#6b7280' };

/** Compact axis label in taka: 12k / ১২হা, never with poisha. */
function useAxisMoney() {
    const { locale } = useT();

    return (poisha: number) => {
        const taka = Math.round(poisha / 100);
        const s =
            Math.abs(taka) >= 1000
                ? `${Math.round(taka / 1000)}k`
                : String(taka);

        return localDigits(s, locale);
    };
}

function TooltipBox({
    active,
    payload,
    label,
    labelFormat,
}: {
    active?: boolean;
    payload?: { name: string; value: number; color: string }[];
    label?: string;
    labelFormat: (l: string) => string;
}) {
    const { locale } = useT();

    if (!active || !payload?.length) {
        return null;
    }

    return (
        <div className="rounded-xl border bg-background px-3 py-2 text-sm shadow-md">
            <p className="font-semibold">{labelFormat(String(label))}</p>
            {payload.map((p) => (
                <p key={p.name} className="flex items-center gap-2">
                    <span
                        className="size-2.5 rounded-sm"
                        style={{ background: p.color }}
                        aria-hidden
                    />
                    {p.name}:{' '}
                    <strong className="tabular">
                        {formatMoney(p.value, locale)}
                    </strong>
                </p>
            ))}
        </div>
    );
}

/** One series, so no legend: the chart's heading names it. */
export function DailyIncomeChart({
    data,
}: {
    data: { date: string; income: number }[];
}) {
    const { t, date, locale } = useT();
    const axisMoney = useAxisMoney();

    return (
        <div
            className="h-48 w-full"
            role="img"
            aria-label={t('reports.daily_trend')}
        >
            <ResponsiveContainer>
                <BarChart
                    data={data}
                    margin={{ top: 4, right: 4, bottom: 0, left: -12 }}
                >
                    <CartesianGrid vertical={false} stroke="#e5e7eb" />
                    <XAxis
                        dataKey="date"
                        tick={AXIS}
                        tickLine={false}
                        axisLine={false}
                        interval="preserveStartEnd"
                        tickFormatter={(d: string) =>
                            localDigits(String(Number(d.slice(8))), locale)
                        }
                    />
                    <YAxis
                        tick={AXIS}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={axisMoney}
                        width={44}
                    />
                    <Tooltip
                        cursor={{ fill: '#f3f4f6' }}
                        content={
                            <TooltipBox
                                labelFormat={(l) =>
                                    date(l, {
                                        weekday: 'short',
                                        day: 'numeric',
                                        month: 'short',
                                    })
                                }
                            />
                        }
                    />
                    <Bar
                        dataKey="income"
                        name={t('reports.income')}
                        fill={INCOME}
                        radius={[4, 4, 0, 0]}
                        maxBarSize={18}
                    />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}

export function MonthlyIncomeExpenseChart({
    data,
}: {
    data: { month: string; income: number; expenses: number }[];
}) {
    const { t, date } = useT();
    const axisMoney = useAxisMoney();

    return (
        <div
            className="h-56 w-full"
            role="img"
            aria-label={t('reports.income_vs_expense')}
        >
            <ResponsiveContainer>
                <BarChart
                    data={data}
                    margin={{ top: 4, right: 4, bottom: 0, left: -12 }}
                    barGap={2}
                >
                    <CartesianGrid vertical={false} stroke="#e5e7eb" />
                    <XAxis
                        dataKey="month"
                        tick={AXIS}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(m: string) =>
                            date(`${m}-01`, { month: 'short' })
                        }
                    />
                    <YAxis
                        tick={AXIS}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={axisMoney}
                        width={44}
                    />
                    <Tooltip
                        cursor={{ fill: '#f3f4f6' }}
                        content={
                            <TooltipBox
                                labelFormat={(m) =>
                                    date(`${m}-01`, {
                                        month: 'long',
                                        year: 'numeric',
                                    })
                                }
                            />
                        }
                    />
                    <Legend iconType="square" wrapperStyle={{ fontSize: 13 }} />
                    <Bar
                        dataKey="income"
                        name={t('reports.income')}
                        fill={INCOME}
                        radius={[4, 4, 0, 0]}
                        maxBarSize={16}
                    />
                    <Bar
                        dataKey="expenses"
                        name={t('reports.expenses')}
                        fill={EXPENSE}
                        radius={[4, 4, 0, 0]}
                        maxBarSize={16}
                    />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}

export function ProfitChart({
    data,
}: {
    data: { month: string; profit: number }[];
}) {
    const { t, date } = useT();
    const axisMoney = useAxisMoney();

    return (
        <div
            className="h-44 w-full"
            role="img"
            aria-label={t('reports.profit_trend')}
        >
            <ResponsiveContainer>
                <BarChart
                    data={data}
                    margin={{ top: 4, right: 4, bottom: 0, left: -12 }}
                >
                    <CartesianGrid vertical={false} stroke="#e5e7eb" />
                    <XAxis
                        dataKey="month"
                        tick={AXIS}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(m: string) =>
                            date(`${m}-01`, { month: 'short' })
                        }
                    />
                    <YAxis
                        tick={AXIS}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={axisMoney}
                        width={44}
                    />
                    <Tooltip
                        cursor={{ fill: '#f3f4f6' }}
                        content={
                            <TooltipBox
                                labelFormat={(m) =>
                                    date(`${m}-01`, {
                                        month: 'long',
                                        year: 'numeric',
                                    })
                                }
                            />
                        }
                    />
                    <Bar
                        dataKey="profit"
                        name={t('reports.profit')}
                        fill={INCOME}
                        radius={[4, 4, 0, 0]}
                        maxBarSize={22}
                    />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
