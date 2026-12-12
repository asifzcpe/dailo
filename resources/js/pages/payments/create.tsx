import { useForm, usePage } from '@inertiajs/react';
import { Info } from 'lucide-react';
import { useState } from 'react';
import { AmountInput } from '@/components/amount-input';
import InputError from '@/components/input-error';
import { MethodPicker } from '@/components/method-picker';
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
import { useT } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { store } from '@/routes/payments';
import { show } from '@/routes/staff';
import type { Balance, Method } from '@/types';

type Mode = 'all' | 'other' | 'advance';

type Props = {
    staff: { id: number; name: string; photo_url: string | null };
    balance: Balance;
    methods: Method[];
    date: string;
    idempotencyKey: string;
};

export default function PayStaff({
    staff,
    balance,
    date,
    idempotencyKey,
}: Props) {
    const { business } = usePage().props;
    const { t, money } = useT();
    const id = business!.id;
    const owed = Math.max(0, balance.balance);
    const advanceBefore = Math.max(0, -balance.balance);
    const [mode, setMode] = useState<Mode>(owed > 0 ? 'all' : 'advance');
    const [confirming, setConfirming] = useState(false);

    const form = useForm({
        amount: '',
        kind: 'settlement' as 'settlement' | 'advance',
        payment_method: 'cash' as Method,
        date,
        note: '',
        idempotency_key: idempotencyKey,
        expected_balance: null as number | null,
    });

    const amount =
        mode === 'all'
            ? owed
            : form.data.amount === ''
              ? 0
              : Number(form.data.amount) * 100;
    const after = balance.balance - amount;
    const tooMuch = mode === 'other' && amount > owed;

    const pay = () => {
        form.transform((data) => ({
            ...data,
            amount: String(Math.trunc(amount / 100)),
            kind: mode === 'advance' ? 'advance' : 'settlement',
            // "Pay all" must match exactly what was shown; the server refuses if it changed meanwhile.
            expected_balance: mode === 'all' ? owed : null,
        }));
        form.post(store.url({ business: id, staff: staff.id }), {
            onFinish: () => setConfirming(false),
        });
    };

    const modes: Mode[] = owed > 0 ? ['all', 'other', 'advance'] : ['advance'];

    return (
        <div className="space-y-5">
            <PageHeader
                title={t('payment.title', { name: staff.name })}
                back={show.url({ business: id, staff: staff.id })}
            />

            <div className="flex items-center gap-3">
                <StaffAvatar
                    name={staff.name}
                    photoUrl={staff.photo_url}
                    className="size-14"
                />
                <p className="text-xl font-bold">{staff.name}</p>
            </div>

            <section className="rounded-2xl bg-owed-soft p-4 text-base">
                <div className="flex justify-between py-1">
                    <span>{t('payment.earned')}</span>
                    <Money value={balance.earned} />
                </div>
                <div className="flex justify-between py-1">
                    <span>{t('payment.paid_before')}</span>
                    <span className="tabular font-semibold">
                        − {money(balance.paid)}
                    </span>
                </div>
                <div className="mt-1 flex justify-between border-t border-foreground/15 pt-2 text-lg">
                    <strong>
                        {advanceBefore > 0
                            ? t('payment.advance_balance')
                            : t('payment.now_owed')}
                    </strong>
                    <Money
                        value={advanceBefore > 0 ? advanceBefore : owed}
                        tone={advanceBefore > 0 ? 'neutral' : 'owed'}
                        className="text-2xl"
                    />
                </div>
                {owed === 0 && (
                    <p className="mt-1 text-sm">{t('payment.nothing_owed')}</p>
                )}
            </section>

            <div className="flex flex-wrap gap-2" role="radiogroup">
                {modes.map((m) => (
                    <button
                        key={m}
                        type="button"
                        role="radio"
                        aria-checked={mode === m}
                        onClick={() => setMode(m)}
                        className={cn(
                            'h-12 rounded-full border px-4 text-base font-semibold',
                            mode === m
                                ? 'border-foreground bg-foreground text-background'
                                : 'bg-background',
                        )}
                    >
                        {m === 'all'
                            ? t('payment.pay_all', { amount: money(owed) })
                            : t(
                                  m === 'other'
                                      ? 'payment.other_amount'
                                      : 'payment.give_advance',
                              )}
                    </button>
                ))}
            </div>

            {mode !== 'all' && (
                <AmountInput
                    value={form.data.amount}
                    onChange={(v) => form.setData('amount', v)}
                    tone="owed"
                />
            )}
            {mode === 'advance' && (
                <p className="flex gap-2 text-sm text-muted-foreground">
                    <Info className="size-4 shrink-0" />{' '}
                    {t('payment.advance_help')}
                </p>
            )}
            {tooMuch && (
                <p className="text-sm font-semibold text-expense">
                    {t('payment.more_than_owed')}
                </p>
            )}
            <InputError message={form.errors.amount} />

            <section className="space-y-2">
                <h2 className="font-semibold">{t('common.method')}</h2>
                <MethodPicker
                    value={form.data.payment_method}
                    onChange={(m) => form.setData('payment_method', m)}
                    methods={['cash', 'bkash', 'nagad', 'bank']}
                />
            </section>

            <Button
                className="h-14 w-full bg-owed text-lg hover:bg-owed/90"
                disabled={amount <= 0 || tooMuch || form.processing}
                onClick={() => setConfirming(true)}
            >
                {t('payment.confirm_pay', { amount: money(amount) })}
            </Button>

            <Dialog open={confirming} onOpenChange={setConfirming}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle className="text-xl">
                            {t('payment.confirm_pay', {
                                amount: money(amount),
                            })}
                        </DialogTitle>
                        <DialogDescription className="text-base">
                            {after > 0
                                ? t('payment.after_balance', {
                                      name: staff.name,
                                      amount: money(after),
                                  })
                                : after < 0
                                  ? t('payment.after_advance', {
                                        name: staff.name,
                                        amount: money(-after),
                                    })
                                  : t('payment.after_zero', {
                                        name: staff.name,
                                    })}{' '}
                            {t('payment.not_expense')}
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
                            className="h-12 bg-owed text-base hover:bg-owed/90"
                            disabled={form.processing}
                            onClick={pay}
                        >
                            ✓ {t('common.confirm')}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
