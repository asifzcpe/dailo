import { useForm } from '@inertiajs/react';
import { Field } from '@/components/field';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toLatinDigits, useT } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { store } from '@/routes/businesses';
import { METHODS } from '@/types';

export function BusinessTypePicker({
    types,
    value,
    onChange,
}: {
    types: string[];
    value: string;
    onChange: (v: string) => void;
}) {
    const { t } = useT();

    return (
        <div role="radiogroup" className="grid grid-cols-2 gap-2">
            {types.map((type) => (
                <button
                    key={type}
                    type="button"
                    role="radio"
                    aria-checked={value === type}
                    onClick={() => onChange(type)}
                    className={cn(
                        'h-14 rounded-2xl border-2 px-3 text-left font-semibold',
                        value === type
                            ? 'border-income bg-income-soft'
                            : 'border-border',
                    )}
                >
                    {t(`enum.business_type.${type}`)}
                </button>
            ))}
        </div>
    );
}

export default function CreateBusiness({ types }: { types: string[] }) {
    const { t } = useT();
    const form = useForm({
        name: '',
        type: 'salon',
        opening: Object.fromEntries(METHODS.map((m) => [m, ''])) as Record<
            string,
            string
        >,
    });

    return (
        <div>
            <PageHeader title={t('business.create_title')} />
            <p className="-mt-2 mb-5 text-muted-foreground">
                {t('business.create_desc')}
            </p>
            <form
                className="space-y-6"
                onSubmit={(e) => {
                    e.preventDefault();
                    form.post(store.url());
                }}
            >
                <Field
                    label={t('business.name')}
                    htmlFor="name"
                    error={form.errors.name}
                >
                    <Input
                        id="name"
                        value={form.data.name}
                        onChange={(e) => form.setData('name', e.target.value)}
                        placeholder={t('business.name_placeholder')}
                        className="h-12 text-lg"
                        autoFocus
                    />
                </Field>
                <Field label={t('business.type')} error={form.errors.type}>
                    <BusinessTypePicker
                        types={types}
                        value={form.data.type}
                        onChange={(v) => form.setData('type', v)}
                    />
                </Field>
                <fieldset className="space-y-3 rounded-2xl bg-muted p-4">
                    <legend className="sr-only">
                        {t('business.opening_title')}
                    </legend>
                    <p className="text-base font-semibold">
                        {t('business.opening_title')}
                    </p>
                    <p className="-mt-2 text-sm text-muted-foreground">
                        {t('business.opening_help')}
                    </p>
                    {(['cash', 'bkash', 'nagad', 'bank'] as const).map((m) => (
                        <label key={m} className="flex items-center gap-3">
                            <span className="w-20 font-medium">
                                {t(`enum.method.${m}`)}
                            </span>
                            <span className="text-lg text-muted-foreground">
                                ৳
                            </span>
                            <Input
                                inputMode="numeric"
                                value={form.data.opening[m]}
                                onChange={(e) =>
                                    form.setData('opening', {
                                        ...form.data.opening,
                                        [m]: toLatinDigits(
                                            e.target.value,
                                        ).replace(/\D/g, ''),
                                    })
                                }
                                className="h-12 bg-background text-lg"
                            />
                        </label>
                    ))}
                </fieldset>
                <Button
                    className="h-14 w-full text-lg"
                    disabled={form.processing}
                >
                    {t('business.create_button')}
                </Button>
            </form>
        </div>
    );
}
