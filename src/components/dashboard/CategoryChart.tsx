'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import Card from '@/components/ui/Card';
import { CategoryBreakdown } from '@/types';

interface CategoryChartProps {
    data: CategoryBreakdown[];
}

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        const data = payload[0].payload;
        return (
            <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-100">
                <p className="font-semibold text-gray-900">{data.name}</p>
                <p className="text-sm text-gray-600">
                    ${data.value.toLocaleString()} ({data.percentage}%)
                </p>
            </div>
        );
    }
    return null;
};

export default function CategoryChart({ data }: CategoryChartProps) {
    return (
        <Card variant="elevated" className="h-full">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-lg font-semibold text-gray-900">Top Categories</h3>
                    <p className="text-sm text-gray-500">Expense breakdown this month</p>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row items-center gap-6">
                <div className="h-[200px] w-[200px] flex-shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={90}
                                paddingAngle={3}
                                dataKey="value"
                            >
                                {data.map((entry, index) => (
                                    <Cell
                                        key={`cell-${index}`}
                                        fill={entry.color}
                                        stroke="white"
                                        strokeWidth={2}
                                    />
                                ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className="flex-1 w-full">
                    <div className="space-y-3">
                        {data.map((item, index) => (
                            <div key={index} className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div
                                        className="w-3 h-3 rounded-full flex-shrink-0"
                                        style={{ backgroundColor: item.color }}
                                    />
                                    <span className="text-sm text-gray-700 truncate">{item.name}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-sm font-medium text-gray-900">
                                        ${item.value.toLocaleString()}
                                    </span>
                                    <span className="text-xs text-gray-400 w-12 text-right">
                                        {item.percentage}%
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Card>
    );
}
