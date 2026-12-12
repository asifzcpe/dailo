import { Link } from '@inertiajs/react';
import {
    ArrowDownLeft,
    ArrowUpRight,
    HandCoins,
    Pencil,
    Undo2,
    Wallet,
    XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { Money } from '@/components/money';
import { VoidDialog } from '@/components/reason-dialog';
import { useT } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import {
    edit as editExpense,
    voidMethod as voidExpense,
} from '@/routes/expenses';
import { edit as editIncome, voidMethod as voidIncome } from '@/routes/incomes';
import { voidMethod as voidOwner } from '@/routes/owner-money';
import { voidMethod as voidPayment } from '@/routes/payments';
import type { FeedRow } from '@/types';

const look = {
    income: {
        icon: ArrowDownLeft,
        tone: 'income',
        sign: '+',
        bg: 'bg-income-soft text-income',
    },
    expense: {
        icon: ArrowUpRight,
        tone: 'expense',
        sign: '−',
        bg: 'bg-expense-soft text-expense',
    },
    payment: {
        icon: HandCoins,
        tone: 'owed',
        sign: '−',
        bg: 'bg-owed-soft text-owed',
    },
    owner: {
        icon: Wallet,
        tone: 'neutral',
        sign: '',
        bg: 'bg-muted text-foreground',
    },
} as const;

export function FeedList({
    rows,
    businessId,
    closedDates = [],
    actions = false,
    showDate = true,
}: {
    rows: FeedRow[];
    businessId: number;
    closedDates?: string[];
    actions?: boolean;
    showDate?: boolean;
}) {
    const { t, date } = useT();
    const [voiding, setVoiding] = useState<FeedRow | null>(null);

    const voidUrl = (r: FeedRow) =>
        ({
            income: () =>
                voidIncome.url({ business: businessId, income: r.id }),
            expense: () =>
                voidExpense.url({ business: businessId, expense: r.id }),
            payment: () =>
                voidPayment.url({ business: businessId, staffPayment: r.id }),
            owner: () =>
                voidOwner.url({ business: businessId, ownerTransaction: r.id }),
        })[r.kind]();

    const editUrl = (r: FeedRow) =>
        r.kind === 'income'
            ? editIncome.url({ business: businessId, income: r.id })
            : r.kind === 'expense'
              ? editExpense.url({ business: businessId, expense: r.id })
              : null;

    return (
        <>
            <ul className="divide-y rounded-2xl border">
                {rows.map((r) => {
                    const l = look[r.kind];
                    const edit = actions && !r.voided ? editUrl(r) : null;

                    return (
                        <li
                            key={`${r.kind}-${r.id}`}
                            className={cn(
                                'flex items-center gap-3 px-3 py-2.5',
                                r.voided && 'opacity-55',
                            )}
                        >
                            <span
                                className={cn(
                                    'grid size-10 shrink-0 place-items-center rounded-full',
                                    l.bg,
                                )}
                            >
                                <l.icon className="size-5" aria-hidden />
                            </span>
                            <div className="min-w-0 flex-1">
                                <p
                                    className={cn(
                                        'truncate font-semibold',
                                        r.voided && 'line-through',
                                    )}
                                >
                                    {r.title || t(`transactions.${r.kind}`)}
                                </p>
                                <p className="truncate text-sm text-muted-foreground">
                                    {[
                                        showDate ? date(r.date) : null,
                                        t(`transactions.${r.kind}`),
                                        t(`enum.method.${r.payment_method}`),
                                        r.note,
                                    ]
                                        .filter(Boolean)
                                        .join(' · ')}
                                </p>
                                {r.voided && (
                                    <p className="flex items-center gap-1 text-xs font-semibold text-expense">
                                        <XCircle className="size-3" />{' '}
                                        {t('transactions.voided')}
                                        {r.void_reason
                                            ? ` — ${r.void_reason}`
                                            : ''}
                                    </p>
                                )}
                                {!r.voided && r.is_correction && (
                                    <p className="flex items-center gap-1 text-xs text-muted-foreground">
                                        <Undo2 className="size-3" />{' '}
                                        {t('transactions.correction')}
                                    </p>
                                )}
                            </div>
                            <Money
                                value={r.amount}
                                tone={l.tone}
                                className={cn(
                                    'text-lg',
                                    r.voided && 'line-through',
                                )}
                            />
                            {actions && !r.voided && (
                                <div className="flex shrink-0">
                                    {edit && (
                                        <Link
                                            href={edit}
                                            aria-label={t('common.correct')}
                                            className="grid size-10 place-items-center rounded-full hover:bg-muted"
                                        >
                                            <Pencil className="size-4" />
                                        </Link>
                                    )}
                                    <button
                                        type="button"
                                        onClick={() => setVoiding(r)}
                                        aria-label={t('common.void')}
                                        className="grid size-10 place-items-center rounded-full hover:bg-muted"
                                    >
                                        <XCircle className="size-4" />
                                    </button>
                                </div>
                            )}
                        </li>
                    );
                })}
            </ul>
            {voiding && (
                <VoidDialog
                    open={!!voiding}
                    onOpenChange={(o) => !o && setVoiding(null)}
                    url={voidUrl(voiding)}
                    needsReason={closedDates.includes(voiding.date)}
                />
            )}
        </>
    );
}
