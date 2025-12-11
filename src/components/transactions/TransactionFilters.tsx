'use client';

import { Search, Filter, X } from 'lucide-react';
import { Input, Select, Button } from '@/components/ui';
import { categories } from '@/lib/mockData';

interface TransactionFiltersProps {
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    categoryFilter: string;
    setCategoryFilter: (category: string) => void;
    typeFilter: string;
    setTypeFilter: (type: string) => void;
    dateRange: string;
    setDateRange: (range: string) => void;
    onClearFilters: () => void;
}

export default function TransactionFilters({
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    typeFilter,
    setTypeFilter,
    dateRange,
    setDateRange,
    onClearFilters,
}: TransactionFiltersProps) {
    const hasFilters = searchQuery || categoryFilter !== 'all' || typeFilter !== 'all' || dateRange !== 'all';

    const categoryOptions = [
        { value: 'all', label: 'All Categories' },
        ...categories.map(cat => ({ value: cat.id, label: cat.name })),
    ];

    const typeOptions = [
        { value: 'all', label: 'All Types' },
        { value: 'income', label: 'Income' },
        { value: 'expense', label: 'Expense' },
    ];

    const dateOptions = [
        { value: 'all', label: 'All Time' },
        { value: '7days', label: 'Last 7 Days' },
        { value: '30days', label: 'Last 30 Days' },
        { value: '90days', label: 'Last 90 Days' },
        { value: 'thisMonth', label: 'This Month' },
        { value: 'lastMonth', label: 'Last Month' },
    ];

    return (
        <div className="bg-white rounded-card shadow-card p-4 mb-6">
            <div className="flex flex-col lg:flex-row gap-4">
                {/* Search */}
                <div className="flex-1">
                    <Input
                        type="text"
                        placeholder="Search transactions..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        icon={<Search size={18} />}
                    />
                </div>

                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="w-full sm:w-40">
                        <Select
                            options={typeOptions}
                            value={typeFilter}
                            onChange={(e) => setTypeFilter(e.target.value)}
                        />
                    </div>
                    <div className="w-full sm:w-48">
                        <Select
                            options={categoryOptions}
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                        />
                    </div>
                    <div className="w-full sm:w-40">
                        <Select
                            options={dateOptions}
                            value={dateRange}
                            onChange={(e) => setDateRange(e.target.value)}
                        />
                    </div>

                    {hasFilters && (
                        <Button
                            variant="ghost"
                            size="md"
                            onClick={onClearFilters}
                            className="flex-shrink-0"
                        >
                            <X size={18} />
                            Clear
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}
