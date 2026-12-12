import { useForm, usePage } from '@inertiajs/react';
import { Camera } from 'lucide-react';
import { useState } from 'react';
import { Field } from '@/components/field';
import { PageHeader } from '@/components/page-header';
import { StaffAvatar } from '@/components/staff-avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toLatinDigits, useT } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { index, show, store, update } from '@/routes/staff';
import type { CompensationType } from '@/types';
import { StaffLogin } from '@/components/staff-login';

type StaffForm = {
    id: number;
    name: string;
    phone: string | null;
    photo_url: string | null;
    is_owner: boolean;
    is_active: boolean;
    compensation_type: CompensationType;
    commission_percent: string;
    monthly_salary: number | '';
    daily_wage: number | '';
    joined_on: string;
    has_login: boolean;
    login_phone: string | null;
};

export default function StaffFormPage({
    staff,
    types,
}: {
    staff: StaffForm | null;
    types: CompensationType[];
}) {
    const { business, photosEnabled } = usePage().props;
    const { t } = useT();
    const id = business!.id;
    const [preview, setPreview] = useState<string | null>(
        staff?.photo_url ?? null,
    );

    const form = useForm({
        name: staff?.name ?? '',
        phone: staff?.phone ?? '',
        photo: null as File | null,
        compensation_type: (staff?.compensation_type ??
            'percentage') as CompensationType,
        commission_percent: staff?.commission_percent ?? '',
        monthly_salary: String(staff?.monthly_salary ?? ''),
        daily_wage: String(staff?.daily_wage ?? ''),
        joined_on: staff?.joined_on ?? '',
        is_active: staff?.is_active ?? true,
    });

    const type = form.data.compensation_type;
    const digits = (v: string, decimal = false) =>
        toLatinDigits(v).replace(decimal ? /[^\d.]/g : /\D/g, '');

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        form.transform((data) => ({
            ...data,
            is_active: data.is_active ? 1 : 0,
        }));
        form.post(
            staff
                ? update.url({ business: id, staff: staff.id })
                : store.url(id),
            { forceFormData: true },
        );
    };

    return (
        <div className="space-y-6">
            <form onSubmit={submit} className="space-y-5">
                <PageHeader
                    title={staff ? staff.name : t('staff.add')}
                    back={
                        staff
                            ? show.url({ business: id, staff: staff.id })
                            : index.url(id)
                    }
                />

                {photosEnabled && (
                    <label className="flex cursor-pointer items-center gap-4">
                        <StaffAvatar
                            name={form.data.name || '?'}
                            photoUrl={preview}
                            isOwner={staff?.is_owner}
                            className="size-20 text-2xl"
                        />
                        <span className="flex h-12 items-center gap-2 rounded-xl border px-4 font-semibold">
                            <Camera className="size-5" />{' '}
                            {t('staff.change_photo')}
                        </span>
                        <input
                            type="file"
                            accept="image/*"
                            className="sr-only"
                            onChange={(e) => {
                                const file = e.target.files?.[0] ?? null;
                                form.setData('photo', file);
                                setPreview(
                                    file
                                        ? URL.createObjectURL(file)
                                        : (staff?.photo_url ?? null),
                                );
                            }}
                        />
                    </label>
                )}
                {form.errors.photo && (
                    <p className="text-sm text-expense">{form.errors.photo}</p>
                )}

                <Field
                    label={t('staff.name')}
                    htmlFor="name"
                    error={form.errors.name}
                >
                    <Input
                        id="name"
                        value={form.data.name}
                        onChange={(e) => form.setData('name', e.target.value)}
                        className="h-12 text-lg"
                        required
                    />
                </Field>
                <Field
                    label={`${t('staff.phone')} ${t('common.optional')}`}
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

                {!staff?.is_owner && (
                    <>
                        <Field
                            label={t('staff.type')}
                            error={form.errors.compensation_type}
                        >
                            <div
                                role="radiogroup"
                                className="grid grid-cols-2 gap-2"
                            >
                                {types.map((ct) => (
                                    <button
                                        key={ct}
                                        type="button"
                                        role="radio"
                                        aria-checked={type === ct}
                                        onClick={() =>
                                            form.setData(
                                                'compensation_type',
                                                ct,
                                            )
                                        }
                                        className={cn(
                                            'h-14 rounded-2xl border-2 font-semibold',
                                            type === ct
                                                ? 'border-income bg-income-soft'
                                                : 'border-border',
                                        )}
                                    >
                                        {t(`enum.compensation.${ct}`)}
                                    </button>
                                ))}
                            </div>
                        </Field>
                        {(type === 'percentage' || type === 'hybrid') && (
                            <Field
                                label={t('staff.commission_percent')}
                                htmlFor="commission_percent"
                                error={form.errors.commission_percent}
                            >
                                <Input
                                    id="commission_percent"
                                    inputMode="decimal"
                                    value={form.data.commission_percent}
                                    onChange={(e) =>
                                        form.setData(
                                            'commission_percent',
                                            digits(e.target.value, true),
                                        )
                                    }
                                    className="h-12 text-lg"
                                    placeholder="40"
                                />
                            </Field>
                        )}
                        {(type === 'monthly' || type === 'hybrid') && (
                            <Field
                                label={t('staff.monthly_salary')}
                                htmlFor="monthly_salary"
                                error={form.errors.monthly_salary}
                                hint={t('staff.salary_counted')}
                            >
                                <Input
                                    id="monthly_salary"
                                    inputMode="numeric"
                                    value={form.data.monthly_salary}
                                    onChange={(e) =>
                                        form.setData(
                                            'monthly_salary',
                                            digits(e.target.value),
                                        )
                                    }
                                    className="h-12 text-lg"
                                />
                            </Field>
                        )}
                        {type === 'daily' && (
                            <Field
                                label={t('staff.daily_wage')}
                                htmlFor="daily_wage"
                                error={form.errors.daily_wage}
                            >
                                <Input
                                    id="daily_wage"
                                    inputMode="numeric"
                                    value={form.data.daily_wage}
                                    onChange={(e) =>
                                        form.setData(
                                            'daily_wage',
                                            digits(e.target.value),
                                        )
                                    }
                                    className="h-12 text-lg"
                                />
                            </Field>
                        )}
                        <Field
                            label={t('staff.joined_on')}
                            htmlFor="joined_on"
                            error={form.errors.joined_on}
                            hint={t('staff.joined_help')}
                        >
                            <Input
                                id="joined_on"
                                type="date"
                                value={form.data.joined_on}
                                onChange={(e) =>
                                    form.setData('joined_on', e.target.value)
                                }
                                className="h-12 text-lg"
                            />
                        </Field>
                        {staff && (
                            <label className="flex items-center justify-between rounded-2xl border p-4">
                                <span>
                                    <span className="block font-semibold">
                                        {form.data.is_active
                                            ? t('staff.active')
                                            : t('staff.inactive')}
                                    </span>
                                    <span className="text-sm text-muted-foreground">
                                        {t('staff.inactive_help')}
                                    </span>
                                </span>
                                <input
                                    type="checkbox"
                                    className="size-6 accent-emerald-600"
                                    checked={form.data.is_active}
                                    onChange={(e) =>
                                        form.setData(
                                            'is_active',
                                            e.target.checked,
                                        )
                                    }
                                />
                            </label>
                        )}
                    </>
                )}

                <Button
                    className="h-14 w-full text-lg"
                    disabled={form.processing}
                >
                    {form.processing ? t('common.saving') : t('common.save')}
                </Button>
            </form>

            {staff && !staff.is_owner && (
                <StaffLogin
                    staffId={staff.id}
                    hasLogin={staff.has_login}
                    loginPhone={staff.login_phone}
                />
            )}
        </div>
    );
}
