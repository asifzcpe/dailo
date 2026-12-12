import { Link, router, useForm, usePage } from '@inertiajs/react';
import { Settings2 } from 'lucide-react';
import { useEffect } from 'react';
import { AmountInput } from '@/components/amount-input';
import { CategoryIcon } from '@/components/category-icon';
import { DateFilter } from '@/components/date-filter';
import InputError from '@/components/input-error';
import { MethodPicker } from '@/components/method-picker';
import { PageHeader } from '@/components/page-header';
import { ReasonField } from '@/components/reason-dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useT } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { dashboard } from '@/routes';
import { index as categoriesIndex } from '@/routes/categories';
import { create, store, update } from '@/routes/expenses';
import { index as transactions } from '@/routes/transactions';
import type { Method } from '@/types';

type Props = {
    date: string;
    isClosed: boolean;
    idempotencyKey: string;
    categories: { id: number; label: string; icon: string }[];
    expense: {
        id: number;
        expense_category_id: number;
        amount: number;
        date: string;
        payment_method: Method;
        note: string | null;
    } | null;
};

export default function CreateExpense({
    date,
    isClosed,
    idempotencyKey,
    categories,
    expense,
}: Props) {
    const { business } = usePage().props;
    const { t } = useT();
    const id = business!.id;
    const correcting = expense !== null;

    const form = useForm({
        amount: expense ? String(Math.trunc(expense.amount / 100)) : '',
        expense_category_id: (expense?.expense_category_id ?? null) as
            | number
            | null,
        payment_method: (expense?.payment_method ?? 'cash') as Method,
        note: expense?.note ?? '',
        date,
        reason: '',
        idempotency_key: idempotencyKey,
    });

    useEffect(
        () => form.setData('idempotency_key', idempotencyKey),
        [idempotencyKey],
    ); // eslint-disable-line react-hooks/exhaustive-deps

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (correcting) {
            form.post(update.url({ business: id, expense: expense.id }));
        } else {
            form.post(store.url(id), {
                preserveScroll: true,
                onSuccess: () =>
                    form.reset(
                        'amount',
                        'note',
                        'expense_category_id',
                        'reason',
                    ),
            });
        }
    };

    return (
        <form onSubmit={submit} className="space-y-5">
            <PageHeader
                title={
                    correcting
                        ? t('expense.correction_title')
                        : t('expense.title')
                }
                back={correcting ? transactions.url(id) : dashboard.url(id)}
            />

            {!correcting && (
                <DateFilter
                    value={form.data.date}
                    onChange={(d) =>
                        router.get(create.url(id, { query: { date: d } }))
                    }
                />
            )}

            <section className="space-y-2">
                <h2 className="text-base font-semibold">
                    {t('common.amount')}
                </h2>
                <AmountInput
                    value={form.data.amount}
                    onChange={(v) => form.setData('amount', v)}
                    tone="expense"
                    keypad={false}
                    autoFocus={!correcting}
                />
                <InputError message={form.errors.amount} />
            </section>

            <section className="space-y-2">
                <div className="flex items-center justify-between">
                    <h2 className="text-base font-semibold">
                        {t('expense.what_for')}
                    </h2>
                    <Link
                        href={categoriesIndex(id)}
                        className="flex items-center gap-1 text-sm text-muted-foreground"
                    >
                        <Settings2 className="size-4" />{' '}
                        {t('expense.manage_categories')}
                    </Link>
                </div>
                <div role="radiogroup" className="grid grid-cols-3 gap-2">
                    {categories.map((c) => (
                        <button
                            key={c.id}
                            type="button"
                            role="radio"
                            aria-checked={
                                form.data.expense_category_id === c.id
                            }
                            onClick={() =>
                                form.setData('expense_category_id', c.id)
                            }
                            className={cn(
                                'flex flex-col items-center gap-1 rounded-2xl border-2 px-1 py-3 text-sm font-semibold',
                                form.data.expense_category_id === c.id
                                    ? 'border-expense bg-expense-soft'
                                    : 'border-border',
                            )}
                        >
                            <CategoryIcon
                                name={c.icon}
                                className="size-7 text-expense"
                            />
                            {c.label}
                        </button>
                    ))}
                </div>
                <InputError message={form.errors.expense_category_id} />
            </section>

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
                <label htmlFor="note" className="font-semibold">
                    {t('common.note')}{' '}
                    <span className="font-normal text-muted-foreground">
                        {t('common.optional')}
                    </span>
                </label>
                <Input
                    id="note"
                    value={form.data.note}
                    onChange={(e) => form.setData('note', e.target.value)}
                    placeholder={t('expense.note_placeholder')}
                    className="h-12 text-base"
                />
            </div>

            {isClosed && (
                <ReasonField
                    value={form.data.reason}
                    onChange={(v) => form.setData('reason', v)}
                    error={form.errors.reason}
                />
            )}
            <InputError message={form.errors.date} />

            <Button
                type="submit"
                className="sticky bottom-20 h-14 w-full bg-expense text-lg hover:bg-expense/90 md:bottom-4"
                disabled={
                    form.processing ||
                    !form.data.amount ||
                    !form.data.expense_category_id
                }
            >
                {form.processing
                    ? t('common.saving')
                    : `✓ ${t('expense.save')}`}
            </Button>
        </form>
    );
}
