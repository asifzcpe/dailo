import { Link, router, usePage } from '@inertiajs/react';
import { ListOrdered } from 'lucide-react';
import { EmptyState } from '@/components/empty-state';
import { FeedList } from '@/components/feed-list';
import { PageHeader } from '@/components/page-header';
import { useT } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { index } from '@/routes/transactions';
import type { FeedRow } from '@/types';

type Filters = { type?: string; from?: string; to?: string; staff_id?: number };

export default function Transactions({
    filters,
    rows,
    nextPage,
    prevPage,
    closedDates,
}: {
    filters: Filters;
    rows: FeedRow[];
    nextPage: string | null;
    prevPage: string | null;
    closedDates: string[];
}) {
    const { business } = usePage().props;
    const { t } = useT();
    const id = business!.id;

    const apply = (next: Filters) => {
        const query = Object.fromEntries(
            Object.entries({ ...filters, ...next }).filter(
                ([, v]) => v !== undefined && v !== '',
            ),
        );
        router.get(index.url(id, { query }), {}, { preserveState: true });
    };

    const types = [undefined, 'income', 'expense', 'payment', 'owner'] as const;

    return (
        <div className="space-y-4">
            <PageHeader title={t('transactions.title')} />
            <div className="flex gap-2 overflow-x-auto pb-1">
                {types.map((type) => (
                    <button
                        key={type ?? 'all'}
                        type="button"
                        onClick={() => apply({ type })}
                        className={cn(
                            'h-11 shrink-0 rounded-full border px-4 font-medium',
                            filters.type === type &&
                                'border-foreground bg-foreground text-background',
                        )}
                    >
                        {type ? t(`transactions.${type}`) : t('common.all')}
                    </button>
                ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
                <label className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">
                        {t('reports.from')}
                    </span>
                    <input
                        type="date"
                        value={filters.from ?? ''}
                        onChange={(e) => apply({ from: e.target.value })}
                        className="h-11 rounded-xl border bg-background px-2"
                    />
                </label>
                <label className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">
                        {t('reports.to')}
                    </span>
                    <input
                        type="date"
                        value={filters.to ?? ''}
                        onChange={(e) => apply({ to: e.target.value })}
                        className="h-11 rounded-xl border bg-background px-2"
                    />
                </label>
                {(filters.from || filters.to || filters.staff_id) && (
                    <button
                        type="button"
                        className="h-11 px-3 text-sm underline"
                        onClick={() =>
                            router.get(
                                index.url(id, {
                                    query: filters.type
                                        ? { type: filters.type }
                                        : {},
                                }),
                            )
                        }
                    >
                        {t('common.clear')}
                    </button>
                )}
            </div>
            {rows.length === 0 ? (
                <EmptyState
                    icon={ListOrdered}
                    title={t('transactions.empty')}
                />
            ) : (
                <FeedList
                    rows={rows}
                    businessId={id}
                    closedDates={closedDates}
                    actions
                />
            )}
            <div className="flex justify-between">
                {prevPage ? (
                    <Link
                        href={prevPage}
                        className="rounded-xl border px-4 py-3 font-semibold"
                    >
                        {t('transactions.newer')}
                    </Link>
                ) : (
                    <span />
                )}
                {nextPage && (
                    <Link
                        href={nextPage}
                        className="rounded-xl border px-4 py-3 font-semibold"
                    >
                        {t('transactions.more')}
                    </Link>
                )}
            </div>
        </div>
    );
}
