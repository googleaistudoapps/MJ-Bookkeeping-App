'use client';

import { useState } from 'react';
import { Plus, TrendingUp, TrendingDown } from 'lucide-react';
import { DashboardLayout } from '@/components/common';
import { Button, Card } from '@/components/ui';
import { CategoryList, CategoryModal } from '@/components/categories';
import { categories as mockCategories, getIncomeCategories, getExpenseCategories } from '@/lib/mockData';
import { Category } from '@/types';

export default function CategoriesPage() {
    const [categories, setCategories] = useState<Category[]>(mockCategories);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);
    const [defaultType, setDefaultType] = useState<'income' | 'expense'>('expense');

    const incomeCategories = categories.filter(c => c.type === 'income');
    const expenseCategories = categories.filter(c => c.type === 'expense');

    const handleEdit = (category: Category) => {
        setEditingCategory(category);
        setDefaultType(category.type);
        setIsModalOpen(true);
    };

    const handleDelete = (id: string) => {
        const category = categories.find(c => c.id === id);
        if (category?.isSystem) {
            alert('System categories cannot be deleted.');
            return;
        }
        if (confirm('Are you sure you want to delete this category?')) {
            setCategories(categories.filter(c => c.id !== id));
        }
    };

    const handleSave = (data: Partial<Category>) => {
        if (editingCategory) {
            setCategories(categories.map(c =>
                c.id === editingCategory.id ? { ...c, ...data } : c
            ));
        } else {
            const newCategory: Category = {
                id: `cat-${Date.now()}`,
                name: data.name || '',
                type: data.type || 'expense',
                isTaxDeductible: data.isTaxDeductible || false,
                isSystem: false,
                color: data.color || '#3B82F6',
            };
            setCategories([...categories, newCategory]);
        }
        setEditingCategory(null);
    };

    const openAddModal = (type: 'income' | 'expense') => {
        setEditingCategory(null);
        setDefaultType(type);
        setIsModalOpen(true);
    };

    return (
        <DashboardLayout>
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Categories</h1>
                    <p className="text-gray-500 mt-1">Manage your income and expense categories</p>
                </div>
            </div>

            {/* Categories Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Income Categories */}
                <Card variant="elevated" padding="none" className="overflow-hidden">
                    <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-green-50 to-green-100/50 border-b border-green-200">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-green-500 rounded-lg">
                                <TrendingUp size={20} className="text-white" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900">Income</h2>
                                <p className="text-sm text-gray-500">{incomeCategories.length} categories</p>
                            </div>
                        </div>
                        <Button variant="primary" size="sm" onClick={() => openAddModal('income')}>
                            <Plus size={16} />
                            Add
                        </Button>
                    </div>
                    <div className="p-2">
                        <CategoryList
                            categories={incomeCategories}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    </div>
                </Card>

                {/* Expense Categories */}
                <Card variant="elevated" padding="none" className="overflow-hidden">
                    <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-orange-50 to-orange-100/50 border-b border-orange-200">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-orange-500 rounded-lg">
                                <TrendingDown size={20} className="text-white" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900">Expenses</h2>
                                <p className="text-sm text-gray-500">{expenseCategories.length} categories</p>
                            </div>
                        </div>
                        <Button variant="primary" size="sm" onClick={() => openAddModal('expense')}>
                            <Plus size={16} />
                            Add
                        </Button>
                    </div>
                    <div className="p-2">
                        <CategoryList
                            categories={expenseCategories}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    </div>
                </Card>
            </div>

            {/* Add/Edit Modal */}
            <CategoryModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setEditingCategory(null);
                }}
                category={editingCategory}
                onSave={handleSave}
                defaultType={defaultType}
            />
        </DashboardLayout>
    );
}
