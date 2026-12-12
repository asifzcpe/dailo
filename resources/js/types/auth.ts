export type User = {
    id: number;
    name: string;
    phone: string;
    email: string | null;
    locale: Locale;
};

export type Auth = {
    user: User | null;
};

export type Locale = 'bn' | 'en';
