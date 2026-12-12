import { router, useForm, usePage } from '@inertiajs/react';
import { Check, Lock, PencilLine } from 'lucide-react';
import { useState } from 'react';
import { DateFilter } from '@/components/date-filter';
import InputError from '@/components/input-error';
import { Money } from '@/components/money';
import { PageHeader } from '@/components/page-header';
import { StaffAvatar } from '@/components/staff-avatar';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { toLatinDigits, useT } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { dashboard } from '@/routes';
import { show, store } from '@/routes/closing';
import type { DaySummary, Debts, StaffDayRow, StaffLite } from '@/types';

type StaffRow = StaffLite &
    StaffDayRow & { is_daily: boolean; daily_wage: number; worked: boolean };

type Closing = {
    closed_at: string;
    corrected_at: string | null;
    counted_cash: number | null;
    expected_cash: number;
    closer: { name: string } | null;
};

export default function ClosingShow({
    date,
    summary,
    debts,
    closing,
    staff,
}: {
    date: string;
    today: string;
    summary: DaySummary;
    debts: Debts;
    closing: Closing | null;
    staff: StaffRow[];
}) {
    const { business } = usePage().props;
    const { t, money, locale } = useT();
    const id = business!.id;
    const [confirming, setConfirming] = useState(false);
    const daily = staff.filter((s) => s.is_daily);

    const form = useForm({
        attendance: Object.fromEntries(
            daily.map((s) => [s.id, s.worked]),
        ) as Record<number, boolean>,
        counted_cash: '',
        note: '',
    });

    const counted =
        form.data.counted_cash === ''
            ? null
            : Number(form.data.counted_cash) * 100;
    const expected = closing ? closing.expected_cash : summary.cash.cash;
    const diff =
        (closing?.counted_cash ?? counted) === null
            ? null
            : (closing?.counted_cash ?? counted)! - expected;

    const line = (
        label: string,
        value: number,
        tone: 'income' | 'expense' | 'owed' | 'neutral' = 'neutral',
        strong = false,
    ) => (
        <div
            className={cn(
                'flex items-center justify-between py-2',
                strong && 'text-lg',
            )}
        >
            <span className={cn(strong && 'font-bold')}>{label}</span>
            <Money
                value={value}
                tone={tone}
                className={strong ? 'text-2xl' : 'text-lg'}
            />
        </div>
    );

    return (
        <div className="space-y-5">
            <PageHeader title={t('closing.title')} back={dashboard.url(id)} />
            <DateFilter
                value={date}
                onChange={(d) =>
                    router.get(show.url({ business: id, date: d }))
                }
            />

            {closing && (
                <div className="rounded-2xl bg-muted p-3">
                    <p className="flex items-center gap-2 font-semibold">
                        <Lock className="size-4" />
                        {t('closing.closed_by', {
                            name: closing.closer?.name ?? '',
                            time: new Intl.DateTimeFormat(
                                locale === 'bn' ? 'bn-BD' : 'en-GB',
                                { hour: 'numeric', minute: '2-digit' },
                            ).format(new Date(closing.closed_at)),
                        })}
                    </p>
                    {closing.corrected_at && (
                        <p className="mt-1 flex items-center gap-2 text-sm text-owed">
                            <PencilLine className="size-4" />{' '}
                            {t('closing.corrected_after')}
                        </p>
                    )}
                </div>
            )}

            <section className="divide-y rounded-2xl border px-4">
                {line(
                    `↑ ${t('closing.total_income')}`,
                    summary.income,
                    'income',
                )}
                <div className="py-2 text-sm">
                    <p className="mb-1 text-muted-foreground">
                        {t('closing.collections')}
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1">
                        {Object.entries(summary.income_by_method)
                            .filter(([, v]) => v > 0)
                            .map(([m, v]) => (
                                <span key={m}>
                                    {t(`enum.method.${m}`)}:{' '}
                                    <strong className="tabular">
                                        {money(v)}
                                    </strong>
                                </span>
                            ))}
                    </div>
                </div>
                {line(t('closing.staff_earned'), summary.staff_earned)}
                {line(
                    `↓ ${t('closing.expenses')}`,
                    summary.expenses,
                    'expense',
                )}
                {line(t('closing.staff_paid'), summary.staff_paid)}
                {line(
                    `! ${t('closing.staff_owed')}`,
                    debts.outstanding,
                    'owed',
                )}
                {line(
                    t('closing.remaining'),
                    summary.remaining,
                    summary.remaining < 0 ? 'expense' : 'income',
                    true,
                )}
            </section>

            <section className="space-y-2">
                <h2 className="text-lg font-bold">{t('closing.by_staff')}</h2>
                <ul className="divide-y rounded-2xl border">
                    {staff
                        .filter((s) => s.income > 0 || s.wage > 0)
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
                                <span className="flex-1">
                                    <span className="block font-semibold">
                                        {s.name}
                                    </span>
                                    {s.commission + s.wage > 0 && (
                                        <span className="text-sm text-muted-foreground">
                                            {money(s.commission + s.wage)}
                                        </span>
                                    )}
                                </span>
                                <Money value={s.income} tone="income" />
                            </li>
                        ))}
                </ul>
            </section>

            {!closing && daily.length > 0 && (
                <section className="space-y-2">
                    <h2 className="text-lg font-bold">
                        {t('closing.who_worked')}
                    </h2>
                    {daily.map((s) => {
                        const worked = form.data.attendance[s.id];

                        return (
                            <button
                                key={s.id}
                                type="button"
                                aria-pressed={worked}
                                onClick={() =>
                                    form.setData('attendance', {
                                        ...form.data.attendance,
                                        [s.id]: !worked,
                                    })
                                }
                                className={cn(
                                    'flex h-14 w-full items-center gap-3 rounded-2xl border-2 px-3',
                                    worked
                                        ? 'border-income bg-income-soft'
                                        : 'border-border',
                                )}
                            >
                                <StaffAvatar
                                    name={s.name}
                                    photoUrl={s.photo_url}
                                    className="size-9 text-sm"
                                />
                                <span className="flex-1 text-left font-semibold">
                                    {s.name}
                                </span>
                                <span className="text-sm">
                                    {money(s.daily_wage)}
                                </span>
                                <span
                                    className={cn(
                                        'grid size-7 place-items-center rounded-full border-2',
                                        worked
                                            ? 'border-income bg-income text-white'
                                            : 'border-muted-foreground/40',
                                    )}
                                >
                                    {worked && <Check className="size-4" />}
                                </span>
                            </button>
                        );
                    })}
                </section>
            )}

            <section className="space-y-2 rounded-2xl bg-muted p-4">
                <p className="font-semibold">
                    {t('closing.expected', { amount: money(expected) })}
                </p>
                {!closing && (
                    <>
                        <label
                            htmlFor="counted_cash"
                            className="block text-sm text-muted-foreground"
                        >
                            {t('closing.count_cash')} —{' '}
                            {t('closing.count_help')}
                        </label>
                        <Input
                            id="counted_cash"
                            inputMode="numeric"
                            value={form.data.counted_cash}
                            onChange={(e) =>
                                form.setData(
                                    'counted_cash',
                                    toLatinDigits(e.target.value).replace(
                                        /\D/g,
                                        '',
                                    ),
                                )
                            }
                            className="h-12 bg-background text-lg"
                            placeholder="৳"
                        />
                        <InputError message={form.errors.counted_cash} />
                    </>
                )}
                {diff !== null && (
                    <p
                        className={cn(
                            'font-bold',
                            diff === 0
                                ? 'text-income'
                                : diff < 0
                                  ? 'text-expense'
                                  : 'text-owed',
                        )}
                    >
                        {diff === 0
                            ? `✓ ${t('closing.matches')}`
                            : diff < 0
                              ? t('closing.short', { amount: money(-diff) })
                              : t('closing.over', { amount: money(diff) })}
                    </p>
                )}
            </section>

            {!closing && (
                <>
                    <InputError
                        message={(form.errors as Record<string, string>).date}
                    />
                    <Button
                        className="h-14 w-full text-lg"
                        onClick={() => setConfirming(true)}
                        disabled={form.processing}
                    >
                        <Lock className="size-5" /> {t('closing.close_button')}
                    </Button>
                </>
            )}

            <Dialog open={confirming} onOpenChange={setConfirming}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{t('closing.close_button')}</DialogTitle>
                        <DialogDescription className="text-base">
                            {t('closing.confirm_close')}
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="gap-2">
                        <Button
                            variant="outline"
                            className="h-12"
                            onClick={() => setConfirming(false)}
                        >
                            {t('common.cancel')}
                        </Button>
                        <Button
                            className="h-12"
                            disabled={form.processing}
                            onClick={() =>
                                form.post(store.url({ business: id, date }), {
                                    preserveScroll: true,
                                    onFinish: () => setConfirming(false),
                                })
                            }
                        >
                            ✓ {t('common.confirm')}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
