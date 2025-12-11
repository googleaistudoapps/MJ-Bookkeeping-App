export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[];

export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string;
                    email: string;
                    name: string | null;
                    business_name: string | null;
                    business_ein: string | null;
                    fiscal_year_start: string;
                    date_format: string;
                    number_format: string;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id: string;
                    email: string;
                    name?: string | null;
                    business_name?: string | null;
                    business_ein?: string | null;
                    fiscal_year_start?: string;
                    date_format?: string;
                    number_format?: string;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    id?: string;
                    email?: string;
                    name?: string | null;
                    business_name?: string | null;
                    business_ein?: string | null;
                    fiscal_year_start?: string;
                    date_format?: string;
                    number_format?: string;
                    updated_at?: string;
                };
            };
            categories: {
                Row: {
                    id: string;
                    user_id: string;
                    name: string;
                    type: 'income' | 'expense';
                    is_tax_deductible: boolean;
                    is_system: boolean;
                    color: string;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    name: string;
                    type: 'income' | 'expense';
                    is_tax_deductible?: boolean;
                    is_system?: boolean;
                    color?: string;
                    created_at?: string;
                };
                Update: {
                    name?: string;
                    type?: 'income' | 'expense';
                    is_tax_deductible?: boolean;
                    color?: string;
                };
            };
            bank_accounts: {
                Row: {
                    id: string;
                    user_id: string;
                    name: string;
                    institution: string | null;
                    type: 'checking' | 'savings' | 'credit';
                    balance: number;
                    last_synced_at: string | null;
                    is_active: boolean;
                    plaid_access_token: string | null;
                    plaid_item_id: string | null;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    name: string;
                    institution?: string | null;
                    type: 'checking' | 'savings' | 'credit';
                    balance?: number;
                    last_synced_at?: string | null;
                    is_active?: boolean;
                    plaid_access_token?: string | null;
                    plaid_item_id?: string | null;
                    created_at?: string;
                };
                Update: {
                    name?: string;
                    institution?: string | null;
                    type?: 'checking' | 'savings' | 'credit';
                    balance?: number;
                    last_synced_at?: string | null;
                    is_active?: boolean;
                };
            };
            transactions: {
                Row: {
                    id: string;
                    user_id: string;
                    bank_account_id: string | null;
                    category_id: string | null;
                    date: string;
                    amount: number;
                    description: string;
                    type: 'income' | 'expense';
                    notes: string | null;
                    source: 'manual' | 'bank';
                    plaid_transaction_id: string | null;
                    created_at: string;
                    deleted_at: string | null;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    bank_account_id?: string | null;
                    category_id?: string | null;
                    date: string;
                    amount: number;
                    description: string;
                    type: 'income' | 'expense';
                    notes?: string | null;
                    source?: 'manual' | 'bank';
                    plaid_transaction_id?: string | null;
                    created_at?: string;
                    deleted_at?: string | null;
                };
                Update: {
                    bank_account_id?: string | null;
                    category_id?: string | null;
                    date?: string;
                    amount?: number;
                    description?: string;
                    type?: 'income' | 'expense';
                    notes?: string | null;
                    deleted_at?: string | null;
                };
            };
        };
    };
}

// Helper types for easier use
export type Profile = Database['public']['Tables']['profiles']['Row'];
export type Category = Database['public']['Tables']['categories']['Row'];
export type BankAccount = Database['public']['Tables']['bank_accounts']['Row'];
export type Transaction = Database['public']['Tables']['transactions']['Row'];

export type CategoryInsert = Database['public']['Tables']['categories']['Insert'];
export type TransactionInsert = Database['public']['Tables']['transactions']['Insert'];
export type BankAccountInsert = Database['public']['Tables']['bank_accounts']['Insert'];
