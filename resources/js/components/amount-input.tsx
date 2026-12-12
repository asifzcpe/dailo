import { Delete } from 'lucide-react';
import { localDigits, toLatinDigits, useT } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import type { Tone } from '@/components/money';

const KEYS = [
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    '00',
    '0',
    'back',
] as const;

const border: Record<Tone, string> = {
    income: 'border-income focus-within:ring-income/30',
    expense: 'border-expense focus-within:ring-expense/30',
    owed: 'border-owed focus-within:ring-owed/30',
    neutral: 'border-input focus-within:ring-ring/40',
};

/**
 * Calculator-style amount entry in whole taka. A built-in keypad means the phone
 * keyboard never has to open; a physical keyboard still works on desktop.
 */
export function AmountInput({
    value,
    onChange,
    tone = 'income',
    id = 'amount',
    keypad = true,
    autoFocus = false,
}: {
    value: string;
    onChange: (value: string) => void;
    tone?: Tone;
    id?: string;
    keypad?: boolean;
    autoFocus?: boolean;
}) {
    const { locale, num } = useT();

    const set = (raw: string) => {
        const digits = toLatinDigits(raw)
            .replace(/\D/g, '')
            .replace(/^0+(?=\d)/, '')
            .slice(0, 8);
        onChange(digits);
    };

    const press = (key: (typeof KEYS)[number]) => {
        if (key === 'back') {
            set(value.slice(0, -1));
        } else {
            set(value + key);
        }
    };

    return (
        <div className="space-y-2">
            <label
                htmlFor={id}
                className={cn(
                    'flex items-center justify-center gap-1 rounded-2xl border-2 bg-background px-3 py-2 focus-within:ring-4',
                    border[tone],
                )}
            >
                <span className="text-3xl font-semibold text-muted-foreground">
                    ৳
                </span>
                <input
                    id={id}
                    autoFocus={autoFocus}
                    inputMode={keypad ? 'none' : 'numeric'}
                    autoComplete="off"
                    value={value === '' ? '' : num(Number(value))}
                    placeholder={localDigits('0', locale)}
                    onChange={(e) => set(e.target.value)}
                    className="tabular w-full min-w-0 bg-transparent text-center text-4xl font-bold outline-none placeholder:text-muted-foreground/50"
                />
            </label>
            {keypad && (
                <div className="grid grid-cols-3 gap-2 select-none">
                    {KEYS.map((key) => (
                        <button
                            key={key}
                            type="button"
                            onClick={() => press(key)}
                            aria-label={key === 'back' ? 'Delete' : key}
                            className="flex h-12 items-center justify-center rounded-xl bg-muted text-2xl font-semibold active:bg-muted-foreground/20"
                        >
                            {key === 'back' ? (
                                <Delete className="size-6" />
                            ) : (
                                localDigits(key, locale)
                            )}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
