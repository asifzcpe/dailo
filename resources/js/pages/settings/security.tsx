import { useForm } from '@inertiajs/react';
import { Field } from '@/components/field';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { useT } from '@/lib/i18n';
import { update } from '@/routes/user-password';

export default function Security() {
    const { t } = useT();
    const form = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    return (
        <form
            className="space-y-5"
            onSubmit={(e) => {
                e.preventDefault();
                form.put(update.url(), {
                    preserveScroll: true,
                    onSuccess: () => form.reset(),
                });
            }}
        >
            <p className="text-muted-foreground">
                {t('settings.password_desc')}
            </p>
            <Field
                label={t('settings.current_password')}
                htmlFor="current_password"
                error={form.errors.current_password}
            >
                <PasswordInput
                    id="current_password"
                    value={form.data.current_password}
                    onChange={(e) =>
                        form.setData('current_password', e.target.value)
                    }
                    autoComplete="current-password"
                    className="h-12 text-lg"
                />
            </Field>
            <Field
                label={t('settings.new_password')}
                htmlFor="password"
                error={form.errors.password}
            >
                <PasswordInput
                    id="password"
                    value={form.data.password}
                    onChange={(e) => form.setData('password', e.target.value)}
                    autoComplete="new-password"
                    className="h-12 text-lg"
                />
            </Field>
            <Field
                label={t('settings.confirm_password')}
                htmlFor="password_confirmation"
                error={form.errors.password_confirmation}
            >
                <PasswordInput
                    id="password_confirmation"
                    value={form.data.password_confirmation}
                    onChange={(e) =>
                        form.setData('password_confirmation', e.target.value)
                    }
                    autoComplete="new-password"
                    className="h-12 text-lg"
                />
            </Field>
            <Button className="h-12 w-full text-lg" disabled={form.processing}>
                {t('common.save')}
            </Button>
        </form>
    );
}
