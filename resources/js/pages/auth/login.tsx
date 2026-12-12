import { Form } from '@inertiajs/react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { useT } from '@/lib/i18n';
import { register } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';

export default function Login({
    status,
    canResetPassword,
}: {
    status?: string;
    canResetPassword: boolean;
}) {
    const { t } = useT();

    return (
        <Form
            {...store.form()}
            resetOnSuccess={['password']}
            className="flex flex-col gap-5"
        >
            {({ processing, errors }) => (
                <>
                    {status && (
                        <p className="rounded-xl bg-income-soft p-3 text-center font-medium text-income">
                            {status}
                        </p>
                    )}
                    <div className="grid gap-1.5">
                        <Label
                            htmlFor="phone"
                            className="text-base font-semibold"
                        >
                            {t('auth.phone')}
                        </Label>
                        <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            required
                            autoFocus
                            placeholder={t('auth.phone_placeholder')}
                            className="h-12 text-lg"
                        />
                        <InputError message={errors.phone} />
                    </div>
                    <div className="grid gap-1.5">
                        <Label
                            htmlFor="password"
                            className="text-base font-semibold"
                        >
                            {t('auth.password')}
                        </Label>
                        <PasswordInput
                            id="password"
                            name="password"
                            required
                            autoComplete="current-password"
                            className="h-12 text-lg"
                        />
                        <InputError message={errors.password} />
                    </div>
                    <label className="flex items-center gap-3 text-base">
                        <Checkbox
                            id="remember"
                            name="remember"
                            defaultChecked
                            className="size-5"
                        />
                        {t('auth.remember')}
                    </label>
                    <Button
                        type="submit"
                        className="h-12 w-full text-lg"
                        disabled={processing}
                    >
                        {processing && <Spinner />}
                        {t('auth.login')}
                    </Button>
                    <div className="flex flex-col items-center gap-2 text-base">
                        {canResetPassword && (
                            <TextLink href={request()}>
                                {t('auth.forgot')}
                            </TextLink>
                        )}
                        <p className="text-muted-foreground">
                            {t('auth.no_account')}{' '}
                            <TextLink href={register()}>
                                {t('auth.register')}
                            </TextLink>
                        </p>
                    </div>
                </>
            )}
        </Form>
    );
}

Login.layout = { title: 'auth.login_title', description: 'auth.login_desc' };
