'use client';

import { useState, useEffect, useCallback } from 'react';
import { Transaction } from '@/types/database';

interface UseTransactionsOptions {
    search?: string;
    type?: string;
    categoryId?: string;
    startDate?: string;
    endDate?: string;
    limit?: number;
}

interface TransactionWithCategory extends Transaction {
    categories?: {
        id: string;
        name: string;
        type: string;
        color: string;
    };
}

export function useTransactions(options: UseTransactionsOptions = {}) {
    const [transactions, setTransactions] = useState<TransactionWithCategory[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchTransactions = useCallback(async () => {
        setLoading(true);
        setError(null);

        const params = new URLSearchParams();
        if (options.search) params.set('search', options.search);
        if (options.type && options.type !== 'all') params.set('type', options.type);
        if (options.categoryId && options.categoryId !== 'all') params.set('categoryId', options.categoryId);
        if (options.startDate) params.set('startDate', options.startDate);
        if (options.endDate) params.set('endDate', options.endDate);
        if (options.limit) params.set('limit', options.limit.toString());

        try {
            const response = await fetch(`/api/transactions?${params}`);
            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'Failed to fetch transactions');
            }

            setTransactions(result.data || []);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setLoading(false);
        }
    }, [options.search, options.type, options.categoryId, options.startDate, options.endDate, options.limit]);

    useEffect(() => {
        fetchTransactions();
    }, [fetchTransactions]);

    const createTransaction = async (data: Partial<Transaction>) => {
        const response = await fetch('/api/transactions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });

        const result = await response.json();
        if (!response.ok) throw new Error(result.error);

        setTransactions(prev => [result.data, ...prev]);
        return result.data;
    };

    const updateTransaction = async (id: string, data: Partial<Transaction>) => {
        const response = await fetch(`/api/transactions/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });

        const result = await response.json();
        if (!response.ok) throw new Error(result.error);

        setTransactions(prev =>
            prev.map(t => (t.id === id ? result.data : t))
        );
        return result.data;
    };

    const deleteTransaction = async (id: string) => {
        const response = await fetch(`/api/transactions/${id}`, {
            method: 'DELETE',
        });

        if (!response.ok) {
            const result = await response.json();
            throw new Error(result.error);
        }

        setTransactions(prev => prev.filter(t => t.id !== id));
    };

    return {
        transactions,
        loading,
        error,
        refetch: fetchTransactions,
        createTransaction,
        updateTransaction,
        deleteTransaction,
    };
}
