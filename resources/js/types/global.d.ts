import type { BusinessLink, CurrentBusiness } from '@/types/app';
import type { Auth, Locale } from '@/types/auth';

declare module 'react' {
    interface InputHTMLAttributes<T> {
        passwordrules?: string;
    }
}

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            photosEnabled: boolean;
            locale: Locale;
            translations: Record<string, unknown>;
            auth: Auth;
            business: CurrentBusiness | null;
            businesses: BusinessLink[];
            [key: string]: unknown;
        };
    }
}
