import { Link, usePage } from '@inertiajs/react';
import { Check, ChevronDown, Plus, Store } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useT } from '@/lib/i18n';
import { create as createBusiness } from '@/routes/businesses';
import { dashboard } from '@/routes';

export function BusinessSwitcher() {
    const { business, businesses } = usePage().props;
    const { t } = useT();

    if (!business) {
        return (
            <Link
                href="/"
                className="flex items-center gap-2 text-lg font-bold"
            >
                <Store className="size-5 text-income" />
                {t('name')}
            </Link>
        );
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                className="flex h-11 min-w-0 items-center gap-1.5 rounded-xl bg-muted px-3 text-left font-bold"
                aria-label={t('business.switch')}
            >
                <Store className="size-5 shrink-0 text-income" aria-hidden />
                <span className="truncate">{business.name}</span>
                <ChevronDown className="size-4 shrink-0" aria-hidden />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-72">
                <DropdownMenuLabel>{t('business.switch')}</DropdownMenuLabel>
                {businesses.map((b) => (
                    <DropdownMenuItem
                        key={b.id}
                        asChild
                        className="h-12 text-base"
                    >
                        <Link href={dashboard(b.id)}>
                            <span className="flex-1 truncate">{b.name}</span>
                            <span className="text-xs text-muted-foreground">
                                {t(`business.${b.role}`)}
                            </span>
                            {b.id === business.id && (
                                <Check className="size-4 text-income" />
                            )}
                        </Link>
                    </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild className="h-12 text-base">
                    <Link href={createBusiness()}>
                        <Plus className="size-4" />
                        {t('business.add_new')}
                    </Link>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
