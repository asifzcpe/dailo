import { Link, usePage } from '@inertiajs/react';
import { BarChart3, Pencil, PlusCircle } from 'lucide-react';
import { Money } from '@/components/money';
import { PageHeader } from '@/components/page-header';
import {
    BalanceLabel,
    useTermsLabel,
    type StaffCardData,
} from '@/components/staff-card';
import { StaffAvatar } from '@/components/staff-avatar';
import { useT } from '@/lib/i18n';
import { create as createIncome } from '@/routes/incomes';
import { create as pay } from '@/routes/payments';
import { staff as staffReport } from '@/routes/reports';
import { edit, index } from '@/routes/staff';
import type { Balance, Method } from '@/types';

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
    staff: Omit<
        StaffCardData,
        'today_income' | 'today_earned' | 'worked_today' | 'balance'
    > & { has_login: boolean; login_phone: string | null };
    balance: Balance;
    month: Report;
    earnings: {
        id: number;
        type: string;
        period_start: string;
        period_end: string;
        amount: number;
        days_counted: number;
    }[];
    payments: {
        id: number;
        date: string;
        amount: number;
        kind: string;
        payment_method: Method;
        note: string | null;
    }[];
};

export default function StaffShow({
    staff,
    balance,
    month,
    earnings,
    payments,
}: Props) {
    const { business } = usePage().props;
    const { t, date, money, num } = useT();
    const terms = useTermsLabel();
    const id = business!.id;

    const row = (
        label: string,
        value: number,
        tone: 'income' | 'neutral' | 'owed' = 'neutral',
    ) => (
        <div className="flex justify-between py-1.5">
            <span>{label}</span>
            <Money value={value} tone={tone} />
        </div>
    );

    return (
        <div className="space-y-5">
            <PageHeader title={staff.name} back={index.url(id)}>
                <Link
                    href={edit({ business: id, staff: staff.id })}
                    aria-label={t('staff.edit')}
                    className="grid size-11 place-items-center rounded-full hover:bg-muted"
                >
                    <Pencil className="size-5" />
                </Link>
            </PageHeader>

            <div className="flex items-center gap-4">
                <StaffAvatar
                    name={staff.name}
                    photoUrl={staff.photo_url}
                    isOwner={staff.is_owner}
                    className="size-20 text-2xl"
                />
                <div>
                    <p className="text-lg font-semibold">{terms(staff)}</p>
                    {!staff.is_active && (
                        <p className="text-sm text-expense">
                            {t('staff.inactive')}
                        </p>
                    )}
                    {staff.has_login && (
                        <p className="text-sm text-muted-foreground">
                            {t('staff.has_login', {
                                phone: staff.login_phone ?? '',
                            })}
                        </p>
                    )}
                </div>
            </div>

            {!staff.is_owner && (
                <section className="rounded-2xl bg-owed-soft p-4">
                    <div className="divide-y divide-foreground/10">
                        {row(t('staff.earned'), balance.earned)}
                        {row(t('staff.paid'), balance.paid)}
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                        <BalanceLabel
                            balance={balance.balance}
                            className="text-left"
                        />
                        {staff.is_active && (
                            <Link
                                href={pay({ business: id, staff: staff.id })}
                                className="flex h-12 items-center rounded-xl bg-owed px-6 font-bold text-white"
                            >
                                {t('staff.pay')}
                            </Link>
                        )}
                    </div>
                </section>
            )}

            <section className="rounded-2xl border p-4">
                <h2 className="mb-1 font-bold">{t('staff.this_month')}</h2>
                <div className="divide-y">
                    {row(t('reports.generated'), month.income, 'income')}
                    {month.commission > 0 &&
                        row(t('reports.commission'), month.commission)}
                    {month.wages > 0 && row(t('reports.wages'), month.wages)}
                    {month.paid > 0 &&
                        row(t('reports.payments_received'), month.paid)}
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                    {staff.is_active && (
                        <Link
                            href={createIncome(id, {
                                query: { staff: staff.id },
                            })}
                            className="flex h-11 items-center gap-2 rounded-xl border px-3 font-semibold"
                        >
                            <PlusCircle className="size-4" />{' '}
                            {t('dashboard.add_income')}
                        </Link>
                    )}
                    <Link
                        href={staffReport({ business: id, staff: staff.id })}
                        className="flex h-11 items-center gap-2 rounded-xl border px-3 font-semibold"
                    >
                        <BarChart3 className="size-4" /> {t('staff.report')}
                    </Link>
                </div>
            </section>

            {earnings.length > 0 && (
                <section className="space-y-2">
                    <h2 className="font-bold">{t('staff.recent_earnings')}</h2>
                    <ul className="divide-y rounded-2xl border">
                        {earnings.map((e) => (
                            <li
                                key={e.id}
                                className="flex items-center justify-between px-3 py-2.5"
                            >
                                <span>
                                    <span className="block font-semibold">
                                        {t(`enum.earning.${e.type}`)}
                                    </span>
                                    <span className="text-sm text-muted-foreground">
                                        {e.type === 'monthly_salary'
                                            ? date(e.period_start, {
                                                  month: 'long',
                                                  year: 'numeric',
                                              })
                                            : date(e.period_start)}
                                        {e.type === 'monthly_salary' &&
                                            ` · ${t('common.days', { count: num(e.days_counted) })}`}
                                    </span>
                                </span>
                                <Money value={e.amount} />
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {!staff.is_owner && (
                <section className="space-y-2">
                    <h2 className="font-bold">{t('staff.recent_payments')}</h2>
                    {payments.length === 0 ? (
                        <p className="text-muted-foreground">
                            {t('staff.no_payments')}
                        </p>
                    ) : (
                        <ul className="divide-y rounded-2xl border">
                            {payments.map((p) => (
                                <li
                                    key={p.id}
                                    className="flex items-center justify-between px-3 py-2.5"
                                >
                                    <span>
                                        <span className="block font-semibold">
                                            {t(`enum.payment_kind.${p.kind}`)}
                                        </span>
                                        <span className="text-sm text-muted-foreground">
                                            {date(p.date)} ·{' '}
                                            {t(
                                                `enum.method.${p.payment_method}`,
                                            )}
                                        </span>
                                    </span>
                                    <span className="font-semibold text-owed">
                                        {money(p.amount)}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            )}
        </div>
    );
}
