'use client';

import { Wallet, TrendingUp, TrendingDown, DollarSign, Plus, RefreshCw } from 'lucide-react';
import { DashboardLayout } from '@/components/common';
import { Button } from '@/components/ui';
import { StatsCard, IncomeExpenseChart, CategoryChart, RecentTransactions } from '@/components/dashboard';
import {
    dashboardStats,
    incomeExpenseChartData,
    categoryBreakdown,
    transactions,
    formatCurrency
} from '@/lib/mockData';

export default function DashboardPage() {
    return (
        <DashboardLayout>
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Dashboard</h1>
                    <p className="text-gray-500 mt-1">Welcome back! Here&apos;s your financial overview.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" size="md">
                        <RefreshCw size={18} />
                        Sync Bank
                    </Button>
                    <Button variant="primary" size="md">
                        <Plus size={18} />
                        Add Transaction
                    </Button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
                <div className="animate-fadeIn stagger-1">
                    <StatsCard
                        title="Cash Balance"
                        value={formatCurrency(dashboardStats.cashBalance)}
                        change={dashboardStats.cashBalanceChange}
                        icon={Wallet}
                        iconColor="text-primary-600"
                        iconBgColor="bg-primary-100"
                    />
                </div>
                <div className="animate-fadeIn stagger-2">
                    <StatsCard
                        title="Monthly Income"
                        value={formatCurrency(dashboardStats.monthlyIncome)}
                        change={dashboardStats.incomeChange}
                        icon={TrendingUp}
                        iconColor="text-green-600"
                        iconBgColor="bg-green-100"
                    />
                </div>
                <div className="animate-fadeIn stagger-3">
                    <StatsCard
                        title="Monthly Expenses"
                        value={formatCurrency(dashboardStats.monthlyExpenses)}
                        change={dashboardStats.expenseChange}
                        icon={TrendingDown}
                        iconColor="text-orange-600"
                        iconBgColor="bg-orange-100"
                    />
                </div>
                <div className="animate-fadeIn stagger-4">
                    <StatsCard
                        title="Net Profit"
                        value={formatCurrency(dashboardStats.netProfit)}
                        change={dashboardStats.profitChange}
                        icon={DollarSign}
                        iconColor="text-emerald-600"
                        iconBgColor="bg-emerald-100"
                    />
                </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 mb-8">
                <div className="animate-fadeIn" style={{ animationDelay: '0.2s' }}>
                    <IncomeExpenseChart data={incomeExpenseChartData} />
                </div>
                <div className="animate-fadeIn" style={{ animationDelay: '0.25s' }}>
                    <CategoryChart data={categoryBreakdown} />
                </div>
            </div>

            {/* Recent Transactions */}
            <div className="animate-fadeIn" style={{ animationDelay: '0.3s' }}>
                <RecentTransactions transactions={transactions} />
            </div>
        </DashboardLayout>
    );
}
