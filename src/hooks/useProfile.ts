'use client';

import { useState, useEffect, useCallback } from 'react';
import { Profile, BankAccount } from '@/types/database';

export function useProfile() {
    const [profile, setProfile] = useState<Profile | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchProfile = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const response = await fetch('/api/profile');
            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'Failed to fetch profile');
            }

            setProfile(result.data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchProfile();
    }, [fetchProfile]);

    const updateProfile = async (data: Partial<Profile>) => {
        const response = await fetch('/api/profile', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });

        const result = await response.json();
        if (!response.ok) throw new Error(result.error);

        setProfile(result.data);
        return result.data;
    };

    return {
        profile,
        loading,
        error,
        refetch: fetchProfile,
        updateProfile,
    };
}

export function useBankAccounts() {
    const [bankAccounts, setBankAccounts] = useState<BankAccount[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchBankAccounts = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const response = await fetch('/api/bank-accounts');
            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'Failed to fetch bank accounts');
            }

            setBankAccounts(result.data || []);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchBankAccounts();
    }, [fetchBankAccounts]);

    const syncAccount = async (id: string) => {
        console.log('Syncing account:', id);
        try {
            // Try to sync via Plaid first
            const response = await fetch('/api/plaid/sync-transactions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ accountId: id }),
            });
            console.log('Plaid sync response status:', response.status);

            // If Plaid sync fails (e.g. not a Plaid account), fallback to updating timestamp
            if (!response.ok) {
                console.log('Plaid sync failed, falling back to basic update');
                await fetch(`/api/bank-accounts/${id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ last_synced_at: new Date().toISOString() }),
                });
            }

            // Refresh the list to get updated balance and sync time
            await fetchBankAccounts();
            console.log('Account synced and refreshed');
        } catch (error) {
            console.error('Error syncing account:', error);
            throw error;
        }
    };

    const disconnectAccount = async (id: string) => {
        console.log('Disconnecting account:', id);
        try {
            const response = await fetch(`/api/bank-accounts/${id}`, {
                method: 'DELETE',
            });
            console.log('Delete response status:', response.status);

            const result = await response.json();
            if (!response.ok) throw new Error(result.error);

            setBankAccounts(prev => prev.filter(acc => acc.id !== id));
            console.log('Account removed from state');
        } catch (error) {
            console.error('Error disconnecting account:', error);
            throw error;
        }
    };

    return {
        bankAccounts,
        loading,
        error,
        refetch: fetchBankAccounts,
        syncAccount,
        disconnectAccount,
    };
}
