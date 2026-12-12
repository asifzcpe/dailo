import { Link, usePage } from '@inertiajs/react';
import { Lock, PlusCircle } from 'lucide-react';
import { Money } from '@/components/money';
import { PageHeader } from '@/components/page-header';
import { StaffAvatar } from '@/components/staff-avatar';
import { SummaryCard } from '@/components/summary-card';
import { useT } from '@/lib/i18n';
import { create as createIncome, edit as editIncome } from '@/routes/incomes';
import type { CompensationType, Method } from '@/types';

type Report = {
    income: number;
    commission: number;
    salary: number;
    wages: number;
    advances: number;
    paid: number;
    balance: number;
};

type Props = {
    staff: {
        id: number;
        name: string;
        photo_url: string | null;
        compensation_type: CompensationType;
        commission_bps: number;
    };
    today: Report;
    month: Report;
    isClosed: boolean;
    todayIncomes: {
        id: number;
        amount: number;
        commission_amount: number;
        payment_method: Method;
        entry_type: string;
        description: string | null;
    }[];
    payments: {
        id: number;
        date: string;
        amount: number;
        kind: string;
        payment_method: Method;
    }[];
};

export default function Me({
    staff,
    today,
    month,
    isClosed,
    todayIncomes,
    payments,
}: Props) {
    const { business } = usePage().props;
    const { t, date, money } = useT();
    const id = business!.id;
    const balance = month.balance;

    return (
        <div className="space-y-5">
            <PageHeader title={t('me.title')} />
            <div className="flex items-center gap-3">
                <StaffAvatar
                    name={staff.name}
                    photoUrl={staff.photo_url}
                    className="size-14"
                />
                <p className="text-xl font-bold">{staff.name}</p>
            </div>

            <div
                className={`rounded-2xl p-4 ${balance > 0 ? 'bg-owed-soft' : 'bg-muted'}`}
            >
                <p className="font-medium">
                    {balance > 0
                        ? t('me.balance_owed')
                        : balance < 0
                          ? t('me.balance_advance')
                          : t('me.balance_zero')}
                </p>
                <Money
                    value={Math.abs(balance)}
                    tone={balance > 0 ? 'owed' : 'neutral'}
                    className="text-4xl"
                />
            </div>

            {isClosed ? (
                <p className="flex items-center gap-2 rounded-xl bg-muted p-3 font-medium">
                    <Lock className="size-4" /> {t('closing.day_closed_staff')}
                </p>
            ) : (
                <Link
                    href={createIncome(id)}
                    className="flex h-16 items-center justify-center gap-2 rounded-2xl bg-income text-lg font-bold text-white"
                >
                    <PlusCircle className="size-6" /> {t('me.add_my_income')}
                </Link>
            )}

            <section className="space-y-2">
                <h2 className="text-lg font-bold">{t('me.today')}</h2>
                <div className="grid grid-cols-2 gap-2">
                    <SummaryCard
                        label={t('me.my_income')}
                        value={today.income}
                        tone="income"
                    />
                    <SummaryCard
                        label={t('me.my_commission')}
                        value={today.commission + today.wages}
                    />
                </div>
                {todayIncomes.length > 0 && (
                    <ul className="divide-y rounded-2xl border">
                        {todayIncomes.map((i) => (
                            <li
                                key={i.id}
                                className="flex items-center justify-between gap-2 px-3 py-2.5"
                            >
                                <span className="min-w-0">
                                    <span className="block font-semibold">
                                        {i.description ||
                                            t(
                                                `enum.entry_type.${i.entry_type}`,
                                            )}
                                    </span>
                                    <span className="text-sm text-muted-foreground">
                                        {t(`enum.method.${i.payment_method}`)} ·{' '}
                                        {t('me.my_commission')}{' '}
                                        {money(i.commission_amount)}
                                    </span>
                                </span>
                                <span className="flex items-center gap-2">
                                    <Money value={i.amount} tone="income" />
                                    {!isClosed && (
                                        <Link
                                            href={editIncome({
                                                business: id,
                                                income: i.id,
                                            })}
                                            className="rounded-lg border px-2 py-1 text-sm"
                                        >
                                            {t('common.correct')}
                                        </Link>
                                    )}
                                </span>
                            </li>
                        ))}
                    </ul>
                )}
            </section>

            <section className="space-y-2">
                <h2 className="text-lg font-bold">{t('me.this_month')}</h2>
                <div className="grid grid-cols-2 gap-2">
                    <SummaryCard
                        label={t('me.my_income')}
                        value={month.income}
                        tone="income"
                    />
                    <SummaryCard
                        label={t('me.my_commission')}
                        value={month.commission + month.wages + month.salary}
                    />
                </div>
            </section>

            <section className="space-y-2">
                <h2 className="text-lg font-bold">{t('me.payments')}</h2>
                {payments.length === 0 ? (
                    <p className="text-muted-foreground">
                        {t('staff.no_payments')}
                    </p>
                ) : (
                    <ul className="divide-y rounded-2xl border">
                        {payments.map((p) => (
                            <li
                                key={p.id}
                                className="flex justify-between px-3 py-2.5"
                            >
                                <span>
                                    <span className="block font-semibold">
                                        {t(`enum.payment_kind.${p.kind}`)}
                                    </span>
                                    <span className="text-sm text-muted-foreground">
                                        {date(p.date)} ·{' '}
                                        {t(`enum.method.${p.payment_method}`)}
                                    </span>
                                </span>
                                <Money value={p.amount} />
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    );
}
