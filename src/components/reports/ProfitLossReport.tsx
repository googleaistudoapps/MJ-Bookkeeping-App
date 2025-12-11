'use client';

import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import Card from '@/components/ui/Card';

interface ProfitLossReportProps {
    incomeData: { category: string; amount: number }[];
    expenseData: { category: string; amount: number }[];
}

export default function ProfitLossReport({ incomeData, expenseData }: ProfitLossReportProps) {
    const totalIncome = incomeData.reduce((sum, item) => sum + item.amount, 0);
    const totalExpenses = expenseData.reduce((sum, item) => sum + item.amount, 0);
    const netProfit = totalIncome - totalExpenses;

    return (
        <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Card variant="elevated" className="border-l-4 border-green-500">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-green-100 rounded-xl">
                            <TrendingUp size={24} className="text-green-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Total Income</p>
                            <p className="text-2xl font-bold text-green-600">
                                ${totalIncome.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                            </p>
                        </div>
                    </div>
                </Card>

                <Card variant="elevated" className="border-l-4 border-orange-500">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-orange-100 rounded-xl">
                            <TrendingDown size={24} className="text-orange-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Total Expenses</p>
                            <p className="text-2xl font-bold text-orange-600">
                                ${totalExpenses.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                            </p>
                        </div>
                    </div>
                </Card>

                <Card variant="elevated" className={`border-l-4 ${netProfit >= 0 ? 'border-primary-500' : 'border-red-500'}`}>
                    <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-xl ${netProfit >= 0 ? 'bg-primary-100' : 'bg-red-100'}`}>
                            <DollarSign size={24} className={netProfit >= 0 ? 'text-primary-600' : 'text-red-600'} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Net Profit</p>
                            <p className={`text-2xl font-bold ${netProfit >= 0 ? 'text-primary-600' : 'text-red-600'}`}>
                                ${netProfit.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                            </p>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Income Section */}
            <Card variant="elevated">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full" />
                    Income
                </h3>
                <div className="space-y-3">
                    {incomeData.map((item, index) => (
                        <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                            <span className="text-sm text-gray-700">{item.category}</span>
                            <span className="text-sm font-medium text-gray-900">
                                ${item.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                            </span>
                        </div>
                    ))}
                    <div className="flex items-center justify-between py-2 pt-4 border-t-2 border-gray-200">
                        <span className="text-sm font-semibold text-gray-900">Total Income</span>
                        <span className="text-lg font-bold text-green-600">
                            ${totalIncome.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </span>
                    </div>
                </div>
            </Card>

            {/* Expenses Section */}
            <Card variant="elevated">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <div className="w-3 h-3 bg-orange-500 rounded-full" />
                    Expenses
                </h3>
                <div className="space-y-3">
                    {expenseData.map((item, index) => (
                        <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                            <span className="text-sm text-gray-700">{item.category}</span>
                            <span className="text-sm font-medium text-gray-900">
                                ${item.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                            </span>
                        </div>
                    ))}
                    <div className="flex items-center justify-between py-2 pt-4 border-t-2 border-gray-200">
                        <span className="text-sm font-semibold text-gray-900">Total Expenses</span>
                        <span className="text-lg font-bold text-orange-600">
                            ${totalExpenses.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </span>
                    </div>
                </div>
            </Card>

            {/* Net Profit */}
            <Card variant="elevated" className={`${netProfit >= 0 ? 'bg-green-50' : 'bg-red-50'}`}>
                <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold text-gray-900">Net Profit / (Loss)</span>
                    <span className={`text-2xl font-bold ${netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        ${netProfit.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </span>
                </div>
            </Card>
        </div>
    );
}
