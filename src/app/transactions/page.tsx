'use client';

import { useState, useMemo } from 'react';
import { Plus, Download } from 'lucide-react';
import { DashboardLayout } from '@/components/common';
import { Button } from '@/components/ui';
import { TransactionFilters, TransactionList, TransactionModal } from '@/components/transactions';
import { transactions as mockTransactions, categories } from '@/lib/mockData';
import { Transaction } from '@/types';

export default function TransactionsPage() {
    const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
    const [searchQuery, setSearchQuery] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('all');
    const [typeFilter, setTypeFilter] = useState('all');
    const [dateRange, setDateRange] = useState('all');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

    // Filter transactions
    const filteredTransactions = useMemo(() => {
        return transactions.filter((txn) => {
            // Search filter
            if (searchQuery && !txn.description.toLowerCase().includes(searchQuery.toLowerCase())) {
                return false;
            }
            // Type filter
            if (typeFilter !== 'all' && txn.type !== typeFilter) {
                return false;
            }
            // Category filter
            if (categoryFilter !== 'all' && txn.categoryId !== categoryFilter) {
                return false;
            }
            // Date filter (simplified for demo)
            if (dateRange !== 'all') {
                const txnDate = new Date(txn.date);
                const now = new Date();
                let startDate = new Date();

                switch (dateRange) {
                    case '7days':
                        startDate.setDate(now.getDate() - 7);
                        break;
                    case '30days':
                        startDate.setDate(now.getDate() - 30);
                        break;
                    case '90days':
                        startDate.setDate(now.getDate() - 90);
                        break;
                    case 'thisMonth':
                        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
                        break;
                    case 'lastMonth':
                        startDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
                        const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
                        if (txnDate > endOfLastMonth) return false;
                        break;
                }
                if (txnDate < startDate) return false;
            }
            return true;
        });
    }, [transactions, searchQuery, categoryFilter, typeFilter, dateRange]);

    const handleClearFilters = () => {
        setSearchQuery('');
        setCategoryFilter('all');
        setTypeFilter('all');
        setDateRange('all');
    };

    const handleEdit = (transaction: Transaction) => {
        setEditingTransaction(transaction);
        setIsModalOpen(true);
    };

    const handleDelete = (id: string) => {
        if (confirm('Are you sure you want to delete this transaction?')) {
            setTransactions(transactions.filter(t => t.id !== id));
        }
    };

    const handleSave = (data: Partial<Transaction>) => {
        if (editingTransaction) {
            // Update existing
            setTransactions(transactions.map(t =>
                t.id === editingTransaction.id ? { ...t, ...data } : t
            ));
        } else {
            // Add new
            const newTransaction: Transaction = {
                id: `txn-${Date.now()}`,
                date: data.date || new Date().toISOString().split('T')[0],
                description: data.description || '',
                amount: data.amount || 0,
                type: data.type || 'expense',
                category: data.category || '',
                categoryId: data.categoryId || '',
                notes: data.notes,
                source: 'manual',
            };
            setTransactions([newTransaction, ...transactions]);
        }
        setEditingTransaction(null);
    };

    const openAddModal = () => {
        setEditingTransaction(null);
        setIsModalOpen(true);
    };

    // Calculate summary stats
    const totalIncome = filteredTransactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = filteredTransactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

    return (
        <DashboardLayout>
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Transactions</h1>
                    <p className="text-gray-500 mt-1">
                        Showing {filteredTransactions.length} of {transactions.length} transactions
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" size="md">
                        <Download size={18} />
                        Export
                    </Button>
                    <Button variant="primary" size="md" onClick={openAddModal}>
                        <Plus size={18} />
                        Add Transaction
                    </Button>
                </div>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="bg-white rounded-card shadow-card p-4">
                    <p className="text-sm text-gray-500">Total Income</p>
                    <p className="text-xl font-bold text-green-600">
                        +${totalIncome.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </p>
                </div>
                <div className="bg-white rounded-card shadow-card p-4">
                    <p className="text-sm text-gray-500">Total Expenses</p>
                    <p className="text-xl font-bold text-gray-900">
                        -${totalExpenses.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </p>
                </div>
                <div className="bg-white rounded-card shadow-card p-4">
                    <p className="text-sm text-gray-500">Net</p>
                    <p className={`text-xl font-bold ${totalIncome - totalExpenses >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        ${(totalIncome - totalExpenses).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </p>
                </div>
            </div>

            {/* Filters */}
            <TransactionFilters
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                categoryFilter={categoryFilter}
                setCategoryFilter={setCategoryFilter}
                typeFilter={typeFilter}
                setTypeFilter={setTypeFilter}
                dateRange={dateRange}
                setDateRange={setDateRange}
                onClearFilters={handleClearFilters}
            />

            {/* Transaction List */}
            <TransactionList
                transactions={filteredTransactions}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            {/* Add/Edit Modal */}
            <TransactionModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingTransaction(null);
                }}
                transaction={editingTransaction}
                onSave={handleSave}
            />
        </DashboardLayout>
    );
}
