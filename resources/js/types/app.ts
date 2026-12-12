export type Method = 'cash' | 'bkash' | 'nagad' | 'bank' | 'other';
export const METHODS: Method[] = ['cash', 'bkash', 'nagad', 'bank', 'other'];

export type CompensationType =
    | 'percentage'
    | 'monthly'
    | 'daily'
    | 'hybrid'
    | 'owner';

export type CurrentBusiness = {
    id: number;
    name: string;
    type: string;
    role: 'owner' | 'staff';
    staff_id: number | null;
};

export type BusinessLink = {
    id: number;
    name: string;
    role: 'owner' | 'staff';
};

export type StaffLite = {
    id: number;
    name: string;
    photo_url: string | null;
    is_owner: boolean;
};

export type FeedRow = {
    id: number;
    kind: 'income' | 'expense' | 'payment' | 'owner';
    date: string;
    amount: number;
    payment_method: Method;
    title: string;
    note: string | null;
    staff_id: number | null;
    voided: boolean;
    void_reason: string | null;
    is_correction: boolean;
};

export type StaffDayRow = {
    income: number;
    commission: number;
    wage: number;
    entries: number;
};

export type DaySummary = {
    date: string;
    income: number;
    commission: number;
    wages: number;
    staff_earned: number;
    expenses: number;
    staff_paid: number;
    remaining: number;
    income_by_method: Record<Method, number>;
    expense_by_method: Record<Method, number>;
    by_staff: Record<number, StaffDayRow>;
    cash: Record<Method, number>;
};

export type Debts = { outstanding: number; advances: number };

export type Balance = {
    commission: number;
    salary: number;
    wage: number;
    earned: number;
    paid: number;
    balance: number;
};
