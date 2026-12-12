import { Link, router, usePage } from '@inertiajs/react';
import {
    Languages,
    LogOut,
    Settings,
    Store,
    Tags,
    User,
    Wallet,
    KeyRound,
} from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useT } from '@/lib/i18n';
import { logout } from '@/routes';
import {
    edit as businessSettings,
    index as businessList,
} from '@/routes/businesses';
import { index as categories } from '@/routes/categories';
import { update as updateLocale } from '@/routes/locale';
import { create as ownerMoney } from '@/routes/owner-money';
import { edit as profile } from '@/routes/profile';
import { edit as security } from '@/routes/security';

export function LanguageToggle({ className }: { className?: string }) {
    const { locale } = usePage().props;
    const { t } = useT();

    return (
        <button
            type="button"
            onClick={() =>
                router.post(
                    updateLocale.url(),
                    { locale: locale === 'bn' ? 'en' : 'bn' },
                    { preserveScroll: true },
                )
            }
            className={
                className ??
                'flex h-11 items-center gap-1 rounded-xl px-3 font-semibold hover:bg-muted'
            }
        >
            <Languages className="size-5" aria-hidden />
            {t('nav.language')}
        </button>
    );
}

export function SettingsMenu() {
    const { business } = usePage().props;
    const { t } = useT();
    const item = 'h-12 text-base';

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                className="grid size-11 place-items-center rounded-xl hover:bg-muted"
                aria-label={t('nav.settings')}
            >
                <Settings className="size-6" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64">
                {business?.role === 'owner' && (
                    <>
                        <DropdownMenuItem asChild className={item}>
                            <Link href={ownerMoney(business.id)}>
                                <Wallet /> {t('nav.owner_money')}
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild className={item}>
                            <Link href={categories(business.id)}>
                                <Tags /> {t('nav.categories')}
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild className={item}>
                            <Link href={businessSettings(business.id)}>
                                <Store /> {t('nav.business_settings')}
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                    </>
                )}
                <DropdownMenuItem asChild className={item}>
                    <Link href={businessList()}>
                        <Store /> {t('nav.businesses')}
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className={item}>
                    <Link href={profile()}>
                        <User /> {t('nav.profile')}
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className={item}>
                    <Link href={security()}>
                        <KeyRound /> {t('nav.security')}
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild className={item}>
                    <Link href={logout()} as="button" className="w-full">
                        <LogOut /> {t('nav.logout')}
                    </Link>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
