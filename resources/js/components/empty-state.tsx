import type { LucideIcon } from 'lucide-react';

export function EmptyState({
    icon: Icon,
    title,
    text,
    children,
}: {
    icon: LucideIcon;
    title: string;
    text?: string;
    children?: React.ReactNode;
}) {
    return (
        <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed px-6 py-10 text-center">
            <Icon className="size-10 text-muted-foreground" aria-hidden />
            <p className="text-lg font-semibold">{title}</p>
            {text && <p className="max-w-sm text-muted-foreground">{text}</p>}
            {children}
        </div>
    );
}
