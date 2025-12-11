import { Transaction, Category, BankAccount, Stats, ChartDataPoint, CategoryBreakdown, User } from '@/types';

// Categories
export const categories: Category[] = [
    // Income Categories
    { id: 'cat-1', name: 'Sales Revenue', type: 'income', isTaxDeductible: false, isSystem: true, color: '#10B981' },
    { id: 'cat-2', name: 'Consulting', type: 'income', isTaxDeductible: false, isSystem: true, color: '#059669' },
    { id: 'cat-3', name: 'Freelance', type: 'income', isTaxDeductible: false, isSystem: true, color: '#047857' },
    { id: 'cat-4', name: 'Interest Income', type: 'income', isTaxDeductible: false, isSystem: true, color: '#065F46' },
    { id: 'cat-5', name: 'Other Income', type: 'income', isTaxDeductible: false, isSystem: true, color: '#064E3B' },

    // Expense Categories
    { id: 'cat-6', name: 'Office Supplies', type: 'expense', isTaxDeductible: true, isSystem: true, color: '#EF4444' },
    { id: 'cat-7', name: 'Software & Tools', type: 'expense', isTaxDeductible: true, isSystem: true, color: '#F97316' },
    { id: 'cat-8', name: 'Travel', type: 'expense', isTaxDeductible: true, isSystem: true, color: '#F59E0B' },
    { id: 'cat-9', name: 'Meals & Entertainment', type: 'expense', isTaxDeductible: true, isSystem: true, color: '#EAB308' },
    { id: 'cat-10', name: 'Marketing', type: 'expense', isTaxDeductible: true, isSystem: true, color: '#84CC16' },
    { id: 'cat-11', name: 'Professional Services', type: 'expense', isTaxDeductible: true, isSystem: true, color: '#22C55E' },
    { id: 'cat-12', name: 'Rent & Utilities', type: 'expense', isTaxDeductible: true, isSystem: true, color: '#14B8A6' },
    { id: 'cat-13', name: 'Insurance', type: 'expense', isTaxDeductible: true, isSystem: true, color: '#06B6D4' },
    { id: 'cat-14', name: 'Equipment', type: 'expense', isTaxDeductible: true, isSystem: true, color: '#0EA5E9' },
    { id: 'cat-15', name: 'Payroll', type: 'expense', isTaxDeductible: true, isSystem: true, color: '#6366F1' },
    { id: 'cat-16', name: 'Bank Fees', type: 'expense', isTaxDeductible: true, isSystem: true, color: '#8B5CF6' },
    { id: 'cat-17', name: 'Miscellaneous', type: 'expense', isTaxDeductible: false, isSystem: true, color: '#A855F7' },
];

