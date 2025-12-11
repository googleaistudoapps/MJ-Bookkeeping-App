'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
    LayoutDashboard,
    CreditCard,
    FileText,
    Tag,
    Settings,
    Menu,
    X,
    ChevronLeft,
    Wallet,
    LogOut
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/transactions', label: 'Transactions', icon: CreditCard },
    { href: '/reports', label: 'Reports', icon: FileText },
    { href: '/categories', label: 'Categories', icon: Tag },
    { href: '/settings', label: 'Settings', icon: Settings },
];

export default function SideNav() {
    const pathname = usePathname();
    const router = useRouter();
    const { signOut, user, profile } = useAuth();
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    const handleLogout = async () => {
        setLoggingOut(true);
        try {
            await signOut();
            router.push('/login');
        } catch (error) {
            console.error('Logout failed:', error);
        } finally {
            setLoggingOut(false);
        }
    };

    // Get display name from profile or user email
    const displayName = profile?.name || user?.email?.split('@')[0] || 'User';
    const displayEmail = user?.email || '';

    return (
        <>
            {/* Mobile Menu Button */}
            <button
                onClick={() => setIsMobileOpen(true)}
                className="fixed top-4 left-4 z-40 p-2 bg-white rounded-lg shadow-md lg:hidden hover:bg-gray-50 transition-colors"
                aria-label="Open menu"
            >
                <Menu size={24} className="text-gray-700" />
            </button>

            {/* Mobile Overlay */}
            {isMobileOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden animate-fadeIn"
                    onClick={() => setIsMobileOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
          fixed top-0 left-0 z-50 h-full bg-white border-r border-gray-200 shadow-lg
          transition-all duration-300 ease-in-out flex flex-col
          ${isCollapsed ? 'w-20' : 'w-64'}
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
            >
                {/* Logo */}
                <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
                    <Link href="/dashboard" className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl shadow-md">
                            <Wallet size={22} className="text-white" />
                        </div>
                        {!isCollapsed && (
                            <span className="text-xl font-bold text-gray-900 tracking-tight">
                                MJ<span className="text-primary-500">Book</span>
                            </span>
                        )}
                    </Link>

                    {/* Mobile Close Button */}
                    <button
                        onClick={() => setIsMobileOpen(false)}
                        className="p-1 text-gray-400 hover:text-gray-600 lg:hidden"
                        aria-label="Close menu"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-3 py-6 space-y-1">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setIsMobileOpen(false)}
                                className={`
                  flex items-center gap-3 px-3 py-3 rounded-lg font-medium
                  transition-all duration-200 group
                  ${isActive
                                        ? 'bg-primary-50 text-primary-600 shadow-sm'
                                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                    }
                  ${isCollapsed ? 'justify-center' : ''}
                `}
                                title={isCollapsed ? item.label : undefined}
                            >
                                <Icon
                                    size={22}
                                    className={`flex-shrink-0 transition-colors ${isActive ? 'text-primary-500' : 'text-gray-400 group-hover:text-gray-600'
                                        }`}
                                />
                                {!isCollapsed && (
                                    <span className="truncate">{item.label}</span>
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* User Profile & Logout */}
                <div className="border-t border-gray-200 p-3">
                    {/* User Info */}
                    {!isCollapsed && user && (
                        <div className="px-3 py-2 mb-2">
                            <p className="text-sm font-medium text-gray-900 truncate">{displayName}</p>
                            <p className="text-xs text-gray-500 truncate">{displayEmail}</p>
                        </div>
                    )}

                    {/* Logout Button */}
                    <button
                        onClick={handleLogout}
                        disabled={loggingOut}
                        className={`
              flex items-center gap-3 w-full px-3 py-2.5 text-red-600 hover:text-red-700 
              hover:bg-red-50 rounded-lg transition-all duration-200
              ${isCollapsed ? 'justify-center' : ''}
            `}
                        title={isCollapsed ? 'Log out' : undefined}
                    >
                        <LogOut size={20} className={loggingOut ? 'animate-pulse' : ''} />
                        {!isCollapsed && <span className="text-sm font-medium">{loggingOut ? 'Logging out...' : 'Log out'}</span>}
                    </button>

                    {/* Collapse Toggle (Desktop only) */}
                    <button
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        className={`
              hidden lg:flex items-center gap-3 w-full px-3 py-2 mt-2 text-gray-500 hover:text-gray-700 
              hover:bg-gray-50 rounded-lg transition-all duration-200
              ${isCollapsed ? 'justify-center' : ''}
            `}
                    >
                        <ChevronLeft
                            size={20}
                            className={`transition-transform duration-300 ${isCollapsed ? 'rotate-180' : ''}`}
                        />
                        {!isCollapsed && <span className="text-sm">Collapse</span>}
                    </button>
                </div>
            </aside>
        </>
    );
}
