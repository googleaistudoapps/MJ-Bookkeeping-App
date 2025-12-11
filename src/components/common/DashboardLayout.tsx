'use client';

import SideNav from './SideNav';

interface DashboardLayoutProps {
    children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
    return (
        <div className="min-h-screen bg-gray-50">
            <SideNav />

            {/* Main Content */}
            <main className="lg:pl-64 min-h-screen transition-all duration-300">
                <div className="p-4 lg:p-8 pt-20 lg:pt-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
