// User & Auth Types
export type UserRole = "admin" | "organizer" | "runner";

export interface User {
    id: number;
    name: string;
    email: string;
    role: UserRole;
    phone?: string;
    dob?: string;
    gender?: "male" | "female";
    created_at: string;
    updated_at: string;
}

export interface AuthResponse {
    user: User;
    token: string;
}

// Organizer Types
export interface Organizer {
    id: number;
    user_id: number;
    community_name: string;
    slug: string;
    description?: string;
    logo?: string;
    banner?: string;
    email?: string;
    phone?: string;
    website?: string;
    instagram?: string;
    facebook?: string;
    created_at: string;
    updated_at: string;
}

// Event Types
export type EventStatus = "draft" | "published" | "registration_open" | "registration_closed" | "ongoing" | "completed" | "cancelled";

export interface Event {
    id: number;
    organizer_id: number;
    name: string;
    slug: string;
    description?: string;
    banner?: string;
    event_date: string;
    event_time?: string;
    location: string;
    status: EventStatus;
    terms?: string;
    technical_info?: string;
    organizer?: Organizer;
    categories?: EventCategory[];
    created_at: string;
    updated_at: string;
}

// Event Category Types
export interface EventCategory {
    id: number;
    event_id: number;
    name: string;
    quota: number;
    price: number;
    description?: string;
    registered_count?: number;
}

// Registration Types
export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

export interface Registration {
    id: number;
    event_id: number;
    user_id: number;
    category_id: number;
    bib_number?: string;
    payment_status: PaymentStatus;
    jersey_size?: string;
    emergency_contact_name?: string;
    emergency_contact_phone?: string;
    user?: User;
    event?: Event;
    category?: EventCategory;
    created_at: string;
    updated_at: string;
}

// Check-in Types
export interface CheckIn {
    id: number;
    registration_id: number;
    checked_at: string;
}

// Finish Time Types
export type FinishStatus = "finish" | "dnf";

export interface FinishTime {
    id: number;
    registration_id: number;
    finish_time: string;
    status: FinishStatus;
}

// Wallet & Transaction Types
export type TransactionType = "credit" | "debit";
export type WithdrawalStatus = "pending" | "approved" | "rejected" | "completed";

export interface Wallet {
    id: number;
    organizer_id: number;
    balance: number;
}

export interface Transaction {
    id: number;
    wallet_id: number;
    type: TransactionType;
    amount: number;
    description: string;
    reference?: string;
    created_at: string;
}

export interface Withdrawal {
    id: number;
    wallet_id: number;
    amount: number;
    status: WithdrawalStatus;
    bank_name?: string;
    bank_account_number?: string;
    bank_account_name?: string;
    admin_note?: string;
    created_at: string;
}

// Payment Types
export type PaymentMethod = "bank_transfer" | "ewallet" | "qris";

export interface Payment {
    id: number;
    registration_id: number;
    amount: number;
    method?: PaymentMethod;
    status: PaymentStatus;
    gateway_reference?: string;
    created_at: string;
}
