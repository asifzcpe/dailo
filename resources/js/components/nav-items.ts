import {
    BarChart3,
    CirclePlus,
    Home,
    ListOrdered,
    Users,
    Wallet,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { dashboard, me } from '@/routes';
import { create as createIncome } from '@/routes/incomes';
import { daily as reports } from '@/routes/reports';
import { index as staffIndex } from '@/routes/staff';
import { index as transactions } from '@/routes/transactions';
import type { CurrentBusiness } from '@/types';

export type AppNavItem = {
    key: string;
    label: string;
    href: string;
    icon: LucideIcon;
    match: string;
};

/**
 * Four items for owners (spec: Home, Records, Staff, Reports); staff get only their own pages.
 */
export function navItems(
    business: CurrentBusiness,
    t: (k: string) => string,
): AppNavItem[] {
    const base = `/b/${business.id}`;

    if (business.role === 'staff') {
        return [
            {
                key: 'me',
                label: t('nav.my_page'),
                href: me.url(business.id),
                icon: Wallet,
                match: `${base}/me`,
            },
            {
                key: 'income',
                label: t('nav.add_income'),
                href: createIncome.url(business.id),
                icon: CirclePlus,
                match: `${base}/incomes`,
            },
        ];
    }

    return [
        {
            key: 'home',
            label: t('nav.home'),
            href: dashboard.url(business.id),
            icon: Home,
            match: base,
        },
        {
            key: 'transactions',
            label: t('nav.transactions'),
            href: transactions.url(business.id),
            icon: ListOrdered,
            match: `${base}/transactions`,
        },
        {
            key: 'staff',
            label: t('nav.staff'),
            href: staffIndex.url(business.id),
            icon: Users,
            match: `${base}/staff`,
        },
        {
            key: 'reports',
            label: t('nav.reports'),
            href: reports.url(business.id),
            icon: BarChart3,
            match: `${base}/reports`,
        },
    ];
}

export function isActive(item: AppNavItem, url: string): boolean {
    const path = url.split('?')[0];

    return item.key === 'home'
        ? path === item.match
        : path.startsWith(item.match);
}
