'use client';

import { useState } from 'react';
import { Download, Calendar, FileText, Receipt, PieChart } from 'lucide-react';
import { DashboardLayout } from '@/components/common';
import { Button, Card, Select } from '@/components/ui';
import { ProfitLossReport, TaxSummary, CategoryBreakdown } from '@/components/reports';
import { transactions, categories } from '@/lib/mockData';

type ReportTab = 'pnl' | 'tax' | 'category';

export default function ReportsPage() {
    const [activeTab, setActiveTab] = useState<ReportTab>('pnl');
    const [dateRange, setDateRange] = useState('thisMonth');

    const dateRangeOptions = [
        { value: 'thisMonth', label: 'This Month' },
        { value: 'lastMonth', label: 'Last Month' },
        { value: 'thisQuarter', label: 'This Quarter' },
        { value: 'lastQuarter', label: 'Last Quarter' },
        { value: 'thisYear', label: 'This Year' },
        { value: 'lastYear', label: 'Last Year' },
    ];

    const tabs = [
        { id: 'pnl' as ReportTab, label: 'Profit & Loss', icon: FileText },
        { id: 'tax' as ReportTab, label: 'Tax Summary', icon: Receipt },
        { id: 'category' as ReportTab, label: 'Category Breakdown', icon: PieChart },
    ];

    // Calculate P&L data from transactions
    const incomeTransactions = transactions.filter(t => t.type === 'income');
    const expenseTransactions = transactions.filter(t => t.type === 'expense');

    // Group by category
    const incomeByCategory = categories
        .filter(c => c.type === 'income')
        .map(cat => ({
            category: cat.name,
            amount: incomeTransactions
                .filter(t => t.categoryId === cat.id)
                .reduce((sum, t) => sum + t.amount, 0),
        }))
        .filter(item => item.amount > 0);

    const expenseByCategory = categories
        .filter(c => c.type === 'expense')
        .map(cat => ({
            category: cat.name,
            amount: expenseTransactions
                .filter(t => t.categoryId === cat.id)
                .reduce((sum, t) => sum + t.amount, 0),
            isDeductible: cat.isTaxDeductible,
        }))
        .filter(item => item.amount > 0)
        .sort((a, b) => b.amount - a.amount);

    // For pie charts
    const incomePieData = incomeByCategory.map((item, index) => ({
        name: item.category,
        value: item.amount,
        color: ['#10B981', '#059669', '#047857', '#065F46', '#064E3B'][index % 5],
    }));

    const expensePieData = expenseByCategory.map((item, index) => ({
        name: item.category,
        value: item.amount,
        color: ['#EF4444', '#F97316', '#F59E0B', '#EAB308', '#84CC16', '#22C55E', '#14B8A6', '#06B6D4', '#0EA5E9', '#6366F1'][index % 10],
    }));

    return (
        <DashboardLayout>
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Reports</h1>
                    <p className="text-gray-500 mt-1">Financial insights and summaries</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                        <Calendar size={18} className="text-gray-400" />
                        <div className="w-40">
                            <Select
                                options={dateRangeOptions}
                                value={dateRange}
                                onChange={(e) => setDateRange(e.target.value)}
                            />
                        </div>
                    </div>
                    <Button variant="outline" size="md">
                        <Download size={18} />
                        Export CSV
                    </Button>
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-card shadow-card p-1 mb-6 inline-flex gap-1">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`
                flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all
                ${activeTab === tab.id
                                    ? 'bg-primary-500 text-white shadow-sm'
                                    : 'text-gray-600 hover:bg-gray-100'
                                }
              `}
                        >
                            <Icon size={18} />
                            <span className="hidden sm:inline">{tab.label}</span>
                        </button>
                    );
                })}
            </div>

            {/* Tab Content */}
            <div className="animate-fadeIn">
                {activeTab === 'pnl' && (
                    <ProfitLossReport
                        incomeData={incomeByCategory}
                        expenseData={expenseByCategory}
                    />
                )}

                {activeTab === 'tax' && (
                    <TaxSummary
                        deductibleExpenses={expenseByCategory}
                    />
                )}

                {activeTab === 'category' && (
                    <CategoryBreakdown
                        incomeByCategory={incomePieData}
                        expenseByCategory={expensePieData}
                    />
                )}
            </div>
        </DashboardLayout>
    );
}
