'use client';

import { useState, useEffect, useCallback } from 'react';
import { Category } from '@/types/database';

export function useCategories() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchCategories = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const response = await fetch('/api/categories');
            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'Failed to fetch categories');
            }

            setCategories(result.data || []);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);

    const createCategory = async (data: Partial<Category>) => {
        const response = await fetch('/api/categories', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });

        const result = await response.json();
        if (!response.ok) throw new Error(result.error);

        setCategories(prev => [...prev, result.data]);
        return result.data;
    };

    const updateCategory = async (id: string, data: Partial<Category>) => {
        const response = await fetch(`/api/categories/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });

        const result = await response.json();
        if (!response.ok) throw new Error(result.error);

        setCategories(prev =>
            prev.map(c => (c.id === id ? result.data : c))
        );
        return result.data;
    };

    const deleteCategory = async (id: string) => {
        const response = await fetch(`/api/categories/${id}`, {
            method: 'DELETE',
        });

        if (!response.ok) {
            const result = await response.json();
            throw new Error(result.error);
        }

        setCategories(prev => prev.filter(c => c.id !== id));
    };

    const incomeCategories = categories.filter(c => c.type === 'income');
    const expenseCategories = categories.filter(c => c.type === 'expense');

    return {
        categories,
        incomeCategories,
        expenseCategories,
        loading,
        error,
        refetch: fetchCategories,
        createCategory,
        updateCategory,
        deleteCategory,
    };
}
