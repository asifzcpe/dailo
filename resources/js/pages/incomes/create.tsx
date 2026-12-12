import { Link, router, useForm, usePage } from '@inertiajs/react';
import { Lock } from 'lucide-react';
import { useEffect } from 'react';
import { AmountInput } from '@/components/amount-input';
import { DateFilter } from '@/components/date-filter';
import InputError from '@/components/input-error';
import { MethodPicker } from '@/components/method-picker';
import { Money } from '@/components/money';
import { PageHeader } from '@/components/page-header';
import { ReasonField } from '@/components/reason-dialog';
import { StaffPicker } from '@/components/staff-picker';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { formatPercent, useT } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { dashboard, me } from '@/routes';
import { create, edit, store, update } from '@/routes/incomes';
import { index as transactions } from '@/routes/transactions';
import type { CompensationType, Method, StaffLite } from '@/types';

type Staff = StaffLite & {
    compensation_type: CompensationType;
    commission_bps: number;
    recorded_total: number;
    daily_total_id: number | null;
    entries: number;
};

type Income = {
    id: number;
    staff_id: number;
    date: string;
    entry_type: 'daily_total' | 'individual';
    amount: number;
    payment_method: Method;
    description: string | null;
    commission_bps: number;
};

type Props = {
    date: string;
    isOwner: boolean;
    isClosed: boolean;
    idempotencyKey: string;
    staff: Staff[];
    income: Income | null;
    preselect: number | null;
};