// Transactions (50+ sample entries)
export const transactions: Transaction[] = [
    { id: 'txn-1', date: '2024-12-08', description: 'Client Payment - ABC Corp', amount: 5500, type: 'income', category: 'Consulting', categoryId: 'cat-2', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-2', date: '2024-12-07', description: 'AWS Monthly Subscription', amount: 254.32, type: 'expense', category: 'Software & Tools', categoryId: 'cat-7', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-3', date: '2024-12-07', description: 'Office Depot - Supplies', amount: 89.99, type: 'expense', category: 'Office Supplies', categoryId: 'cat-6', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-4', date: '2024-12-06', description: 'Freelance Project - Website', amount: 2800, type: 'income', category: 'Freelance', categoryId: 'cat-3', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-5', date: '2024-12-06', description: 'Zoom Pro Subscription', amount: 15.99, type: 'expense', category: 'Software & Tools', categoryId: 'cat-7', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-6', date: '2024-12-05', description: 'Client Lunch - XYZ Inc', amount: 87.50, type: 'expense', category: 'Meals & Entertainment', categoryId: 'cat-9', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-7', date: '2024-12-05', description: 'Product Sales - Online Store', amount: 1250, type: 'income', category: 'Sales Revenue', categoryId: 'cat-1', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-8', date: '2024-12-04', description: 'Google Workspace', amount: 18, type: 'expense', category: 'Software & Tools', categoryId: 'cat-7', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-9', date: '2024-12-04', description: 'Facebook Ads', amount: 350, type: 'expense', category: 'Marketing', categoryId: 'cat-10', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-10', date: '2024-12-03', description: 'Consulting Fee - DEF Ltd', amount: 3200, type: 'income', category: 'Consulting', categoryId: 'cat-2', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-11', date: '2024-12-03', description: 'Uber - Client Meeting', amount: 34.50, type: 'expense', category: 'Travel', categoryId: 'cat-8', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-12', date: '2024-12-02', description: 'Monthly Rent', amount: 2500, type: 'expense', category: 'Rent & Utilities', categoryId: 'cat-12', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-13', date: '2024-12-02', description: 'Electric Bill', amount: 145.80, type: 'expense', category: 'Rent & Utilities', categoryId: 'cat-12', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-14', date: '2024-12-01', description: 'Product Sales - Retail', amount: 890, type: 'income', category: 'Sales Revenue', categoryId: 'cat-1', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-15', date: '2024-12-01', description: 'Accountant Fee', amount: 450, type: 'expense', category: 'Professional Services', categoryId: 'cat-11', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-16', date: '2024-11-30', description: 'Interest Income', amount: 12.50, type: 'income', category: 'Interest Income', categoryId: 'cat-4', source: 'bank', bankAccount: 'Chase Savings' },
    { id: 'txn-17', date: '2024-11-29', description: 'LinkedIn Premium', amount: 59.99, type: 'expense', category: 'Marketing', categoryId: 'cat-10', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-18', date: '2024-11-28', description: 'Client Payment - GHI Corp', amount: 4200, type: 'income', category: 'Consulting', categoryId: 'cat-2', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-19', date: '2024-11-27', description: 'Business Insurance', amount: 380, type: 'expense', category: 'Insurance', categoryId: 'cat-13', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-20', date: '2024-11-26', description: 'Staples - Printer Ink', amount: 65.99, type: 'expense', category: 'Office Supplies', categoryId: 'cat-6', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-21', date: '2024-11-25', description: 'Freelance - Logo Design', amount: 750, type: 'income', category: 'Freelance', categoryId: 'cat-3', source: 'manual', notes: 'Quick turnaround project' },
    { id: 'txn-22', date: '2024-11-24', description: 'Slack Business+', amount: 12.50, type: 'expense', category: 'Software & Tools', categoryId: 'cat-7', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-23', date: '2024-11-23', description: 'Product Sales', amount: 1680, type: 'income', category: 'Sales Revenue', categoryId: 'cat-1', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-24', date: '2024-11-22', description: 'Flight - Conference', amount: 425, type: 'expense', category: 'Travel', categoryId: 'cat-8', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-25', date: '2024-11-21', description: 'Hotel - Conference', amount: 289, type: 'expense', category: 'Travel', categoryId: 'cat-8', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-26', date: '2024-11-20', description: 'Conference Registration', amount: 199, type: 'expense', category: 'Professional Services', categoryId: 'cat-11', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-27', date: '2024-11-19', description: 'Consulting - JKL Inc', amount: 6000, type: 'income', category: 'Consulting', categoryId: 'cat-2', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-28', date: '2024-11-18', description: 'Adobe Creative Cloud', amount: 54.99, type: 'expense', category: 'Software & Tools', categoryId: 'cat-7', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-29', date: '2024-11-17', description: 'Team Lunch', amount: 156.80, type: 'expense', category: 'Meals & Entertainment', categoryId: 'cat-9', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-30', date: '2024-11-16', description: 'New Laptop', amount: 1899, type: 'expense', category: 'Equipment', categoryId: 'cat-14', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-31', date: '2024-11-15', description: 'Product Sales', amount: 2340, type: 'income', category: 'Sales Revenue', categoryId: 'cat-1', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-32', date: '2024-11-14', description: 'Bank Wire Fee', amount: 25, type: 'expense', category: 'Bank Fees', categoryId: 'cat-16', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-33', date: '2024-11-13', description: 'Contractor Payment', amount: 1500, type: 'expense', category: 'Payroll', categoryId: 'cat-15', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-34', date: '2024-11-12', description: 'Online Course Sales', amount: 499, type: 'income', category: 'Sales Revenue', categoryId: 'cat-1', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-35', date: '2024-11-11', description: 'Notion Team', amount: 8, type: 'expense', category: 'Software & Tools', categoryId: 'cat-7', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-36', date: '2024-11-10', description: 'Google Ads', amount: 500, type: 'expense', category: 'Marketing', categoryId: 'cat-10', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-37', date: '2024-11-09', description: 'Client Retainer - MNO Co', amount: 3500, type: 'income', category: 'Consulting', categoryId: 'cat-2', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-38', date: '2024-11-08', description: 'Office Cleaning Service', amount: 150, type: 'expense', category: 'Miscellaneous', categoryId: 'cat-17', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-39', date: '2024-11-07', description: 'Freelance - App UI', amount: 1800, type: 'income', category: 'Freelance', categoryId: 'cat-3', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-40', date: '2024-11-06', description: 'Internet Bill', amount: 89.99, type: 'expense', category: 'Rent & Utilities', categoryId: 'cat-12', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-41', date: '2024-11-05', description: 'Client Dinner', amount: 234.50, type: 'expense', category: 'Meals & Entertainment', categoryId: 'cat-9', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-42', date: '2024-11-04', description: 'Sales Revenue', amount: 1890, type: 'income', category: 'Sales Revenue', categoryId: 'cat-1', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-43', date: '2024-11-03', description: 'Figma Team', amount: 15, type: 'expense', category: 'Software & Tools', categoryId: 'cat-7', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-44', date: '2024-11-02', description: 'Consulting - PQR Ltd', amount: 4800, type: 'income', category: 'Consulting', categoryId: 'cat-2', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-45', date: '2024-11-01', description: 'Monthly Rent', amount: 2500, type: 'expense', category: 'Rent & Utilities', categoryId: 'cat-12', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-46', date: '2024-10-31', description: 'Interest Income', amount: 11.25, type: 'income', category: 'Interest Income', categoryId: 'cat-4', source: 'bank', bankAccount: 'Chase Savings' },
    { id: 'txn-47', date: '2024-10-30', description: 'Domain Renewal', amount: 14.99, type: 'expense', category: 'Software & Tools', categoryId: 'cat-7', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-48', date: '2024-10-29', description: 'Freelance Project', amount: 2200, type: 'income', category: 'Freelance', categoryId: 'cat-3', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-49', date: '2024-10-28', description: 'Uber Business', amount: 45.80, type: 'expense', category: 'Travel', categoryId: 'cat-8', source: 'bank', bankAccount: 'Chase Business' },
    { id: 'txn-50', date: '2024-10-27', description: 'Product Sales', amount: 1560, type: 'income', category: 'Sales Revenue', categoryId: 'cat-1', source: 'bank', bankAccount: 'Chase Business' },
];

// Bank Accounts
export const bankAccounts: BankAccount[] = [
    { id: 'bank-1', name: 'Chase Business Checking', type: 'checking', balance: 45678.90, lastSynced: '2024-12-08T14:30:00', institution: 'Chase', isActive: true },
    { id: 'bank-2', name: 'Chase Savings', type: 'savings', balance: 25000, lastSynced: '2024-12-08T14:30:00', institution: 'Chase', isActive: true },
    { id: 'bank-3', name: 'American Express', type: 'credit', balance: -1234.56, lastSynced: '2024-12-08T14:30:00', institution: 'American Express', isActive: true },
];

// Dashboard Stats
export const dashboardStats: Stats = {
    cashBalance: 69444.34,
    monthlyIncome: 18502.50,
    monthlyExpenses: 7834.38,
    netProfit: 10668.12,
    cashBalanceChange: 8.5,
    incomeChange: 12.3,
    expenseChange: -5.2,
    profitChange: 15.8,
};

// Chart Data (6 months)
export const incomeExpenseChartData: ChartDataPoint[] = [
    { month: 'Jul', income: 14500, expenses: 8200 },
    { month: 'Aug', income: 16800, expenses: 9100 },
    { month: 'Sep', income: 15200, expenses: 7800 },
    { month: 'Oct', income: 19500, expenses: 8900 },
    { month: 'Nov', income: 21200, expenses: 9500 },
    { month: 'Dec', income: 18502, expenses: 7834 },
];

// Category Breakdown
export const categoryBreakdown: CategoryBreakdown[] = [
    { name: 'Software & Tools', value: 1540, color: '#F97316', percentage: 19.7 },
    { name: 'Rent & Utilities', value: 5235, color: '#14B8A6', percentage: 66.8 },
    { name: 'Marketing', value: 910, color: '#84CC16', percentage: 11.6 },
    { name: 'Travel', value: 794, color: '#F59E0B', percentage: 10.1 },
    { name: 'Meals & Entertainment', value: 479, color: '#EAB308', percentage: 6.1 },
    { name: 'Other', value: 876, color: '#6366F1', percentage: 11.2 },
];

// User Profile
export const currentUser: User = {
    id: 'user-1',
    email: 'mark@mjbookkeeping.com',
    name: 'Mark Johnson',
    businessName: 'MJ Consulting LLC',
    businessEin: '12-3456789',
    fiscalYearStart: 'January',
    dateFormat: 'MM/DD/YYYY',
    numberFormat: 'en-US',
};

// Helper functions
export const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(amount);
};

export const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    });
};

export const getIncomeCategories = () => categories.filter(c => c.type === 'income');
export const getExpenseCategories = () => categories.filter(c => c.type === 'expense');
