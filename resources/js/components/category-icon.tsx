import {
    Bus,
    Circle,
    Droplet,
    Ellipsis,
    Hammer,
    Package,
    Phone,
    Scissors,
    Shirt,
    Sofa,
    Sparkles,
    Store,
    Truck,
    Utensils,
    Wifi,
    Wrench,
    Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const ICONS: Record<string, LucideIcon> = {
    store: Store,
    zap: Zap,
    droplet: Droplet,
    wrench: Wrench,
    package: Package,
    hammer: Hammer,
    utensils: Utensils,
    bus: Bus,
    ellipsis: Ellipsis,
    scissors: Scissors,
    shirt: Shirt,
    sofa: Sofa,
    phone: Phone,
    wifi: Wifi,
    truck: Truck,
    sparkles: Sparkles,
    circle: Circle,
};

export function CategoryIcon({
    name,
    className,
}: {
    name: string;
    className?: string;
}) {
    const Icon = ICONS[name] ?? Circle;

    return <Icon className={className} aria-hidden />;
}
