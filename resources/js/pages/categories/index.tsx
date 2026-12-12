import { router, useForm, usePage } from '@inertiajs/react';
import { CategoryIcon } from '@/components/category-icon';
import InputError from '@/components/input-error';
import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useT } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { index, store, update } from '@/routes/categories';
import { create as createExpense } from '@/routes/expenses';

type Category = {
    id: number;
    label: string;
    icon: string;
    is_default: boolean;
    archived: boolean;
};

export default function Categories({
    categories,
    icons,
}: {
    categories: Category[];
    icons: string[];
}) {
    const { business } = usePage().props;
    const { t } = useT();
    const id = business!.id;
    const form = useForm({ name: '', icon: 'circle' });

    return (
        <div className="space-y-5">
            <PageHeader
                title={t('categories.title')}
                back={createExpense.url(id)}
            />
            <p className="text-sm text-muted-foreground">
                {t('categories.help')}
            </p>
            <ul className="divide-y rounded-2xl border">
                {categories.map((c) => (
                    <li
                        key={c.id}
                        className={cn(
                            'flex items-center gap-3 px-3 py-2',
                            c.archived && 'opacity-50',
                        )}
                    >
                        <CategoryIcon
                            name={c.icon}
                            className="size-6 text-expense"
                        />
                        <span className="flex-1 font-semibold">
                            {c.label}
                            {c.archived && (
                                <span className="ml-2 text-xs font-normal">
                                    ({t('categories.hidden')})
                                </span>
                            )}
                        </span>
                        <button
                            type="button"
                            className="h-10 rounded-xl border px-3 text-sm"
                            onClick={() =>
                                router.put(
                                    update.url({
                                        business: id,
                                        expenseCategory: c.id,
                                    }),
                                    { archived: !c.archived },
                                    { preserveScroll: true },
                                )
                            }
                        >
                            {c.archived
                                ? t('categories.restore')
                                : t('categories.archive')}
                        </button>
                    </li>
                ))}
            </ul>
            <form
                className="space-y-3 rounded-2xl bg-muted p-4"
                onSubmit={(e) => {
                    e.preventDefault();
                    form.post(store.url(id), {
                        preserveScroll: true,
                        onSuccess: () => form.reset(),
                    });
                }}
            >
                <h2 className="font-bold">{t('categories.add')}</h2>
                <Input
                    value={form.data.name}
                    onChange={(e) => form.setData('name', e.target.value)}
                    placeholder={t('categories.name')}
                    className="h-12 bg-background text-base"
                    aria-label={t('categories.name')}
                />
                <InputError message={form.errors.name} />
                <div
                    className="flex flex-wrap gap-2"
                    role="radiogroup"
                    aria-label={t('categories.icon')}
                >
                    {icons.map((icon) => (
                        <button
                            key={icon}
                            type="button"
                            role="radio"
                            aria-checked={form.data.icon === icon}
                            aria-label={icon}
                            onClick={() => form.setData('icon', icon)}
                            className={cn(
                                'grid size-11 place-items-center rounded-xl border-2 bg-background',
                                form.data.icon === icon
                                    ? 'border-expense'
                                    : 'border-transparent',
                            )}
                        >
                            <CategoryIcon name={icon} className="size-5" />
                        </button>
                    ))}
                </div>
                <Button
                    className="h-12 w-full"
                    disabled={form.processing || !form.data.name}
                >
                    {t('categories.add')}
                </Button>
            </form>
            <a href={index.url(id)} className="sr-only">
                {t('categories.title')}
            </a>
        </div>
    );
}
