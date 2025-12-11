'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
    Building2,
    User,
    Briefcase,
    Settings as SettingsIcon,
    Download,
    Trash2,
    Plus,
    Save,
    AlertTriangle,
    CheckCircle,
    Loader2,
    Eye,
    EyeOff,
    X
} from 'lucide-react';
import { DashboardLayout } from '@/components/common';
import { Button, Input, Select, Card, Skeleton, Modal } from '@/components/ui';
import { SettingsSection, BankAccountCard, PlaidLinkButton } from '@/components/settings';
import { useBankAccounts } from '@/hooks';
import { useToast } from '@/contexts/ToastContext';
import { useAuth } from '@/contexts/AuthContext';

export default function SettingsPage() {
    const router = useRouter();
    const { user, profile: authProfile, signOut } = useAuth();
    const { showToast } = useToast();
    const { bankAccounts, loading: accountsLoading, syncAccount, disconnectAccount } = useBankAccounts();

    const [saving, setSaving] = useState(false);
    const [showSuccessBanner, setShowSuccessBanner] = useState(false);
    const [showCenterMessage, setShowCenterMessage] = useState(false);
    const [loading, setLoading] = useState(true);

    // Modal states
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    // Password form
    const [passwordForm, setPasswordForm] = useState({
        newPassword: '',
        confirmPassword: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [changingPassword, setChangingPassword] = useState(false);

    // Delete confirmation
    const [deleteConfirmText, setDeleteConfirmText] = useState('');
    const [deleting, setDeleting] = useState(false);

    const [profileForm, setProfileForm] = useState({
        name: '',
        email: '',
    });
    const [businessForm, setBusinessForm] = useState({
        business_name: '',
        business_ein: '',
        fiscal_year_start: 'January',
    });
    const [preferencesForm, setPreferencesForm] = useState({
        date_format: 'MM/DD/YYYY',
        number_format: 'en-US',
    });

    // Fetch profile data directly from API
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await fetch('/api/profile');
                if (response.ok) {
                    const result = await response.json();
                    if (result.data) {
                        setProfileForm({
                            name: result.data.name || '',
                            email: result.data.email || '',
                        });
                        setBusinessForm({
                            business_name: result.data.business_name || '',
                            business_ein: result.data.business_ein || '',
                            fiscal_year_start: result.data.fiscal_year_start || 'January',
                        });
                        setPreferencesForm({
                            date_format: result.data.date_format || 'MM/DD/YYYY',
                            number_format: result.data.number_format || 'en-US',
                        });
                    }
                }
            } catch (error) {
                console.error('Failed to fetch profile:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    // Also populate from auth profile if available and form is empty
    useEffect(() => {
        if (authProfile && !profileForm.name && !loading) {
            setProfileForm({
                name: authProfile.name || '',
                email: authProfile.email || '',
            });
            setBusinessForm({
                business_name: authProfile.business_name || '',
                business_ein: authProfile.business_ein || '',
                fiscal_year_start: authProfile.fiscal_year_start || 'January',
            });
            setPreferencesForm({
                date_format: authProfile.date_format || 'MM/DD/YYYY',
                number_format: authProfile.number_format || 'en-US',
            });
        }
    }, [authProfile, loading]);

    const handleSyncAccount = async (id: string) => {
        try {
            await syncAccount(id);
            showToast('Account synced successfully!', 'success');
        } catch (error) {
            showToast('Failed to sync account', 'error');
        }
    };

    const handleDisconnectAccount = async (id: string) => {
        if (confirm('Are you sure you want to disconnect this account?')) {
            try {
                await disconnectAccount(id);
                showToast('Account disconnected', 'success');
            } catch (error) {
                showToast('Failed to disconnect account', 'error');
            }
        }
    };

    const handleSaveChanges = async () => {
        setSaving(true);
        try {
            const response = await fetch('/api/profile', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: profileForm.name,
                    business_name: businessForm.business_name,
                    business_ein: businessForm.business_ein,
                    fiscal_year_start: businessForm.fiscal_year_start,
                    date_format: preferencesForm.date_format,
                    number_format: preferencesForm.number_format,
                }),
            });

            if (response.ok) {
                setShowCenterMessage(true);
                setTimeout(() => setShowCenterMessage(false), 2000);
                setShowSuccessBanner(true);
                showToast('Settings saved successfully!', 'success');
            } else {
                const result = await response.json();
                throw new Error(result.error || 'Failed to save');
            }
        } catch (error) {
            console.error('Failed to save settings:', error);
            showToast('Failed to save settings. Please try again.', 'error');
        } finally {
            setSaving(false);
        }
    };

    const handleChangePassword = async () => {
        if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            showToast('Passwords do not match', 'error');
            return;
        }
        if (passwordForm.newPassword.length < 6) {
            showToast('Password must be at least 6 characters', 'error');
            return;
        }

        setChangingPassword(true);
        try {
            const response = await fetch('/api/auth/change-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ newPassword: passwordForm.newPassword }),
            });

            const result = await response.json();

            if (response.ok) {
                showToast('Password changed successfully!', 'success');
                setShowPasswordModal(false);
                setPasswordForm({ newPassword: '', confirmPassword: '' });
            } else {
                showToast(result.error || 'Failed to change password', 'error');
            }
        } catch (error) {
            showToast('Failed to change password', 'error');
        } finally {
            setChangingPassword(false);
        }
    };

    const handleDeleteAccount = async () => {
        if (deleteConfirmText !== 'DELETE') {
            showToast('Please type DELETE to confirm', 'error');
            return;
        }

        setDeleting(true);
        try {
            const response = await fetch('/api/auth/delete-account', {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ confirmText: deleteConfirmText }),
            });

            if (response.ok) {
                showToast('Account deleted successfully', 'success');
                await signOut();
                router.push('/login');
            } else {
                const result = await response.json();
                showToast(result.error || 'Failed to delete account', 'error');
            }
        } catch (error) {
            showToast('Failed to delete account', 'error');
        } finally {
            setDeleting(false);
        }
    };

    const handleExportData = async () => {
        try {
            showToast('Preparing export...', 'info');
            const response = await fetch('/api/reports/export?format=csv');

            if (response.ok) {
                const blob = await response.blob();
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `transactions_export_${new Date().toISOString().split('T')[0]}.csv`;
                document.body.appendChild(a);
                a.click();
                window.URL.revokeObjectURL(url);
                a.remove();
                showToast('Data exported successfully!', 'success');
            } else {
                const result = await response.json();
                showToast(result.error || 'Failed to export data', 'error');
            }
        } catch (error) {
            showToast('Failed to export data', 'error');
        }
    };

    const fiscalYearOptions = [
        { value: 'January', label: 'January' },
        { value: 'February', label: 'February' },
        { value: 'March', label: 'March' },
        { value: 'April', label: 'April' },
        { value: 'July', label: 'July' },
        { value: 'October', label: 'October' },
    ];

    const dateFormatOptions = [
        { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY' },
        { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY' },
        { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD' },
    ];

    const numberFormatOptions = [
        { value: 'en-US', label: 'US (1,234.56)' },
        { value: 'en-GB', label: 'UK (1,234.56)' },
        { value: 'de-DE', label: 'German (1.234,56)' },
    ];

    if (loading) {
        return (
            <DashboardLayout>
                <div className="mb-6">
                    <Skeleton className="h-8 w-32 mb-2" />
                    <Skeleton className="h-4 w-64" />
                </div>
                <div className="space-y-6 max-w-4xl">
                    {[1, 2, 3].map(i => (
                        <Card key={i} variant="elevated" padding="lg">
                            <Skeleton className="h-6 w-40 mb-4" />
                            <div className="grid grid-cols-2 gap-4">
                                <Skeleton className="h-10 w-full" />
                                <Skeleton className="h-10 w-full" />
                            </div>
                        </Card>
                    ))}
                </div>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout>
            {/* Center Screen Success Message */}
            {showCenterMessage && (
                <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
                    <div className="bg-green-500 text-white px-8 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-fadeIn">
                        <CheckCircle size={28} />
                        <span className="text-xl font-semibold">Settings Saved!</span>
                    </div>
                </div>
            )}

            {/* Success Banner at Top */}
            {showSuccessBanner && (
                <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center justify-between animate-fadeIn">
                    <div className="flex items-center gap-3">
                        <CheckCircle size={20} className="text-green-600" />
                        <span className="text-green-700 font-medium">Settings saved successfully!</span>
                    </div>
                    <button
                        onClick={() => setShowSuccessBanner(false)}
                        className="text-green-600 hover:text-green-800"
                    >
                        <X size={18} />
                    </button>
                </div>
            )}

            {/* Change Password Modal */}
            <Modal
                isOpen={showPasswordModal}
                onClose={() => setShowPasswordModal(false)}
                title="Change Password"
                size="sm"
            >
                <div className="space-y-4">
                    <div className="relative">
                        <Input
                            label="New Password"
                            type={showPassword ? 'text' : 'password'}
                            value={passwordForm.newPassword}
                            onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                            placeholder="Enter new password"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-9 text-gray-400 hover:text-gray-600"
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                    <Input
                        label="Confirm Password"
                        type={showPassword ? 'text' : 'password'}
                        value={passwordForm.confirmPassword}
                        onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                        placeholder="Confirm new password"
                    />
                    <div className="flex gap-3 pt-2">
                        <Button
                            variant="outline"
                            onClick={() => setShowPasswordModal(false)}
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="primary"
                            onClick={handleChangePassword}
                            isLoading={changingPassword}
                            className="flex-1"
                        >
                            Change Password
                        </Button>
                    </div>
                </div>
            </Modal>

            {/* Delete Account Modal */}
            <Modal
                isOpen={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                title="Delete Account"
                size="sm"
            >
                <div className="space-y-4">
                    <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                        <div className="flex gap-3">
                            <AlertTriangle className="text-red-500 flex-shrink-0" size={24} />
                            <div>
                                <p className="font-semibold text-red-900">This action cannot be undone!</p>
                                <p className="text-sm text-red-700 mt-1">
                                    This will permanently delete all your data including:
                                </p>
                                <ul className="text-sm text-red-700 mt-2 list-disc pl-4 space-y-1">
                                    <li>All transactions</li>
                                    <li>All categories</li>
                                    <li>All bank account connections</li>
                                    <li>Your profile and settings</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Type <span className="font-bold text-red-600">DELETE</span> to confirm
                        </label>
                        <Input
                            type="text"
                            value={deleteConfirmText}
                            onChange={(e) => setDeleteConfirmText(e.target.value)}
                            placeholder="Type DELETE"
                        />
                    </div>

                    <div className="flex gap-3 pt-2">
                        <Button
                            variant="outline"
                            onClick={() => {
                                setShowDeleteModal(false);
                                setDeleteConfirmText('');
                            }}
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="danger"
                            onClick={handleDeleteAccount}
                            isLoading={deleting}
                            disabled={deleteConfirmText !== 'DELETE'}
                            className="flex-1"
                        >
                            Delete Account
                        </Button>
                    </div>
                </div>
            </Modal>

            {/* Page Header */}
            <div className="mb-6">
                <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Settings</h1>
                <p className="text-gray-500 mt-1">Manage your account and preferences</p>
            </div>

            <div className="space-y-6 max-w-4xl">
                {/* Bank Accounts */}
                <SettingsSection
                    title="Bank Accounts"
                    description="Connect and manage your bank accounts"
                    icon={<Building2 size={20} />}
                >
                    <div className="space-y-4">
                        {bankAccounts.length > 0 ? (
                            bankAccounts.map((account: any) => (
                                <BankAccountCard
                                    key={account.id}
                                    account={{
                                        ...account,
                                        lastSynced: account.last_synced_at || account.lastSynced || new Date().toISOString(),
                                        isActive: account.is_active !== undefined ? account.is_active : true,
                                    }}
                                    onSync={handleSyncAccount}
                                    onDisconnect={handleDisconnectAccount}
                                />
                            ))
                        ) : (
                            <p className="text-gray-500 text-center py-4">No bank accounts connected</p>
                        )}
                        <PlaidLinkButton onSuccess={() => window.location.reload()} />
                    </div>
                </SettingsSection>

                {/* Profile */}
                <SettingsSection
                    title="Profile"
                    description="Update your personal information"
                    icon={<User size={20} />}
                >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                            label="Full Name"
                            type="text"
                            value={profileForm.name}
                            onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                            placeholder="Enter your name"
                        />
                        <Input
                            label="Email Address"
                            type="email"
                            value={profileForm.email || user?.email || ''}
                            disabled
                        />
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-100">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setShowPasswordModal(true)}
                        >
                            Change Password
                        </Button>
                    </div>
                </SettingsSection>

                {/* Business Info */}
                <SettingsSection
                    title="Business Information"
                    description="Your business details for reports"
                    icon={<Briefcase size={20} />}
                >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                            label="Business Name"
                            type="text"
                            value={businessForm.business_name}
                            onChange={(e) => setBusinessForm({ ...businessForm, business_name: e.target.value })}
                            placeholder="Enter business name"
                        />
                        <Input
                            label="EIN / Tax ID"
                            type="text"
                            value={businessForm.business_ein}
                            onChange={(e) => setBusinessForm({ ...businessForm, business_ein: e.target.value })}
                            placeholder="XX-XXXXXXX"
                        />
                        <Select
                            label="Fiscal Year Start"
                            options={fiscalYearOptions}
                            value={businessForm.fiscal_year_start}
                            onChange={(e) => setBusinessForm({ ...businessForm, fiscal_year_start: e.target.value })}
                        />
                    </div>
                </SettingsSection>

                {/* Preferences */}
                <SettingsSection
                    title="Preferences"
                    description="Customize your experience"
                    icon={<SettingsIcon size={20} />}
                >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Select
                            label="Date Format"
                            options={dateFormatOptions}
                            value={preferencesForm.date_format}
                            onChange={(e) => setPreferencesForm({ ...preferencesForm, date_format: e.target.value })}
                        />
                        <Select
                            label="Number Format"
                            options={numberFormatOptions}
                            value={preferencesForm.number_format}
                            onChange={(e) => setPreferencesForm({ ...preferencesForm, number_format: e.target.value })}
                        />
                    </div>
                </SettingsSection>

                {/* Data Management */}
                <SettingsSection
                    title="Data Management"
                    description="Export or delete your data"
                    icon={<Download size={20} />}
                >
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                            <div>
                                <p className="font-medium text-gray-900">Export All Data</p>
                                <p className="text-sm text-gray-500">Download all your transactions as CSV</p>
                            </div>
                            <Button variant="outline" onClick={handleExportData}>
                                <Download size={18} />
                                Export
                            </Button>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-red-50 rounded-xl border border-red-200">
                            <div className="flex items-start gap-3">
                                <AlertTriangle size={20} className="text-red-500 flex-shrink-0 mt-0.5" />
                                <div>
                                    <p className="font-medium text-red-900">Delete Account</p>
                                    <p className="text-sm text-red-600">Permanently delete your account and all data</p>
                                </div>
                            </div>
                            <Button
                                variant="danger"
                                onClick={() => setShowDeleteModal(true)}
                            >
                                <Trash2 size={18} />
                                Delete
                            </Button>
                        </div>
                    </div>
                </SettingsSection>

                {/* Save Button */}
                <div className="flex justify-end pt-4">
                    <Button
                        variant="primary"
                        size="lg"
                        onClick={handleSaveChanges}
                        isLoading={saving}
                    >
                        <Save size={18} />
                        Save Changes
                    </Button>
                </div>
            </div>
        </DashboardLayout>
    );
}
