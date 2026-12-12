import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { useT } from '@/lib/i18n';

export function PageHeader({
    title,
    back,
    children,
}: {
    title: string;
    back?: string;
    children?: React.ReactNode;
}) {
    const { t } = useT();

    return (
        <div className="mb-4 flex items-center gap-2">
            <Head title={title} />
            {back && (
                <Link
                    href={back}
                    aria-label={t('common.back')}
                    className="-ml-2 grid size-11 shrink-0 place-items-center rounded-full hover:bg-muted"
                >
                    <ArrowLeft className="size-6" />
                </Link>
            )}
            <h1 className="flex-1 text-2xl font-bold">{title}</h1>
            {children}
        </div>
    );
}
