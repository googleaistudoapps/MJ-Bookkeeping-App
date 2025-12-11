'use client';

import { Receipt, CheckCircle } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';

interface TaxSummaryProps {
    deductibleExpenses: { category: string; amount: number; isDeductible: boolean }[];
}

export default function TaxSummary({ deductibleExpenses }: TaxSummaryProps) {
    const deductible = deductibleExpenses.filter(e => e.isDeductible);
    const nonDeductible = deductibleExpenses.filter(e => !e.isDeductible);

    const totalDeductible = deductible.reduce((sum, item) => sum + item.amount, 0);
    const totalNonDeductible = nonDeductible.reduce((sum, item) => sum + item.amount, 0);

    // Estimated tax savings (simplified - using 25% tax rate)
    const estimatedTaxSavings = totalDeductible * 0.25;

    return (
        <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Card variant="elevated" className="border-l-4 border-green-500">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-green-100 rounded-xl">
                            <CheckCircle size={24} className="text-green-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Tax Deductible</p>
                            <p className="text-2xl font-bold text-green-600">
                                ${totalDeductible.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                            </p>
                        </div>
                    </div>
                </Card>

                <Card variant="elevated" className="border-l-4 border-gray-400">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-gray-100 rounded-xl">
                            <Receipt size={24} className="text-gray-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Non-Deductible</p>
                            <p className="text-2xl font-bold text-gray-600">
                                ${totalNonDeductible.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                            </p>
                        </div>
                    </div>
                </Card>

                <Card variant="elevated" className="border-l-4 border-primary-500">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-primary-100 rounded-xl">
                            <Receipt size={24} className="text-primary-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Est. Tax Savings*</p>
                            <p className="text-2xl font-bold text-primary-600">
                                ${estimatedTaxSavings.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                            </p>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Deductible Expenses */}
            <Card variant="elevated">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                        <CheckCircle size={20} className="text-green-500" />
                        Tax-Deductible Expenses
                    </h3>
                    <Badge variant="success">{deductible.length} categories</Badge>
                </div>
                <div className="space-y-3">
                    {deductible.map((item, index) => (
                        <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-gray-700">{item.category}</span>
                                <Badge variant="success" size="sm">Deductible</Badge>
                            </div>
                            <span className="text-sm font-medium text-gray-900">
                                ${item.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                            </span>
                        </div>
                    ))}
                    <div className="flex items-center justify-between py-2 pt-4 border-t-2 border-gray-200">
                        <span className="text-sm font-semibold text-gray-900">Total Deductible</span>
                        <span className="text-lg font-bold text-green-600">
                            ${totalDeductible.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </span>
                    </div>
                </div>
            </Card>

            {/* Non-Deductible Expenses */}
            {nonDeductible.length > 0 && (
                <Card variant="elevated">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-900">Non-Deductible Expenses</h3>
                        <Badge variant="default">{nonDeductible.length} categories</Badge>
                    </div>
                    <div className="space-y-3">
                        {nonDeductible.map((item, index) => (
                            <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                                <span className="text-sm text-gray-700">{item.category}</span>
                                <span className="text-sm font-medium text-gray-900">
                                    ${item.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                </span>
                            </div>
                        ))}
                    </div>
                </Card>
            )}

            {/* Disclaimer */}
            <div className="text-xs text-gray-500 bg-gray-50 p-4 rounded-lg">
                <p>* Estimated tax savings calculated using a 25% tax rate. Actual savings may vary based on your tax bracket and filing status. Please consult with a tax professional for accurate calculations.</p>
            </div>
        </div>
    );
}
