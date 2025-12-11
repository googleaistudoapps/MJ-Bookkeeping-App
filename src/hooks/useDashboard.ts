'use client';

import { useState, useEffect, useCallback } from 'react';

interface Stats {
    cashBalance: number;
    monthlyIncome: number;
    monthlyExpenses: number;
    netProfit: number;
    cashBalanceChange: number;
    incomeChange: number;
    expenseChange: number;
    profitChange: number;
}

interface ChartData {
    incomeExpenseData: { month: string; income: number; expenses: number }[];
    categoryBreakdown: { name: string; value: number; color: string; percentage: number }[];
}

export function useDashboard() {
    const [stats, setStats] = useState<Stats | null>(null);
    const [chartData, setChartData] = useState<ChartData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchDashboardData = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const [statsResponse, chartsResponse] = await Promise.all([
                fetch('/api/dashboard/stats'),
                fetch('/api/dashboard/charts'),
            ]);

            const statsResult = await statsResponse.json();
            const chartsResult = await chartsResponse.json();

            if (!statsResponse.ok) {
                throw new Error(statsResult.error || 'Failed to fetch stats');
            }
            if (!chartsResponse.ok) {
                throw new Error(chartsResult.error || 'Failed to fetch charts');
            }

            setStats(statsResult.data);
            setChartData(chartsResult.data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchDashboardData();
    }, [fetchDashboardData]);

    return {
        stats,
        chartData,
        loading,
        error,
        refetch: fetchDashboardData,
    };
}
