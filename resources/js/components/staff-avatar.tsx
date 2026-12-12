import { cn } from '@/lib/utils';

/** First visible letter, keeping Bangla conjuncts and vowel signs together. */
function initial(name: string): string {
    const first = new Intl.Segmenter()
        .segment(name.trim())
        [Symbol.iterator]()
        .next();

    return first.done ? '?' : first.value.segment;
}

function hash(name: string): number {
    let sum = 0;

    for (let i = 0; i < name.length; i++) {
        sum += name.charCodeAt(i);
    }

    return sum;
}

const COLORS = [
    'bg-violet-600',
    'bg-sky-600',
    'bg-amber-600',
    'bg-rose-600',
    'bg-teal-600',
    'bg-indigo-600',
    'bg-lime-700',
    'bg-fuchsia-600',
];

export function StaffAvatar({
    name,
    photoUrl,
    isOwner = false,
    className,
}: {
    name: string;
    photoUrl: string | null;
    isOwner?: boolean;
    className?: string;
}) {
    if (photoUrl) {
        return (
            <img
                src={photoUrl}
                alt=""
                loading="lazy"
                className={cn(
                    'size-12 shrink-0 rounded-full object-cover',
                    className,
                )}
            />
        );
    }

    const color = isOwner
        ? 'bg-neutral-800'
        : COLORS[hash(name) % COLORS.length];

    return (
        <span
            aria-hidden
            className={cn(
                'grid size-12 shrink-0 place-items-center rounded-full text-lg font-bold text-white',
                color,
                className,
            )}
        >
            {initial(name)}
        </span>
    );
}
