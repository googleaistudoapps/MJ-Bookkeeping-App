import { ChevronRight } from 'lucide-react';
import Card from '@/components/ui/Card';

interface SettingsSectionProps {
    title: string;
    description?: string;
    children: React.ReactNode;
    icon?: React.ReactNode;
}

export default function SettingsSection({ title, description, children, icon }: SettingsSectionProps) {
    return (
        <Card variant="elevated" padding="none" className="overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
                <div className="flex items-center gap-3">
                    {icon && (
                        <div className="p-2 bg-primary-100 rounded-lg text-primary-600">
                            {icon}
                        </div>
                    )}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                        {description && (
                            <p className="text-sm text-gray-500 mt-0.5">{description}</p>
                        )}
                    </div>
                </div>
            </div>
            <div className="p-6">
                {children}
            </div>
        </Card>
    );
}
