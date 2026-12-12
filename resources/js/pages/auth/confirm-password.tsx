import { Form } from '@inertiajs/react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { useT } from '@/lib/i18n';
import { store } from '@/routes/password/confirm';

export default function ConfirmPassword() {
    const { t } = useT();

    return (
        <Form {...store.form()} resetOnSuccess={['password']}>
            {({ processing, errors }) => (
                <div className="grid gap-5">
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
                            autoComplete="current-password"
                            autoFocus
                            className="h-12 text-lg"
                        />
                        <InputError message={errors.password} />
                    </div>
                    <Button
                        className="h-12 w-full text-lg"
                        disabled={processing}
                    >
                        {processing && <Spinner />}
                        {t('common.confirm')}
                    </Button>
                </div>
            )}
        </Form>
    );
}

ConfirmPassword.layout = {
    title: 'auth.confirm_title',
    description: 'auth.confirm_desc',
};