export default function CreateIncome({
    date,
    isOwner,
    isClosed,
    idempotencyKey,
    staff,
    income,
    preselect,
}: Props) {
    const { business } = usePage().props;
    const { t, money, locale } = useT();
    const id = business!.id;
    const correcting = income !== null;

    const form = useForm({
        staff_id: (income?.staff_id ??
            preselect ??
            (staff.length === 1 ? staff[0].id : null)) as number | null,
        amount: income ? String(Math.trunc(income.amount / 100)) : '',
        entry_type: income?.entry_type ?? 'daily_total',
        payment_method: (income?.payment_method ?? 'cash') as Method,
        description: income?.description ?? '',
        date,
        reason: '',
        idempotency_key: idempotencyKey,
    });

    // A fresh key arrives with every page load after a save.
    useEffect(
        () => form.setData('idempotency_key', idempotencyKey),
        [idempotencyKey],
    ); // eslint-disable-line react-hooks/exhaustive-deps

    const person = staff.find((s) => s.id === form.data.staff_id) ?? null;
    // Correcting the same person keeps the rate from that day; the server enforces this too.
    const bps =
        correcting && person?.id === income.staff_id
            ? income.commission_bps
            : (person?.commission_bps ?? 0);
    const amount = form.data.amount === '' ? 0 : Number(form.data.amount) * 100;
    const commission = Math.floor((amount * bps + 5000) / 10000);

    // One recording mode per person per day: steer away from double counting before the server refuses.
    const others = person && !correcting ? person : null;
    const blockedByDailyTotal = !!others?.daily_total_id;
    const blockedDailyTotal =
        !!others &&
        others.entries > 0 &&
        form.data.entry_type === 'daily_total';

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const options = {
            preserveScroll: true,
            onSuccess: () =>
                !correcting && form.reset('amount', 'description', 'reason'),
        };
        if (correcting) {
            form.post(update.url({ business: id, income: income.id }), options);
        } else {
            form.post(store.url(id), options);
        }
    };

    const back = correcting
        ? isOwner
            ? transactions.url(id)
            : me.url(id)
        : isOwner
          ? dashboard.url(id)
          : me.url(id);

    return (
        <form onSubmit={submit} className="space-y-5">
            <PageHeader
                title={
                    correcting
                        ? t('income.correction_title')
                        : t('income.title')
                }
                back={back}
            />

            {isOwner && !correcting && (
                <DateFilter
                    value={form.data.date}
                    onChange={(d) =>
                        router.get(create.url(id, { query: { date: d } }))
                    }
                />
            )}
            {!isOwner && isClosed && (
                <p className="flex items-center gap-2 rounded-xl bg-owed-soft p-3 font-medium">
                    <Lock className="size-4" /> {t('closing.day_closed_staff')}
                </p>
            )}

            <div
                className="grid grid-cols-2 gap-2 rounded-2xl bg-muted p-1"
                role="radiogroup"
            >
                {(['daily_total', 'individual'] as const).map((type) => (
                    <button
                        key={type}
                        type="button"
                        role="radio"
                        aria-checked={form.data.entry_type === type}
                        onClick={() => form.setData('entry_type', type)}
                        disabled={correcting}
                        className={cn(
                            'h-12 rounded-xl text-base font-semibold',
                            form.data.entry_type === type
                                ? 'bg-background shadow-sm'
                                : 'text-muted-foreground',
                        )}
                    >
                        {t(`income.${type}`)}
                    </button>
                ))}
            </div>
            <p className="-mt-3 text-sm text-muted-foreground">
                {t(`income.${form.data.entry_type}_help`)}
            </p>

            {staff.length > 1 && (
                <section className="space-y-2">
                    <h2 className="text-base font-semibold">
                        {t('income.who')}
                    </h2>
                    <StaffPicker
                        staff={staff}
                        value={form.data.staff_id}
                        onChange={(sid) => form.setData('staff_id', sid)}
                        caption={(s) =>
                            s.recorded_total > 0
                                ? money(s.recorded_total)
                                : s.commission_bps
                                  ? formatPercent(s.commission_bps, locale)
                                  : t(
                                        `enum.compensation.${s.compensation_type}`,
                                    )
                        }
                    />
                    <InputError message={form.errors.staff_id} />
                </section>
            )}

            {others && others.recorded_total > 0 && (
                <div className="rounded-2xl border border-owed bg-owed-soft p-3">
                    <p className="font-semibold">
                        {t('income.already_recorded', {
                            amount: money(others.recorded_total),
                        })}
                    </p>
                    {(blockedByDailyTotal || blockedDailyTotal) && (
                        <p className="mt-1 text-sm">
                            {blockedByDailyTotal
                                ? t('income.daily_total_exists')
                                : t('income.individual_exists')}
                        </p>
                    )}
                    <div className="mt-2 flex flex-wrap gap-2">
                        {blockedByDailyTotal && (
                            <Link
                                href={edit.url({
                                    business: id,
                                    income: others.daily_total_id!,
                                })}
                                className="rounded-xl bg-foreground px-4 py-2 font-semibold text-background"
                            >
                                {t('income.correct_existing')}
                            </Link>
                        )}
                        {blockedDailyTotal && (
                            <button
                                type="button"
                                onClick={() =>
                                    form.setData('entry_type', 'individual')
                                }
                                className="rounded-xl bg-foreground px-4 py-2 font-semibold text-background"
                            >
                                {t('income.switch_to_individual')}
                            </button>
                        )}
                    </div>
                </div>
            )}

            <section className="space-y-2">
                <h2 className="text-base font-semibold">
                    {t('income.amount')}
                </h2>
                <AmountInput
                    value={form.data.amount}
                    onChange={(v) => form.setData('amount', v)}
                    tone="income"
                />
                <InputError message={form.errors.amount} />
            </section>

            {person && amount > 0 && (
                <div
                    className="space-y-1 rounded-2xl bg-income-soft p-3 text-base"
                    aria-live="polite"
                >
                    {bps > 0 ? (
                        <>
                            <div className="flex justify-between">
                                <span>
                                    {t('income.commission', {
                                        name: person.name,
                                        rate: formatPercent(bps, locale),
                                    })}
                                </span>
                                <Money value={commission} />
                            </div>
                            <div className="flex justify-between">
                                <span>{t('income.business_share')}</span>
                                <Money
                                    value={amount - commission}
                                    tone="income"
                                />
                            </div>
                            {correcting && (
                                <p className="text-xs text-muted-foreground">
                                    {t('income.rate_kept')}
                                </p>
                            )}
                        </>
                    ) : (
                        <div className="flex justify-between">
                            <span>
                                {person.is_owner
                                    ? t('income.owner_no_commission')
                                    : t('income.salary_no_commission')}
                            </span>
                            <Money value={amount} tone="income" />
                        </div>
                    )}
                </div>
            )}

            <section className="space-y-2">
                <h2 className="text-base font-semibold">
                    {t('common.method')}
                </h2>
                <MethodPicker
                    value={form.data.payment_method}
                    onChange={(m) => form.setData('payment_method', m)}
                />
            </section>

            <div className="grid gap-1.5">
                <label htmlFor="description" className="font-semibold">
                    {t('common.note')}{' '}
                    <span className="font-normal text-muted-foreground">
                        {t('common.optional')}
                    </span>
                </label>
                <Input
                    id="description"
                    value={form.data.description}
                    onChange={(e) =>
                        form.setData('description', e.target.value)
                    }
                    placeholder={t('income.description_placeholder')}
                    className="h-12 text-base"
                />
            </div>

            {isOwner && isClosed && (
                <ReasonField
                    value={form.data.reason}
                    onChange={(v) => form.setData('reason', v)}
                    error={form.errors.reason}
                />
            )}
            <InputError message={form.errors.date} />

            <Button
                type="submit"
                className="sticky bottom-20 h-14 w-full bg-income text-lg hover:bg-income/90 md:bottom-4"
                disabled={
                    form.processing ||
                    !form.data.staff_id ||
                    amount === 0 ||
                    (!isOwner && isClosed) ||
                    blockedByDailyTotal ||
                    blockedDailyTotal
                }
            >
                {form.processing ? t('common.saving') : `✓ ${t('income.save')}`}
            </Button>
        </form>
    );
}
