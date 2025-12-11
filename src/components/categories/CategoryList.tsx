'use client';

import { Edit2, Trash2, CheckCircle } from 'lucide-react';
import { Badge } from '@/components/ui';
import { Category } from '@/types';

interface CategoryListProps {
    categories: Category[];
    onEdit: (category: Category) => void;
    onDelete: (id: string) => void;
}

export default function CategoryList({ categories, onEdit, onDelete }: CategoryListProps) {
    if (categories.length === 0) {
        return (
            <div className="text-center py-8 text-gray-500">
                No categories found
            </div>
        );
    }

    return (
        <div className="divide-y divide-gray-100">
            {categories.map((category) => (
                <div
                    key={category.id}
                    className="flex items-center justify-between py-3 px-4 hover:bg-gray-50 transition-colors rounded-lg group"
                >
                    <div className="flex items-center gap-3">
                        <div
                            className="w-3 h-3 rounded-full flex-shrink-0"
                            style={{ backgroundColor: category.color }}
                        />
                        <span className="text-sm font-medium text-gray-900">
                            {category.name}
                        </span>
                        {category.isTaxDeductible && (
                            <Badge variant="success" size="sm">
                                <CheckCircle size={12} className="mr-1" />
                                Tax Deductible
                            </Badge>
                        )}
                        {category.isSystem && (
                            <Badge variant="default" size="sm">
                                System
                            </Badge>
                        )}
                    </div>

                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                            onClick={() => onEdit(category)}
                            className="p-2 text-gray-400 hover:text-primary-600 hover:bg-gray-100 rounded-lg transition-colors"
                            title="Edit"
                        >
                            <Edit2 size={16} />
                        </button>
                        {!category.isSystem && (
                            <button
                                onClick={() => onDelete(category.id)}
                                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                title="Delete"
                            >
                                <Trash2 size={16} />
                            </button>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}
