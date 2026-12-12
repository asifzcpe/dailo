import { router } from '@inertiajs/react';
import { useState } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { useT } from '@/lib/i18n';

/**
 * Cancel (void) a money entry. The entry stays in history; a reason is required on closed days.
 */
export function VoidDialog({
    open,
    onOpenChange,
    url,
    needsReason,
}: {
    open: boolean;
    onOpenChange: (o: boolean) => void;
    url: string;
    needsReason: boolean;
}) {
    const { t } = useT();
    const [reason, setReason] = useState('');
    const [error, setError] = useState<string>();
    const [busy, setBusy] = useState(false);

    const submit = () => {
        setBusy(true);
        router.post(
            url,
            { reason },
            {
                preserveScroll: true,
                onError: (e) =>
                    setError(e.reason ?? e.date ?? Object.values(e)[0]),
                onSuccess: () => {
                    setReason('');
                    onOpenChange(false);
                },
                onFinish: () => setBusy(false),
            },
        );
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{t('transactions.void_title')}</DialogTitle>
                    <DialogDescription>
                        {t('transactions.void_help')}
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-1.5">
                    <label htmlFor="void-reason" className="font-semibold">
                        {t('common.reason')}{' '}
                        {!needsReason && t('common.optional')}
                    </label>
                    <Input
                        id="void-reason"
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        placeholder={t('common.reason_placeholder')}
                        className="h-12 text-base"
                    />
                    <InputError message={error} />
                </div>
                <DialogFooter className="gap-2">
                    <Button
                        variant="outline"
                        className="h-12"
                        onClick={() => onOpenChange(false)}
                    >
                        {t('common.cancel')}
                    </Button>
                    <Button
                        variant="destructive"
                        className="h-12"
                        disabled={busy || (needsReason && reason.trim() === '')}
                        onClick={submit}
                    >
                        {t('common.void')}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

export function ReasonField({
    value,
    onChange,
    error,
}: {
    value: string;
    onChange: (v: string) => void;
    error?: string;
}) {
    const { t } = useT();

    return (
        <div className="grid gap-1.5 rounded-2xl border border-owed bg-owed-soft p-3">
            <label htmlFor="reason" className="font-semibold">
                {t('closing.day_closed_banner')}
            </label>
            <Input
                id="reason"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={t('common.reason_placeholder')}
                className="h-12 bg-background text-base"
            />
            <InputError message={error} />
        </div>
    );
}
