'use client';

import { useState, useEffect } from 'react';
import { Modal, Input, Select, Button } from '@/components/ui';
import { Transaction } from '@/types';
import { categories } from '@/lib/mockData';

interface TransactionModalProps {
    isOpen: boolean;
    onClose: () => void;
    transaction?: Transaction | null;
    onSave: (data: Partial<Transaction>) => void;
}

export default function TransactionModal({ isOpen, onClose, transaction, onSave }: TransactionModalProps) {
    const [formData, setFormData] = useState({
        date: '',
        description: '',
        amount: '',
        type: 'expense' as 'income' | 'expense',
        categoryId: '',
        notes: '',
    });
    const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        if (transaction) {
            setFormData({
                date: transaction.date,
                description: transaction.description,
                amount: transaction.amount.toString(),
                type: transaction.type,
                categoryId: transaction.categoryId,
                notes: transaction.notes || '',
            });
        } else {
            setFormData({
                date: new Date().toISOString().split('T')[0],
                description: '',
                amount: '',
                type: 'expense',
                categoryId: '',
                notes: '',
            });
        }
        setErrors({});
    }, [transaction, isOpen]);

    const filteredCategories = categories.filter(cat => cat.type === formData.type);

    const categoryOptions = [
        { value: '', label: 'Select a category' },
        ...filteredCategories.map(cat => ({ value: cat.id, label: cat.name })),
    ];

    const typeOptions = [
        { value: 'expense', label: 'Expense' },
        { value: 'income', label: 'Income' },
    ];

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.date) newErrors.date = 'Date is required';
        if (!formData.description.trim()) newErrors.description = 'Description is required';
        if (!formData.amount || parseFloat(formData.amount) <= 0) {
            newErrors.amount = 'Please enter a valid amount';
        }
        if (!formData.categoryId) newErrors.categoryId = 'Please select a category';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        const category = categories.find(c => c.id === formData.categoryId);
        onSave({
            ...transaction,
            date: formData.date,
            description: formData.description,
            amount: parseFloat(formData.amount),
            type: formData.type,
            categoryId: formData.categoryId,
            category: category?.name || '',
            notes: formData.notes,
            source: transaction?.source || 'manual',
        });
        onClose();
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={transaction ? 'Edit Transaction' : 'Add Transaction'}
            size="lg"
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Type Selection */}
                <div className="flex gap-2 p-1 bg-gray-100 rounded-lg">
                    {typeOptions.map((option) => (
                        <button
                            key={option.value}
                            type="button"
                            onClick={() => {
                                setFormData({ ...formData, type: option.value as 'income' | 'expense', categoryId: '' });
                            }}
                            className={`
                flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all
                ${formData.type === option.value
                                    ? option.value === 'income'
                                        ? 'bg-green-500 text-white shadow-sm'
                                        : 'bg-red-500 text-white shadow-sm'
                                    : 'text-gray-600 hover:text-gray-900'
                                }
              `}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                        label="Date"
                        type="date"
                        id="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        error={errors.date}
                    />
                    <Input
                        label="Amount"
                        type="number"
                        id="amount"
                        step="0.01"
                        min="0"
                        placeholder="0.00"
                        value={formData.amount}
                        onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                        error={errors.amount}
                    />
                </div>

                <Input
                    label="Description"
                    type="text"
                    id="description"
                    placeholder="Enter transaction description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    error={errors.description}
                />

                <Select
                    label="Category"
                    id="category"
                    options={categoryOptions}
                    value={formData.categoryId}
                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                    error={errors.categoryId}
                />

                <div>
                    <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1.5">
                        Notes (optional)
                    </label>
                    <textarea
                        id="notes"
                        rows={3}
                        placeholder="Add any additional notes..."
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        className="w-full px-4 py-2.5 text-gray-900 bg-white border border-gray-300 rounded-button
              placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
              transition-colors duration-200 resize-none"
                    />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                    <Button type="button" variant="outline" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button type="submit" variant="primary">
                        {transaction ? 'Save Changes' : 'Add Transaction'}
                    </Button>
                </div>
            </form>
        </Modal>
    );
}
