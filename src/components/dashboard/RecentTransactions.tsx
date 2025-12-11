import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { Transaction } from '@/types';
import { formatCurrency, formatDate } from '@/lib/mockData';

interface RecentTransactionsProps {
    transactions: Transaction[];
}

export default function RecentTransactions({ transactions }: RecentTransactionsProps) {
    return (
        <Card variant="elevated" padding="none" className="overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                <div>
                    <h3 className="text-lg font-semibold text-gray-900">Recent Transactions</h3>
                    <p className="text-sm text-gray-500">Last 10 transactions</p>
                </div>
                <Link
                    href="/transactions"
                    className="flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
                >
                    View All
                    <ArrowRight size={16} />
                </Link>
            </div>

            <div className="divide-y divide-gray-100">
                {transactions.slice(0, 10).map((transaction) => (
                    <div
                        key={transaction.id}
                        className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors"
                    >
                        <div className="flex items-center gap-4">
                            <div className={`
                flex items-center justify-center w-10 h-10 rounded-full flex-shrink-0
                ${transaction.type === 'income'
                                    ? 'bg-green-100'
                                    : 'bg-red-100'
                                }
              `}>
                                {transaction.type === 'income' ? (
                                    <ArrowUpRight size={20} className="text-green-600" />
                                ) : (
                                    <ArrowDownRight size={20} className="text-red-600" />
                                )}
                            </div>
                            <div className="min-w-0">
                                <p className="text-sm font-medium text-gray-900 truncate">
                                    {transaction.description}
                                </p>
                                <div className="flex items-center gap-2 mt-0.5">
                                    <span className="text-xs text-gray-500">
                                        {formatDate(transaction.date)}
                                    </span>
                                    <Badge
                                        variant={transaction.type === 'income' ? 'success' : 'default'}
                                        size="sm"
                                    >
                                        {transaction.category}
                                    </Badge>
                                </div>
                            </div>
                        </div>

                        <span className={`
              text-sm font-semibold tabular-nums
              ${transaction.type === 'income' ? 'text-green-600' : 'text-gray-900'}
            `}>
                            {transaction.type === 'income' ? '+' : '-'}
                            {formatCurrency(transaction.amount)}
                        </span>
                    </div>
                ))}
            </div>
        </Card>
    );
}
