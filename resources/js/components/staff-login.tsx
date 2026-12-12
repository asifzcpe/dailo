import { useForm, usePage } from '@inertiajs/react';
import { KeyRound } from 'lucide-react';
import { Field } from '@/components/field';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useT } from '@/lib/i18n';
import { account } from '@/routes/staff';

/** The optional staff login box on the staff edit screen. */
export function StaffLogin({
    staffId,
    hasLogin,
    loginPhone,
}: {
    staffId: number;
    hasLogin: boolean;
    loginPhone: string | null;
}) {
    const { business } = usePage().props;
    const { t } = useT();
    const form = useForm({ phone: loginPhone ?? '', password: '' });

    return (
        <form
            className="space-y-4 rounded-2xl bg-muted p-4"
            onSubmit={(e) => {
                e.preventDefault();
                form.put(
                    account.url({ business: business!.id, staff: staffId }),
                    {
                        preserveScroll: true,
                        onSuccess: () => form.reset('password'),
                    },
                );
            }}
        >
            <h2 className="flex items-center gap-2 text-lg font-bold">
                <KeyRound className="size-5" /> {t('staff.login_title')}
            </h2>
            <p className="text-sm text-muted-foreground">
                {hasLogin
                    ? t('staff.has_login', { phone: loginPhone ?? '' })
                    : t('staff.login_help')}
            </p>
            <Field
                label={t('staff.login_phone')}
                htmlFor="login_phone"
                error={form.errors.phone}
            >
                <Input
                    id="login_phone"
                    type="tel"
                    inputMode="tel"
                    value={form.data.phone}
                    onChange={(e) => form.setData('phone', e.target.value)}
                    className="h-12 bg-background text-lg"
                />
            </Field>
            <Field
                label={t('staff.login_password')}
                htmlFor="login_password"
                error={form.errors.password}
                hint={
                    hasLogin
                        ? t('staff.login_password_keep')
                        : t('auth.min_password')
                }
            >
                <PasswordInput
                    id="login_password"
                    value={form.data.password}
                    onChange={(e) => form.setData('password', e.target.value)}
                    autoComplete="new-password"
                    className="h-12 bg-background text-lg"
                />
            </Field>
            <Button
                variant="outline"
                className="h-12 w-full bg-background text-base"
                disabled={form.processing}
            >
                {t('staff.save_login')}
            </Button>
        </form>
    );
}
