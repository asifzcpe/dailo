import { Form } from '@inertiajs/react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { useT } from '@/lib/i18n';
import { update } from '@/routes/password';

export default function ResetPassword({
    token,
    email,
}: {
    token: string;
    email: string;
}) {
    const { t } = useT();

    return (
        <Form
            {...update.form()}
            transform={(data) => ({ ...data, token, email })}
            resetOnSuccess={['password', 'password_confirmation']}
        >
            {({ processing, errors }) => (
                <div className="grid gap-5">
                    <div className="grid gap-1.5">
                        <Label
                            htmlFor="email"
                            className="text-base font-semibold"
                        >
                            {t('auth.email')}
                        </Label>
                        <Input
                            id="email"
                            type="email"
                            name="email"
                            value={email}
                            readOnly
                            className="h-12 text-lg"
                        />
                        <InputError message={errors.email} />
                    </div>
                    <div className="grid gap-1.5">
                        <Label
                            htmlFor="password"
                            className="text-base font-semibold"
                        >
                            {t('settings.new_password')}
                        </Label>
                        <PasswordInput
                            id="password"
                            name="password"
                            autoComplete="new-password"
                            autoFocus
                            className="h-12 text-lg"
                        />
                        <InputError message={errors.password} />
                    </div>
                    <div className="grid gap-1.5">
                        <Label
                            htmlFor="password_confirmation"
                            className="text-base font-semibold"
                        >
                            {t('settings.confirm_password')}
                        </Label>
                        <PasswordInput
                            id="password_confirmation"
                            name="password_confirmation"
                            autoComplete="new-password"
                            className="h-12 text-lg"
                        />
                        <InputError message={errors.password_confirmation} />
                    </div>
                    <Button
                        type="submit"
                        className="h-12 w-full text-lg"
                        disabled={processing}
                    >
                        {processing && <Spinner />}
                        {t('auth.reset_password')}
                    </Button>
                </div>
            )}
        </Form>
    );
}

ResetPassword.layout = { title: 'auth.reset_password' };
