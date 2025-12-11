import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import Card from '@/components/ui/Card';

interface StatsCardProps {
    title: string;
    value: string;
    change: number;
    icon: LucideIcon;
    iconColor: string;
    iconBgColor: string;
}

export default function StatsCard({
    title,
    value,
    change,
    icon: Icon,
    iconColor,
    iconBgColor
}: StatsCardProps) {
    const isPositive = change >= 0;

    return (
        <Card variant="elevated" className="relative overflow-hidden group">
            {/* Subtle gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="relative flex items-start justify-between">
                <div className="flex-1">
                    <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
                    <p className="text-2xl lg:text-3xl font-bold text-gray-900 tracking-tight">
                        {value}
                    </p>
                    <div className="flex items-center gap-1.5 mt-2">
                        {isPositive ? (
                            <TrendingUp size={16} className="text-green-500" />
                        ) : (
                            <TrendingDown size={16} className="text-red-500" />
                        )}
                        <span className={`text-sm font-medium ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                            {isPositive ? '+' : ''}{change}%
                        </span>
                        <span className="text-sm text-gray-400">vs last month</span>
                    </div>
                </div>

                <div
                    className={`flex items-center justify-center w-12 h-12 rounded-xl ${iconBgColor} transition-transform group-hover:scale-110 duration-300`}
                >
                    <Icon size={24} className={iconColor} />
                </div>
            </div>
        </Card>
    );
}
