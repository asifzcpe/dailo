import { Form } from '@inertiajs/react';
import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { useT } from '@/lib/i18n';
import { login } from '@/routes';
import { email } from '@/routes/password';

export default function ForgotPassword({ status }: { status?: string }) {
    const { t } = useT();

    return (
        <div className="flex flex-col gap-5">
            {status && (
                <p className="rounded-xl bg-income-soft p-3 text-center font-medium text-income">
                    {status}
                </p>
            )}
            <Form {...email.form()} className="flex flex-col gap-5">
                {({ processing, errors }) => (
                    <>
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
                                autoComplete="off"
                                autoFocus
                                className="h-12 text-lg"
                            />
                            <InputError message={errors.email} />
                        </div>
                        <Button
                            className="h-12 w-full text-lg"
                            disabled={processing}
                        >
                            {processing && <Spinner />}
                            {t('auth.send_link')}
                        </Button>
                    </>
                )}
            </Form>
            <TextLink href={login()} className="text-center">
                {t('auth.login')}
            </TextLink>
        </div>
    );
}

ForgotPassword.layout = {
    title: 'auth.reset_title',
    description: 'auth.reset_desc',
};
