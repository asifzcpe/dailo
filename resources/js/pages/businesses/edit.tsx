import { useForm } from '@inertiajs/react';
import { Field } from '@/components/field';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useT } from '@/lib/i18n';
import { dashboard } from '@/routes';
import { update } from '@/routes/businesses';
import { BusinessTypePicker } from './create';

export default function EditBusiness({
    business,
    types,
}: {
    business: { id: number; name: string; type: string };
    types: string[];
}) {
    const { t } = useT();
    const form = useForm({ name: business.name, type: business.type });

    return (
        <div>
            <PageHeader
                title={t('business.settings_title')}
                back={dashboard.url(business.id)}
            />
            <form
                className="space-y-6"
                onSubmit={(e) => {
                    e.preventDefault();
                    form.put(update.url(business.id));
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
                        className="h-12 text-lg"
                    />
                </Field>
                <Field label={t('business.type')} error={form.errors.type}>
                    <BusinessTypePicker
                        types={types}
                        value={form.data.type}
                        onChange={(v) => form.setData('type', v)}
                    />
                </Field>
                <Button
                    className="h-12 w-full text-lg"
                    disabled={form.processing}
                >
                    {t('common.save')}
                </Button>
            </form>
        </div>
    );
}
