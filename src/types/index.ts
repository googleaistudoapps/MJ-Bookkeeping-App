export interface Transaction {
    id: string;
    date: string;
    description: string;
    amount: number;
    type: 'income' | 'expense';
    category: string;
    categoryId: string;
    notes?: string;
    source: 'manual' | 'bank';
    bankAccount?: string;
}

export interface Category {
    id: string;
    name: string;
    type: 'income' | 'expense';
    isTaxDeductible: boolean;
    isSystem: boolean;
    color: string;
}

export interface BankAccount {
    id: string;
    name: string;
    type: 'checking' | 'savings' | 'credit';
    balance: number;
    lastSynced: string;
    institution: string;
    isActive: boolean;
}

export interface Stats {
    cashBalance: number;
    monthlyIncome: number;
    monthlyExpenses: number;
    netProfit: number;
    cashBalanceChange: number;
    incomeChange: number;
    expenseChange: number;
    profitChange: number;
}

export interface ChartDataPoint {
    month: string;
    income: number;
    expenses: number;
}

export interface CategoryBreakdown {
    name: string;
    value: number;
    color: string;
    percentage: number;
}

export interface User {
    id: string;
    email: string;
    name: string;
    businessName?: string;
    businessEin?: string;
    fiscalYearStart: string;
    dateFormat: 'MM/DD/YYYY' | 'DD/MM/YYYY' | 'YYYY-MM-DD';
    numberFormat: 'en-US' | 'en-GB' | 'de-DE';
}
