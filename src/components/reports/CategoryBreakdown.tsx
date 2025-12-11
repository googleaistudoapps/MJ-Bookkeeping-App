'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import Card from '@/components/ui/Card';

interface CategoryBreakdownProps {
    incomeByCategory: { name: string; value: number; color: string }[];
    expenseByCategory: { name: string; value: number; color: string }[];
}

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        const data = payload[0].payload;
        return (
            <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-100">
                <p className="font-semibold text-gray-900">{data.name}</p>
                <p className="text-sm text-gray-600">
                    ${data.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </p>
            </div>
        );
    }
    return null;
};

export default function CategoryBreakdown({ incomeByCategory, expenseByCategory }: CategoryBreakdownProps) {
    const totalIncome = incomeByCategory.reduce((sum, item) => sum + item.value, 0);
    const totalExpenses = expenseByCategory.reduce((sum, item) => sum + item.value, 0);

    return (
        <div className="space-y-6">
            {/* Income Breakdown */}
            <Card variant="elevated">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Income by Category</h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="h-[250px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={incomeByCategory}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={2}
                                    dataKey="value"
                                >
                                    {incomeByCategory.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} stroke="white" strokeWidth={2} />
                                    ))}
                                </Pie>
                                <Tooltip content={<CustomTooltip />} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="space-y-3">
                        {incomeByCategory.map((item, index) => {
                            const percentage = ((item.value / totalIncome) * 100).toFixed(1);
                            return (
                                <div key={index} className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div
                                            className="w-3 h-3 rounded-full flex-shrink-0"
                                            style={{ backgroundColor: item.color }}
                                        />
                                        <span className="text-sm text-gray-700">{item.name}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="text-sm font-medium text-gray-900">
                                            ${item.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                        </span>
                                        <span className="text-xs text-gray-400 w-12 text-right">
                                            {percentage}%
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </Card>

            {/* Expense Breakdown */}
            <Card variant="elevated">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Expenses by Category</h3>
                <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            data={expenseByCategory}
                            layout="vertical"
                            margin={{ top: 5, right: 30, left: 100, bottom: 5 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" horizontal={true} vertical={false} />
                            <XAxis
                                type="number"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#6B7280', fontSize: 12 }}
                                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                            />
                            <YAxis
                                type="category"
                                dataKey="name"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#374151', fontSize: 12 }}
                                width={90}
                            />
                            <Tooltip content={<CustomTooltip />} />
                            <Bar
                                dataKey="value"
                                radius={[0, 4, 4, 0]}
                            >
                                {expenseByCategory.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-gray-900">Total Expenses</span>
                        <span className="text-lg font-bold text-orange-600">
                            ${totalExpenses.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </span>
                    </div>
                </div>
            </Card>
        </div>
    );
}
