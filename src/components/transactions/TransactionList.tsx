'use client';

import { Edit2, Trash2, ArrowUpRight, ArrowDownRight, MoreVertical } from 'lucide-react';
import { Badge, Button } from '@/components/ui';
import { Transaction } from '@/types';
import { formatCurrency, formatDate } from '@/lib/mockData';

interface TransactionListProps {
    transactions: Transaction[];
    onEdit: (transaction: Transaction) => void;
    onDelete: (id: string) => void;
}

export default function TransactionList({ transactions, onEdit, onDelete }: TransactionListProps) {
    if (transactions.length === 0) {
        return (
            <div className="bg-white rounded-card shadow-card p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ArrowUpRight size={32} className="text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No transactions found</h3>
                <p className="text-gray-500">Try adjusting your filters or add a new transaction.</p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-card shadow-card overflow-hidden">
            {/* Desktop Table */}
            <div className="hidden lg:block overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-gray-100">
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                Date
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                Description
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                Category
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                Source
                            </th>
                            <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                Amount
                            </th>
                            <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {transactions.map((transaction) => (
                            <tr
                                key={transaction.id}
                                className="hover:bg-gray-50 transition-colors"
                            >
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                    {formatDate(transaction.date)}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className={`
                      flex items-center justify-center w-8 h-8 rounded-full flex-shrink-0
                      ${transaction.type === 'income' ? 'bg-green-100' : 'bg-red-100'}
                    `}>
                                            {transaction.type === 'income' ? (
                                                <ArrowUpRight size={16} className="text-green-600" />
                                            ) : (
                                                <ArrowDownRight size={16} className="text-red-600" />
                                            )}
                                        </div>
                                        <span className="text-sm font-medium text-gray-900">
                                            {transaction.description}
                                        </span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <Badge variant={transaction.type === 'income' ? 'success' : 'default'}>
                                        {transaction.category}
                                    </Badge>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 capitalize">
                                    {transaction.source}
                                </td>
                                <td className={`px-6 py-4 whitespace-nowrap text-sm font-semibold text-right tabular-nums
                  ${transaction.type === 'income' ? 'text-green-600' : 'text-gray-900'}
                `}>
                                    {transaction.type === 'income' ? '+' : '-'}
                                    {formatCurrency(transaction.amount)}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right">
                                    <div className="flex items-center justify-end gap-1">
                                        <button
                                            onClick={() => onEdit(transaction)}
                                            className="p-2 text-gray-400 hover:text-primary-600 hover:bg-gray-100 rounded-lg transition-colors"
                                            title="Edit"
                                        >
                                            <Edit2 size={16} />
                                        </button>
                                        <button
                                            onClick={() => onDelete(transaction.id)}
                                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                            title="Delete"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile Cards */}
            <div className="lg:hidden divide-y divide-gray-100">
                {transactions.map((transaction) => (
                    <div key={transaction.id} className="p-4">
                        <div className="flex items-start justify-between gap-4">
                            <div className="flex items-start gap-3 flex-1 min-w-0">
                                <div className={`
                  flex items-center justify-center w-10 h-10 rounded-full flex-shrink-0
                  ${transaction.type === 'income' ? 'bg-green-100' : 'bg-red-100'}
                `}>
                                    {transaction.type === 'income' ? (
                                        <ArrowUpRight size={20} className="text-green-600" />
                                    ) : (
                                        <ArrowDownRight size={20} className="text-red-600" />
                                    )}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm font-medium text-gray-900 truncate">
                                        {transaction.description}
                                    </p>
                                    <p className="text-xs text-gray-500 mt-0.5">
                                        {formatDate(transaction.date)} • {transaction.source}
                                    </p>
                                    <div className="mt-2">
                                        <Badge variant={transaction.type === 'income' ? 'success' : 'default'} size="sm">
                                            {transaction.category}
                                        </Badge>
                                    </div>
                                </div>
                            </div>
                            <div className="text-right flex-shrink-0">
                                <p className={`text-sm font-semibold tabular-nums
                  ${transaction.type === 'income' ? 'text-green-600' : 'text-gray-900'}
                `}>
                                    {transaction.type === 'income' ? '+' : '-'}
                                    {formatCurrency(transaction.amount)}
                                </p>
                                <div className="flex items-center justify-end gap-1 mt-2">
                                    <button
                                        onClick={() => onEdit(transaction)}
                                        className="p-1.5 text-gray-400 hover:text-primary-600 rounded transition-colors"
                                    >
                                        <Edit2 size={14} />
                                    </button>
                                    <button
                                        onClick={() => onDelete(transaction.id)}
                                        className="p-1.5 text-gray-400 hover:text-red-600 rounded transition-colors"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
