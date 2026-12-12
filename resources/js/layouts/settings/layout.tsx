import { Link } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';
import { PageHeader } from '@/components/page-header';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { useT } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { edit as profile } from '@/routes/profile';
import { edit as security } from '@/routes/security';

export default function SettingsLayout({ children }: PropsWithChildren) {
    const { isCurrentOrParentUrl } = useCurrentUrl();
    const { t } = useT();
    const items = [
        { title: t('settings.profile'), href: profile() },
        { title: t('settings.security'), href: security() },
    ];

    return (
        <div>
            <PageHeader title={t('settings.title')} back="/" />
            <nav className="mb-6 flex gap-2" aria-label={t('settings.title')}>
                {items.map((item) => (
                    <Link
                        key={item.href.url}
                        href={item.href}
                        className={cn(
                            'h-11 rounded-full border px-4 leading-[2.6rem] font-medium',
                            isCurrentOrParentUrl(item.href) &&
                                'border-foreground bg-foreground text-background',
                        )}
                    >
                        {item.title}
                    </Link>
                ))}
            </nav>
            <section className="max-w-xl space-y-6">{children}</section>
        </div>
    );
}
