import { Link, usePage } from '@inertiajs/react';
import { isActive, navItems } from '@/components/nav-items';
import { useT } from '@/lib/i18n';
import { cn } from '@/lib/utils';

export function BottomNavigation() {
    const { business } = usePage().props;
    const { url } = usePage();
    const { t } = useT();

    if (!business) {
        return null;
    }

    const items = navItems(business, t);

    return (
        <nav
            aria-label="Main"
            className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
        >
            <ul
                className={cn(
                    'grid',
                    items.length === 4 ? 'grid-cols-4' : 'grid-cols-2',
                )}
            >
                {items.map((item) => {
                    const active = isActive(item, url);

                    return (
                        <li key={item.key}>
                            <Link
                                href={item.href}
                                aria-current={active ? 'page' : undefined}
                                className={cn(
                                    'flex h-16 flex-col items-center justify-center gap-0.5 text-sm',
                                    active
                                        ? 'font-bold text-income'
                                        : 'text-muted-foreground',
                                )}
                            >
                                <item.icon className="size-6" aria-hidden />
                                {item.label}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
