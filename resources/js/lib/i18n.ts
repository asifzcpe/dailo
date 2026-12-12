import { usePage } from '@inertiajs/react';
import { useCallback } from 'react';
import type { Locale } from '@/types';

const BANGLA_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toLatinDigits(value: string): string {
    return value.replace(/[০-৯]/g, (d) => String(BANGLA_DIGITS.indexOf(d)));
}

export function localDigits(value: string | number, locale: Locale): string {
    const s = String(value);

    return locale === 'bn'
        ? s.replace(/\d/g, (d) => BANGLA_DIGITS[Number(d)])
        : s;
}

const formatters = new Map<string, Intl.NumberFormat>();

function numberFormat(locale: Locale): Intl.NumberFormat {
    // Lakh/crore grouping (1,20,000) in both languages, as people write it in Bangladesh.
    const tag = locale === 'bn' ? 'bn-BD' : 'en-IN';
    let f = formatters.get(tag);

    if (!f) {
        f = new Intl.NumberFormat(tag, { maximumFractionDigits: 2 });
        formatters.set(tag, f);
    }

    return f;
}

export function formatNumber(n: number, locale: Locale): string {
    return numberFormat(locale).format(n);
}

/**
 * Money arrives as integer poisha. Show whole taka, and poisha only when non-zero.
 * Integer maths only: no floating point touches the amount.
 */
export function formatMoney(poisha: number, locale: Locale): string {
    const negative = poisha < 0;
    const abs = Math.abs(poisha);
    const taka = Math.trunc(abs / 100);
    const rest = abs % 100;
    let out = '৳' + numberFormat(locale).format(taka);

    if (rest) {
        out += '.' + localDigits(String(rest).padStart(2, '0'), locale);
    }

    return (negative ? '−' : '') + out;
}

export function formatPercent(bps: number, locale: Locale): string {
    return numberFormat(locale).format(bps / 100) + '%';
}

/** Parse a "YYYY-MM-DD" string as a local calendar date (never as UTC). */
export function parseDate(ymd: string): Date {
    const [y, m, d] = ymd.slice(0, 10).split('-').map(Number);

    return new Date(y, m - 1, d);
}

export function todayString(): string {
    const d = new Date();

    return [
        d.getFullYear(),
        String(d.getMonth() + 1).padStart(2, '0'),
        String(d.getDate()).padStart(2, '0'),
    ].join('-');
}

export function shiftDate(ymd: string, days: number): string {
    const d = parseDate(ymd);
    d.setDate(d.getDate() + days);

    return [
        d.getFullYear(),
        String(d.getMonth() + 1).padStart(2, '0'),
        String(d.getDate()).padStart(2, '0'),
    ].join('-');
}

export function formatDate(
    ymd: string,
    locale: Locale,
    options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' },
): string {
    return new Intl.DateTimeFormat(
        locale === 'bn' ? 'bn-BD' : 'en-GB',
        options,
    ).format(parseDate(ymd));
}

export function formatMonth(ym: string, locale: Locale): string {
    return formatDate(`${ym}-01`, locale, { month: 'long', year: 'numeric' });
}

type Params = Record<string, string | number>;

export function useT() {
    const { translations, locale } = usePage().props;

    const t = useCallback(
        (key: string, params?: Params): string => {
            const value = key
                .split('.')
                .reduce<unknown>(
                    (node, part) =>
                        node && typeof node === 'object'
                            ? (node as Record<string, unknown>)[part]
                            : undefined,
                    translations,
                );

            if (typeof value !== 'string') {
                return key;
            }

            return params
                ? Object.entries(params).reduce(
                      (s, [k, v]) => s.replaceAll(`:${k}`, String(v)),
                      value,
                  )
                : value;
        },
        [translations],
    );

    const money = useCallback(
        (poisha: number) => formatMoney(poisha, locale),
        [locale],
    );
    const num = useCallback((n: number) => formatNumber(n, locale), [locale]);
    const date = useCallback(
        (ymd: string, options?: Intl.DateTimeFormatOptions) =>
            formatDate(ymd, locale, options),
        [locale],
    );

    return { t, locale, money, num, date };
}
