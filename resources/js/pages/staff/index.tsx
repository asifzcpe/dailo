import { Link, usePage } from '@inertiajs/react';
import { UserPlus, Users } from 'lucide-react';
import { EmptyState } from '@/components/empty-state';
import { PageHeader } from '@/components/page-header';
import { StaffCard, type StaffCardData } from '@/components/staff-card';
import { useT } from '@/lib/i18n';
import { create, index } from '@/routes/staff';

export default function StaffIndex({
    staff,
    showInactive,
    isClosed,
}: {
    staff: StaffCardData[];
    showInactive: boolean;
    isClosed: boolean;
}) {
    const { business } = usePage().props;
    const { t } = useT();
    const id = business!.id;
    const onlyOwner = !showInactive && staff.every((s) => s.is_owner);

    return (
        <div className="space-y-4">
            <PageHeader title={t('staff.title')}>
                <Link
                    href={create(id)}
                    className="flex h-11 items-center gap-2 rounded-xl bg-income px-4 font-semibold text-white"
                >
                    <UserPlus className="size-5" /> {t('staff.add')}
                </Link>
            </PageHeader>
            {showInactive && (
                <p className="text-sm text-muted-foreground">
                    {t('staff.inactive_help')}
                </p>
            )}
            <div className="grid gap-3 sm:grid-cols-2">
                {staff.map((s) => (
                    <StaffCard key={s.id} staff={s} isClosed={isClosed} />
                ))}
            </div>
            {onlyOwner && (
                <EmptyState
                    icon={Users}
                    title={t('staff.empty')}
                    text={t('staff.empty_help')}
                >
                    <Link
                        href={create(id)}
                        className="mt-2 rounded-xl bg-income px-5 py-3 font-semibold text-white"
                    >
                        {t('staff.add')}
                    </Link>
                </EmptyState>
            )}
            <Link
                href={index(id, { query: showInactive ? {} : { inactive: 1 } })}
                className="block py-2 text-center text-sm underline"
            >
                {showInactive
                    ? t('staff.show_active')
                    : t('staff.show_inactive')}
            </Link>
        </div>
    );
}
