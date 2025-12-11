'use client';

import { RefreshCw, Trash2, Building2, CreditCard, Wallet } from 'lucide-react';
import { Button, Badge } from '@/components/ui';
import { BankAccount } from '@/types';

interface BankAccountCardProps {
    account: BankAccount;
    onSync: (id: string) => void;
    onDisconnect: (id: string) => void;
}

const accountIcons = {
    checking: Wallet,
    savings: Building2,
    credit: CreditCard,
};

export default function BankAccountCard({ account, onSync, onDisconnect }: BankAccountCardProps) {
    const Icon = accountIcons[account.type] || Wallet;
    const lastSynced = new Date(account.lastSynced);
    const timeAgo = getTimeAgo(lastSynced);

    return (
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group">
            <div className="flex items-center gap-4">
                <div className={`
          p-3 rounded-xl
          ${account.type === 'credit' ? 'bg-purple-100' : 'bg-primary-100'}
        `}>
                    <Icon
                        size={24}
                        className={account.type === 'credit' ? 'text-purple-600' : 'text-primary-600'}
                    />
                </div>
                <div>
                    <div className="flex items-center gap-2">
                        <h4 className="font-medium text-gray-900">{account.name}</h4>
                        <Badge
                            variant={account.isActive ? 'success' : 'default'}
                            size="sm"
                        >
                            {account.isActive ? 'Connected' : 'Disconnected'}
                        </Badge>
                    </div>
                    <p className="text-sm text-gray-500">
                        {account.institution} • {account.type.charAt(0).toUpperCase() + account.type.slice(1)}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                        Last synced {timeAgo}
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className="text-right">
                    <p className={`text-lg font-semibold ${account.balance >= 0 ? 'text-gray-900' : 'text-red-600'}`}>
                        ${Math.abs(account.balance).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </p>
                    {account.balance < 0 && (
                        <p className="text-xs text-gray-500">Balance due</p>
                    )}
                </div>

                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                        type="button"
                        onClick={() => onSync(account.id)}
                        className="p-2 text-gray-400 hover:text-primary-600 hover:bg-white rounded-lg transition-colors"
                        title="Sync now"
                    >
                        <RefreshCw size={18} />
                    </button>
                    <button
                        type="button"
                        onClick={() => onDisconnect(account.id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-white rounded-lg transition-colors"
                        title="Disconnect"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
}

function getTimeAgo(date: Date): string {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);

    if (seconds < 60) return 'just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)} minutes ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)} days ago`;
    return date.toLocaleDateString();
}
