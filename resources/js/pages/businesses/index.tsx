import { Link } from '@inertiajs/react';
import { ChevronRight, Plus, Store } from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import { useT } from '@/lib/i18n';
import { dashboard } from '@/routes';
import { create } from '@/routes/businesses';

type B = { id: number; name: string; type: string };

export default function Businesses({
    owned,
    working,
}: {
    owned: B[];
    working: B[];
}) {
    const { t } = useT();

    const list = (items: B[]) => (
        <ul className="divide-y rounded-2xl border">
            {items.map((b) => (
                <li key={b.id}>
                    <Link
                        href={dashboard(b.id)}
                        className="flex items-center gap-3 px-4 py-3"
                    >
                        <Store className="size-6 text-income" aria-hidden />
                        <span className="flex-1">
                            <span className="block font-semibold">
                                {b.name}
                            </span>
                            <span className="text-sm text-muted-foreground">
                                {t(`enum.business_type.${b.type}`)}
                            </span>
                        </span>
                        <ChevronRight className="size-5 text-muted-foreground" />
                    </Link>
                </li>
            ))}
        </ul>
    );

    return (
        <div className="space-y-6">
            <PageHeader title={t('business.my_businesses')} back="/" />
            {owned.length > 0 && list(owned)}
            <Link
                href={create()}
                className="flex h-14 items-center justify-center gap-2 rounded-2xl border-2 border-dashed font-semibold"
            >
                <Plus className="size-5" /> {t('business.add_new')}
            </Link>
            {working.length > 0 && (
                <section className="space-y-2">
                    <h2 className="text-lg font-bold">
                        {t('business.working_at')}
                    </h2>
                    {list(working)}
                </section>
            )}
        </div>
    );
}
