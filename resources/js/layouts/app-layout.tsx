import { Link, usePage } from '@inertiajs/react';
import { ArrowDownCircle, ArrowUpCircle, ClipboardCheck } from 'lucide-react';
import { BottomNavigation } from '@/components/bottom-navigation';
import { BusinessSwitcher } from '@/components/business-switcher';
import { isActive, navItems } from '@/components/nav-items';
import { LanguageToggle, SettingsMenu } from '@/components/settings-menu';
import { useT } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { show as closing } from '@/routes/closing';
import { create as createExpense } from '@/routes/expenses';
import { create as createIncome } from '@/routes/incomes';

function Sidebar() {
    const { business } = usePage().props;
    const { url } = usePage();
    const { t } = useT();

    if (!business) {
        return null;
    }

    return (
        <aside className="sticky top-16 hidden h-[calc(100svh-4rem)] w-60 shrink-0 flex-col gap-1 border-r p-3 md:flex">
            {navItems(business, t).map((item) => (
                <Link
                    key={item.key}
                    href={item.href}
                    className={cn(
                        'flex h-12 items-center gap-3 rounded-xl px-3 text-base',
                        isActive(item, url)
                            ? 'bg-income-soft font-bold text-income'
                            : 'hover:bg-muted',
                    )}
                >
                    <item.icon className="size-5" aria-hidden />
                    {item.label}
                </Link>
            ))}
            {business.role === 'owner' && (
                <div className="mt-4 grid gap-2 border-t pt-4">
                    <Link
                        href={createIncome(business.id)}
                        className="flex h-11 items-center gap-2 rounded-xl bg-income px-3 font-semibold text-white"
                    >
                        <ArrowDownCircle className="size-5" />{' '}
                        {t('dashboard.add_income')}
                    </Link>
                    <Link
                        href={createExpense(business.id)}
                        className="flex h-11 items-center gap-2 rounded-xl bg-expense px-3 font-semibold text-white"
                    >
                        <ArrowUpCircle className="size-5" />{' '}
                        {t('dashboard.add_expense')}
                    </Link>
                    <Link
                        href={closing({ business: business.id })}
                        className="flex h-11 items-center gap-2 rounded-xl bg-neutral-800 px-3 font-semibold text-white"
                    >
                        <ClipboardCheck className="size-5" />{' '}
                        {t('dashboard.today_summary')}
                    </Link>
                </div>
            )}
        </aside>
    );
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
    const { auth } = usePage().props;

    return (
        <div className="min-h-svh bg-background">
            <header className="sticky top-0 z-40 flex h-16 items-center gap-2 border-b bg-background/95 px-3 backdrop-blur">
                <div className="flex min-w-0 flex-1 items-center">
                    <BusinessSwitcher />
                </div>
                <LanguageToggle />
                {auth.user && <SettingsMenu />}
            </header>
            <div className="flex">
                <Sidebar />
                <main className="mx-auto w-full max-w-3xl min-w-0 px-4 pt-4 pb-28 md:pb-10">
                    {children}
                </main>
            </div>
            <BottomNavigation />
        </div>
    );
}
