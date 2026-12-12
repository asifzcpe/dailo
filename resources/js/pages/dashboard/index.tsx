import { Link, usePage } from '@inertiajs/react';
import {
    ArrowDownCircle,
    ArrowUpCircle,
    ClipboardCheck,
    HandCoins,
    Lock,
    TrendingDown,
    TrendingUp,
    Users,
    Wallet,
} from 'lucide-react';
import { EmptyState } from '@/components/empty-state';
import { FeedList } from '@/components/feed-list';
import { Money } from '@/components/money';
import { PageHeader } from '@/components/page-header';
import { StaffAvatar } from '@/components/staff-avatar';
import { SummaryCard } from '@/components/summary-card';
import { useT } from '@/lib/i18n';
import { show as closing } from '@/routes/closing';
import { create as createExpense } from '@/routes/expenses';
import { create as createIncome } from '@/routes/incomes';
import { index as staffIndex } from '@/routes/staff';
import { index as transactions } from '@/routes/transactions';
import type { DaySummary, Debts, FeedRow, StaffLite } from '@/types';

type Props = {
    today: string;
    summary: DaySummary;
    debts: Debts;
    staff: (StaffLite & { income: number })[];
    recent: FeedRow[];
    isClosed: boolean;
};

export default function Dashboard({
    today,
    summary,
    debts,
    staff,
    recent,
    isClosed,
}: Props) {
    const { business } = usePage().props;
    const { t, date, money } = useT();
    const id = business!.id;
    const cashTotal = Object.values(summary.cash).reduce((a, b) => a + b, 0);

    const actions = [
        {
            href: createIncome.url(id),
            label: t('dashboard.add_income'),
            icon: ArrowDownCircle,
            cls: 'bg-income',
        },
        {
            href: createExpense.url(id),
            label: t('dashboard.add_expense'),
            icon: ArrowUpCircle,
            cls: 'bg-expense',
        },
        {
            href: staffIndex.url(id),
            label: t('dashboard.pay_staff'),
            icon: HandCoins,
            cls: 'bg-owed',
        },
        {
            href: closing.url({ business: id }),
            label: t('dashboard.today_summary'),
            icon: ClipboardCheck,
            cls: 'bg-neutral-800',
        },
    ];

    return (
        <div className="space-y-5">
            <PageHeader title={t('dashboard.title')} />
            <p className="-mt-3 text-muted-foreground">
                {date(today, {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                })}
            </p>

            {isClosed && (
                <p className="flex items-center gap-2 rounded-xl bg-muted p-3 font-medium">
                    <Lock className="size-4" /> {t('dashboard.day_closed')}
                </p>
            )}

            <div className="grid grid-cols-2 gap-2">
                <SummaryCard
                    label={t('dashboard.today_income')}
                    value={summary.income}
                    tone="income"
                    icon={TrendingUp}
                />
                <SummaryCard
                    label={t('dashboard.today_expense')}
                    value={summary.expenses}
                    tone="expense"
                    icon={TrendingDown}
                />
                <SummaryCard
                    label={t('dashboard.staff_earned')}
                    value={summary.staff_earned}
                    icon={Users}
                />
                <SummaryCard
                    label={t('dashboard.staff_owed')}
                    value={debts.outstanding}
                    tone="owed"
                    icon={HandCoins}
                    hint={
                        debts.advances
                            ? `${t('dashboard.advances')} ${money(debts.advances)}`
                            : undefined
                    }
                />
                <SummaryCard
                    className="col-span-2"
                    big
                    label={t('dashboard.remaining')}
                    value={summary.remaining}
                    tone={summary.remaining < 0 ? 'expense' : 'income'}
                    hint={t('dashboard.remaining_help')}
                />
            </div>

            <div className="grid grid-cols-2 gap-2">
                {actions.map((a) => (
                    <Link
                        key={a.label}
                        href={a.href}
                        className={`flex h-16 items-center justify-center gap-2 rounded-2xl px-2 text-center text-base font-bold text-white ${a.cls}`}
                    >
                        <a.icon className="size-6 shrink-0" aria-hidden />
                        {a.label}
                    </Link>
                ))}
            </div>

            <section className="rounded-2xl border p-3">
                <div className="flex items-center gap-2">
                    <Wallet
                        className="size-5 text-muted-foreground"
                        aria-hidden
                    />
                    <h2 className="flex-1 font-bold">
                        {t('dashboard.cash_in_hand')}
                    </h2>
                    <Money value={cashTotal} className="text-xl" />
                </div>
                <p className="text-sm text-muted-foreground">
                    {t('dashboard.cash_help')}
                </p>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    {Object.entries(summary.cash)
                        .filter(([, v]) => v !== 0)
                        .map(([m, v]) => (
                            <span key={m}>
                                {t(`enum.method.${m}`)}:{' '}
                                <Money
                                    value={v}
                                    tone={v < 0 ? 'expense' : 'neutral'}
                                />
                            </span>
                        ))}
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                    {t('dashboard.profit_note')}
                </p>
            </section>

            <section className="space-y-2">
                <h2 className="text-lg font-bold">
                    {t('dashboard.staff_income')}
                </h2>
                {summary.income === 0 ? (
                    <EmptyState
                        icon={TrendingUp}
                        title={t('dashboard.no_income_today')}
                    >
                        <Link
                            href={createIncome(id)}
                            className="mt-2 rounded-xl bg-income px-5 py-3 font-semibold text-white"
                        >
                            {t('dashboard.add_income')}
                        </Link>
                    </EmptyState>
                ) : (
                    <ul className="divide-y rounded-2xl border">
                        {staff
                            .filter((s) => s.income > 0)
                            .map((s) => (
                                <li
                                    key={s.id}
                                    className="flex items-center gap-3 px-3 py-2"
                                >
                                    <StaffAvatar
                                        name={s.name}
                                        photoUrl={s.photo_url}
                                        isOwner={s.is_owner}
                                        className="size-10 text-base"
                                    />
                                    <span className="flex-1 font-semibold">
                                        {s.name}
                                    </span>
                                    <Money
                                        value={s.income}
                                        tone="income"
                                        className="text-lg"
                                    />
                                </li>
                            ))}
                    </ul>
                )}
            </section>

            {recent.length > 0 && (
                <section className="space-y-2">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-bold">
                            {t('dashboard.recent')}
                        </h2>
                        <Link
                            href={transactions(id)}
                            className="font-semibold text-income"
                        >
                            {t('common.view_all')}
                        </Link>
                    </div>
                    <FeedList rows={recent} businessId={id} />
                </section>
            )}
        </div>
    );
}
