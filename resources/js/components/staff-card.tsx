import { Link, router, usePage } from '@inertiajs/react';
import { Check, Pencil } from 'lucide-react';
import { Money } from '@/components/money';
import { StaffAvatar } from '@/components/staff-avatar';
import { formatPercent, todayString, useT } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { create as pay } from '@/routes/payments';
import { attendance, edit, show } from '@/routes/staff';
import type { CompensationType } from '@/types';

export type StaffCardData = {
    id: number;
    name: string;
    photo_url: string | null;
    is_owner: boolean;
    is_active: boolean;
    compensation_type: CompensationType;
    commission_bps: number;
    monthly_salary: number;
    daily_wage: number;
    today_income: number;
    today_earned: number;
    worked_today: boolean | null;
    balance: number;
};

export function useTermsLabel() {
    const { t, money, locale } = useT();

    return (
        s: Pick<
            StaffCardData,
            | 'compensation_type'
            | 'commission_bps'
            | 'monthly_salary'
            | 'daily_wage'
        >,
    ) => {
        switch (s.compensation_type) {
            case 'percentage':
                return `${t('enum.compensation.percentage')} ${formatPercent(s.commission_bps, locale)}`;
            case 'monthly':
                return `${t('enum.compensation.monthly')} ${money(s.monthly_salary)}`;
            case 'daily':
                return `${t('enum.compensation.daily')} ${money(s.daily_wage)}`;
            case 'hybrid':
                return `${money(s.monthly_salary)} + ${formatPercent(s.commission_bps, locale)}`;
            default:
                return t('staff.owner_badge');
        }
    };
}

export function BalanceLabel({
    balance,
    className,
}: {
    balance: number;
    className?: string;
}) {
    const { t } = useT();

    if (balance > 0) {
        return (
            <span className={className}>
                <span className="block text-xs text-foreground/70">
                    {t('staff.owed')}
                </span>
                <Money value={balance} tone="owed" className="text-lg" />
            </span>
        );
    }
    if (balance < 0) {
        return (
            <span className={className}>
                <span className="block text-xs text-foreground/70">
                    {t('staff.advance')}
                </span>
                <Money value={-balance} className="text-lg" />
            </span>
        );
    }

    return (
        <span className={className}>
            <span className="block text-xs text-foreground/70">
                {t('staff.owed')}
            </span>
            <span className="flex items-center justify-center gap-1 text-lg font-semibold text-income">
                <Check className="size-4" /> {t('staff.settled')}
            </span>
        </span>
    );
}

export function StaffCard({
    staff,
    isClosed,
}: {
    staff: StaffCardData;
    isClosed: boolean;
}) {
    const { business } = usePage().props;
    const { t } = useT();
    const terms = useTermsLabel();
    const id = business!.id;

    return (
        <article className="rounded-2xl border p-3">
            <div className="flex items-center gap-2">
                <Link
                    href={show({ business: id, staff: staff.id })}
                    className="flex min-w-0 flex-1 items-center gap-3"
                >
                    <StaffAvatar
                        name={staff.name}
                        photoUrl={staff.photo_url}
                        isOwner={staff.is_owner}
                        className="size-14"
                    />
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-lg font-bold">
                            {staff.name}
                        </p>
                        <p className="truncate text-sm text-muted-foreground">
                            {terms(staff)}
                        </p>
                    </div>
                </Link>
                <Link
                    href={edit({ business: id, staff: staff.id })}
                    className="flex h-11 shrink-0 items-center gap-1.5 rounded-xl border px-3 font-semibold hover:bg-muted"
                >
                    <Pencil className="size-4" aria-hidden />
                    {t('staff.edit')}
                </Link>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-1 text-center">
                <span>
                    <span className="block text-xs text-foreground/70">
                        {t('staff.today_income')}
                    </span>
                    <Money
                        value={staff.today_income}
                        tone="income"
                        className="text-lg"
                    />
                </span>
                <span>
                    <span className="block text-xs text-foreground/70">
                        {t('staff.today_earned')}
                    </span>
                    <Money value={staff.today_earned} className="text-lg" />
                </span>
                {staff.is_owner ? (
                    <span />
                ) : (
                    <BalanceLabel balance={staff.balance} />
                )}
            </div>
            {!staff.is_owner && staff.is_active && (
                <div className="mt-3 flex gap-2">
                    {staff.worked_today !== null && (
                        <button
                            type="button"
                            disabled={isClosed}
                            onClick={() =>
                                router.post(
                                    attendance.url({
                                        business: id,
                                        staff: staff.id,
                                    }),
                                    {
                                        date: todayString(),
                                        worked: !staff.worked_today,
                                    },
                                    { preserveScroll: true },
                                )
                            }
                            className={cn(
                                'flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border-2 font-semibold',
                                staff.worked_today
                                    ? 'border-income bg-income-soft text-income'
                                    : 'border-border',
                            )}
                            aria-pressed={staff.worked_today}
                        >
                            <Check
                                className={cn(
                                    'size-5',
                                    !staff.worked_today && 'opacity-30',
                                )}
                            />{' '}
                            {t('staff.worked_today')}
                        </button>
                    )}
                    <Link
                        href={pay({ business: id, staff: staff.id })}
                        className="flex h-12 flex-1 items-center justify-center rounded-xl bg-owed font-bold text-white"
                    >
                        {t('staff.pay')}
                    </Link>
                </div>
            )}
        </article>
    );
}
