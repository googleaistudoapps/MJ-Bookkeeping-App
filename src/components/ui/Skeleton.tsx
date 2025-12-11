interface SkeletonProps {
    className?: string;
}

export function Skeleton({ className = '' }: SkeletonProps) {
    return (
        <div
            className={`animate-pulse bg-gray-200 rounded ${className}`}
        />
    );
}

export function StatsCardSkeleton() {
    return (
        <div className="bg-white rounded-card shadow-card p-6">
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <Skeleton className="h-4 w-24 mb-2" />
                    <Skeleton className="h-8 w-32 mb-2" />
                    <Skeleton className="h-4 w-28" />
                </div>
                <Skeleton className="w-12 h-12 rounded-xl" />
            </div>
        </div>
    );
}

export function ChartSkeleton() {
    return (
        <div className="bg-white rounded-card shadow-card p-6">
            <Skeleton className="h-6 w-40 mb-2" />
            <Skeleton className="h-4 w-32 mb-6" />
            <Skeleton className="h-[300px] w-full rounded-lg" />
        </div>
    );
}

export function TransactionRowSkeleton() {
    return (
        <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
                <Skeleton className="w-10 h-10 rounded-full" />
                <div>
                    <Skeleton className="h-4 w-40 mb-2" />
                    <Skeleton className="h-3 w-24" />
                </div>
            </div>
            <Skeleton className="h-5 w-20" />
        </div>
    );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
    return (
        <div className="bg-white rounded-card shadow-card overflow-hidden">
            <div className="border-b border-gray-100 px-6 py-4">
                <Skeleton className="h-5 w-40" />
            </div>
            {Array.from({ length: rows }).map((_, i) => (
                <TransactionRowSkeleton key={i} />
            ))}
        </div>
    );
}
