'use client';

import { useState, useEffect } from 'react';
import { Modal, Input, Button } from '@/components/ui';
import { Category } from '@/types';

interface CategoryModalProps {
    isOpen: boolean;
    onClose: () => void;
    category?: Category | null;
    onSave: (data: Partial<Category>) => void;
    defaultType?: 'income' | 'expense';
}

const colorOptions = [
    '#EF4444', '#F97316', '#F59E0B', '#EAB308', '#84CC16',
    '#22C55E', '#10B981', '#14B8A6', '#06B6D4', '#0EA5E9',
    '#3B82F6', '#6366F1', '#8B5CF6', '#A855F7', '#D946EF',
];

export default function CategoryModal({
    isOpen,
    onClose,
    category,
    onSave,
    defaultType = 'expense'
}: CategoryModalProps) {
    const [formData, setFormData] = useState({
        name: '',
        type: defaultType as 'income' | 'expense',
        isTaxDeductible: false,
        color: colorOptions[0],
    });
    const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        if (category) {
            setFormData({
                name: category.name,
                type: category.type,
                isTaxDeductible: category.isTaxDeductible,
                color: category.color,
            });
        } else {
            setFormData({
                name: '',
                type: defaultType,
                isTaxDeductible: false,
                color: colorOptions[Math.floor(Math.random() * colorOptions.length)],
            });
        }
        setErrors({});
    }, [category, isOpen, defaultType]);

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.name.trim()) newErrors.name = 'Category name is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        onSave({
            ...category,
            name: formData.name,
            type: formData.type,
            isTaxDeductible: formData.isTaxDeductible,
            color: formData.color,
            isSystem: false,
        });
        onClose();
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={category ? 'Edit Category' : 'Add Category'}
            size="md"
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Type Selection */}
                <div className="flex gap-2 p-1 bg-gray-100 rounded-lg">
                    <button
                        type="button"
                        onClick={() => setFormData({ ...formData, type: 'income' })}
                        className={`
              flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all
              ${formData.type === 'income'
                                ? 'bg-green-500 text-white shadow-sm'
                                : 'text-gray-600 hover:text-gray-900'
                            }
            `}
                    >
                        Income
                    </button>
                    <button
                        type="button"
                        onClick={() => setFormData({ ...formData, type: 'expense' })}
                        className={`
              flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all
              ${formData.type === 'expense'
                                ? 'bg-orange-500 text-white shadow-sm'
                                : 'text-gray-600 hover:text-gray-900'
                            }
            `}
                    >
                        Expense
                    </button>
                </div>

                <Input
                    label="Category Name"
                    type="text"
                    id="name"
                    placeholder="Enter category name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    error={errors.name}
                />

                {/* Color Picker */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Color
                    </label>
                    <div className="flex flex-wrap gap-2">
                        {colorOptions.map((color) => (
                            <button
                                key={color}
                                type="button"
                                onClick={() => setFormData({ ...formData, color })}
                                className={`
                  w-8 h-8 rounded-full transition-all
                  ${formData.color === color ? 'ring-2 ring-offset-2 ring-primary-500 scale-110' : 'hover:scale-110'}
                `}
                                style={{ backgroundColor: color }}
                            />
                        ))}
                    </div>
                </div>

                {/* Tax Deductible Toggle */}
                {formData.type === 'expense' && (
                    <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                        <input
                            type="checkbox"
                            checked={formData.isTaxDeductible}
                            onChange={(e) => setFormData({ ...formData, isTaxDeductible: e.target.checked })}
                            className="w-5 h-5 rounded border-gray-300 text-primary-500 focus:ring-primary-500"
                        />
                        <div>
                            <p className="text-sm font-medium text-gray-900">Tax Deductible</p>
                            <p className="text-xs text-gray-500">Mark this category as tax deductible for reports</p>
                        </div>
                    </label>
                )}

                <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                    <Button type="button" variant="outline" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button type="submit" variant="primary">
                        {category ? 'Save Changes' : 'Add Category'}
                    </Button>
                </div>
            </form>
        </Modal>
    );
}
