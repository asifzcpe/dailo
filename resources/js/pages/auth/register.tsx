import { Form } from '@inertiajs/react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { useT } from '@/lib/i18n';
import { login } from '@/routes';
import { store } from '@/routes/register';

export default function Register() {
    const { t } = useT();
    const field = 'h-12 text-lg';

    return (
        <Form
            {...store.form()}
            resetOnSuccess={['password', 'password_confirmation']}
            disableWhileProcessing
            className="flex flex-col gap-5"
        >
            {({ processing, errors }) => (
                <>
                    <div className="grid gap-1.5">
                        <Label
                            htmlFor="name"
                            className="text-base font-semibold"
                        >
                            {t('auth.name')}
                        </Label>
                        <Input
                            id="name"
                            name="name"
                            required
                            autoFocus
                            autoComplete="name"
                            className={field}
                        />
                        <InputError message={errors.name} />
                    </div>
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
                            required
                            autoComplete="tel"
                            placeholder={t('auth.phone_placeholder')}
                            className={field}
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
                            autoComplete="new-password"
                            className={field}
                        />
                        <p className="text-sm text-muted-foreground">
                            {t('auth.min_password')}
                        </p>
                        <InputError message={errors.password} />
                    </div>
                    <div className="grid gap-1.5">
                        <Label
                            htmlFor="password_confirmation"
                            className="text-base font-semibold"
                        >
                            {t('auth.password_confirm')}
                        </Label>
                        <PasswordInput
                            id="password_confirmation"
                            name="password_confirmation"
                            required
                            autoComplete="new-password"
                            className={field}
                        />
                        <InputError message={errors.password_confirmation} />
                    </div>
                    <div className="grid gap-1.5">
                        <Label
                            htmlFor="email"
                            className="text-base font-semibold"
                        >
                            {t('auth.email_optional')}
                        </Label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            className={field}
                        />
                        <InputError message={errors.email} />
                    </div>
                    <Button type="submit" className="h-12 w-full text-lg">
                        {processing && <Spinner />}
                        {t('auth.register')}
                    </Button>
                    <p className="text-center text-base text-muted-foreground">
                        {t('auth.have_account')}{' '}
                        <TextLink href={login()}>{t('auth.login')}</TextLink>
                    </p>
                </>
            )}
        </Form>
    );
}

Register.layout = {
    title: 'auth.register_title',
    description: 'auth.register_desc',
};
