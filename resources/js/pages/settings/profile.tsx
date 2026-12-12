import { useForm, usePage } from '@inertiajs/react';
import { Field } from '@/components/field';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useT } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { update } from '@/routes/profile';

export default function Profile() {
    const { auth } = usePage().props;
    const { t } = useT();
    const user = auth.user!;
    const form = useForm({
        name: user.name,
        phone: user.phone,
        email: user.email ?? '',
        locale: user.locale,
    });

    return (
        <form
            className="space-y-5"
            onSubmit={(e) => {
                e.preventDefault();
                form.patch(update.url(), { preserveScroll: true });
            }}
        >
            <p className="text-muted-foreground">
                {t('settings.profile_desc')}
            </p>
            <Field
                label={t('auth.name')}
                htmlFor="name"
                error={form.errors.name}
            >
                <Input
                    id="name"
                    value={form.data.name}
                    onChange={(e) => form.setData('name', e.target.value)}
                    className="h-12 text-lg"
                />
            </Field>
            <Field
                label={t('auth.phone')}
                htmlFor="phone"
                error={form.errors.phone}
            >
                <Input
                    id="phone"
                    type="tel"
                    inputMode="tel"
                    value={form.data.phone}
                    onChange={(e) => form.setData('phone', e.target.value)}
                    className="h-12 text-lg"
                />
            </Field>
            <Field
                label={t('auth.email_optional')}
                htmlFor="email"
                error={form.errors.email}
            >
                <Input
                    id="email"
                    type="email"
                    value={form.data.email}
                    onChange={(e) => form.setData('email', e.target.value)}
                    className="h-12 text-lg"
                />
            </Field>
            <Field label={t('settings.language')}>
                <div className="flex gap-2">
                    {(['bn', 'en'] as const).map((l) => (
                        <button
                            key={l}
                            type="button"
                            onClick={() => form.setData('locale', l)}
                            className={cn(
                                'h-11 rounded-full border px-5 font-medium',
                                form.data.locale === l &&
                                    'border-foreground bg-foreground text-background',
                            )}
                        >
                            {l === 'bn' ? 'বাংলা' : 'English'}
                        </button>
                    ))}
                </div>
            </Field>
            <Button className="h-12 w-full text-lg" disabled={form.processing}>
                {t('common.save')}
            </Button>
        </form>
    );
}
