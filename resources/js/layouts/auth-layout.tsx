import { Head } from '@inertiajs/react';
import { Store } from 'lucide-react';
import { LanguageToggle } from '@/components/settings-menu';
import { useT } from '@/lib/i18n';

/** Title and description are translation keys. */
export default function AuthLayout({
    title = '',
    description = '',
    children,
}: {
    title?: string;
    description?: string;
    children: React.ReactNode;
}) {
    const { t } = useT();

    return (
        <div className="flex min-h-svh flex-col bg-income-soft">
            <Head title={t(title)} />
            <div className="flex justify-end p-3">
                <LanguageToggle />
            </div>
            <div className="flex flex-1 flex-col items-center px-4 pb-10">
                <div className="mb-6 flex flex-col items-center gap-1 text-center">
                    <span className="grid size-16 place-items-center rounded-2xl bg-income text-white">
                        <Store className="size-9" aria-hidden />
                    </span>
                    <p className="mt-2 text-3xl font-bold">{t('name')}</p>
                    <p className="text-foreground/70">{t('tagline')}</p>
                </div>
                <div className="w-full max-w-sm rounded-3xl bg-background p-6 shadow-sm">
                    <h1 className="text-2xl font-bold">{t(title)}</h1>
                    {description && (
                        <p className="mt-1 mb-5 text-muted-foreground">
                            {t(description)}
                        </p>
                    )}
                    {children}
                </div>
            </div>
        </div>
    );
}
