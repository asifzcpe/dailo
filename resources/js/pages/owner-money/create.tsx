import { useForm, usePage } from '@inertiajs/react';
import { Info } from 'lucide-react';
import { AmountInput } from '@/components/amount-input';
import InputError from '@/components/input-error';
import { MethodPicker } from '@/components/method-picker';
import { Money } from '@/components/money';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useT } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { dashboard } from '@/routes';
import { store } from '@/routes/owner-money';
import type { Method } from '@/types';

export default function OwnerMoney({
    date,
    type,
    idempotencyKey,
    cash,
}: {
    date: string;
    type: 'deposit' | 'withdrawal';
    idempotencyKey: string;
    cash: Record<Method, number>;
}) {
    const { business } = usePage().props;
    const { t } = useT();
    const id = business!.id;
    const form = useForm({
        type,
        amount: '',
        payment_method: 'cash' as Method,
        note: '',
        date,
        idempotency_key: idempotencyKey,
    });

    return (
        <form
            className="space-y-5"
            onSubmit={(e) => {
                e.preventDefault();
                form.post(store.url(id));
            }}
        >
            <PageHeader
                title={t('owner_money.title')}
                back={dashboard.url(id)}
            />
            <div
                className="grid grid-cols-2 gap-2 rounded-2xl bg-muted p-1"
                role="radiogroup"
            >
                {(['withdrawal', 'deposit'] as const).map((k) => (
                    <button
                        key={k}
                        type="button"
                        role="radio"
                        aria-checked={form.data.type === k}
                        onClick={() => form.setData('type', k)}
                        className={cn(
                            'h-12 rounded-xl font-semibold',
                            form.data.type === k
                                ? 'bg-background shadow-sm'
                                : 'text-muted-foreground',
                        )}
                    >
                        {t(`owner_money.${k}`)}
                    </button>
                ))}
            </div>
            <p className="flex gap-2 rounded-xl bg-muted p-3 text-sm">
                <Info className="size-4 shrink-0" /> {t('owner_money.help')}
            </p>
            <AmountInput
                value={form.data.amount}
                onChange={(v) => form.setData('amount', v)}
                tone="neutral"
                keypad={false}
                autoFocus
            />
            <InputError message={form.errors.amount} />
            <MethodPicker
                value={form.data.payment_method}
                onChange={(m) => form.setData('payment_method', m)}
            />
            <p className="text-sm text-muted-foreground">
                {t('dashboard.cash_in_hand')}:{' '}
                <Money value={cash[form.data.payment_method]} />
            </p>
            <Input
                value={form.data.note}
                onChange={(e) => form.setData('note', e.target.value)}
                placeholder={t('common.note')}
                className="h-12 text-base"
                aria-label={t('common.note')}
            />
            <Button
                className="h-14 w-full text-lg"
                disabled={form.processing || !form.data.amount}
            >
                {t('owner_money.save')}
            </Button>
        </form>
    );
}
