import { router, usePage } from '@inertiajs/react';
import { Money } from '@/components/money';
import { PageHeader } from '@/components/page-header';
import { ReportTabs } from '@/components/report-tabs';
import { BalanceLabel } from '@/components/staff-card';
import { StaffAvatar } from '@/components/staff-avatar';
import { useT } from '@/lib/i18n';
import { staff as staffReport } from '@/routes/reports';

type Row = {
    id: number;
    name: string;
    photo_url: string | null;
    is_owner: boolean;
    income: number;
    commission: number;
    salary: number;
    wages: number;
    advances: number;
    paid: number;
    balance: number;
};

export default function StaffReport({
    from,
    to,
    rows,
    selected,
    staffList,
}: {
    from: string;
    to: string;
    rows: Row[];
    selected: number | null;
    staffList: { id: number; name: string }[];
}) {
    const { business } = usePage().props;
    const { t } = useT();
    const id = business!.id;
    const go = (q: { staff?: number | null; from?: string; to?: string }) => {
        const s = q.staff === undefined ? selected : q.staff;
        router.get(
            staffReport.url(s ? { business: id, staff: s } : { business: id }, {
                query: { from: q.from ?? from, to: q.to ?? to },
            }),
        );
    };

    const line = (label: string, v: number) =>
        v > 0 && (
            <div className="flex justify-between py-1">
                <span>{label}</span>
                <Money value={v} />
            </div>
        );

    return (
        <div className="space-y-4">
            <PageHeader title={t('reports.title')} />
            <ReportTabs active="staff" />
            <div className="flex flex-wrap items-center gap-2">
                <select
                    aria-label={t('reports.staff')}
                    value={selected ?? ''}
                    onChange={(e) =>
                        go({
                            staff: e.target.value
                                ? Number(e.target.value)
                                : null,
                        })
                    }
                    className="h-11 rounded-xl border bg-background px-3 text-base"
                >
                    <option value="">{t('reports.all_staff')}</option>
                    {staffList.map((s) => (
                        <option key={s.id} value={s.id}>
                            {s.name}
                        </option>
                    ))}
                </select>
                <label className="flex items-center gap-1">
                    <span className="text-sm text-muted-foreground">
                        {t('reports.from')}
                    </span>
                    <input
                        type="date"
                        value={from}
                        onChange={(e) =>
                            e.target.value && go({ from: e.target.value })
                        }
                        className="h-11 rounded-xl border bg-background px-2"
                    />
                </label>
                <label className="flex items-center gap-1">
                    <span className="text-sm text-muted-foreground">
                        {t('reports.to')}
                    </span>
                    <input
                        type="date"
                        value={to}
                        onChange={(e) =>
                            e.target.value && go({ to: e.target.value })
                        }
                        className="h-11 rounded-xl border bg-background px-2"
                    />
                </label>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
                {rows.map((r) => (
                    <article key={r.id} className="rounded-2xl border p-3">
                        <div className="mb-2 flex items-center gap-3">
                            <StaffAvatar
                                name={r.name}
                                photoUrl={r.photo_url}
                                isOwner={r.is_owner}
                                className="size-10 text-base"
                            />
                            <p className="flex-1 font-bold">{r.name}</p>
                            {!r.is_owner && (
                                <BalanceLabel
                                    balance={r.balance}
                                    className="text-right"
                                />
                            )}
                        </div>
                        <div className="divide-y text-base">
                            <div className="flex justify-between py-1">
                                <span>{t('reports.generated')}</span>
                                <Money value={r.income} tone="income" />
                            </div>
                            {line(t('reports.commission'), r.commission)}
                            {line(t('reports.salary'), r.salary)}
                            {line(t('reports.wages'), r.wages)}
                            {line(t('reports.advances_paid'), r.advances)}
                            {line(t('reports.payments_received'), r.paid)}
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}
