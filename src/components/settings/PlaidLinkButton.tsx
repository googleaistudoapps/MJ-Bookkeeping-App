'use client';

import { useState, useCallback, useEffect } from 'react';
import { usePlaidLink, PlaidLinkOptions, PlaidLinkOnSuccess } from 'react-plaid-link';
import { Button } from '@/components/ui';
import { Plus, Building2, Loader2, AlertCircle } from 'lucide-react';
import { useToast } from '@/contexts/ToastContext';

interface PlaidLinkButtonProps {
    onSuccess?: () => void;
    className?: string;
}

export default function PlaidLinkButton({ onSuccess, className }: PlaidLinkButtonProps) {
    const { showToast } = useToast();
    const [linkToken, setLinkToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [connecting, setConnecting] = useState(false);

    // Fetch link token on mount
    useEffect(() => {
        const fetchLinkToken = async () => {
            try {
                const response = await fetch('/api/plaid/create-link-token', {
                    method: 'POST',
                });

                const data = await response.json();

                if (response.ok && data.link_token) {
                    setLinkToken(data.link_token);
                    setError(null);
                } else {
                    setError(data.error || 'Failed to initialize bank connection');
                }
            } catch (err) {
                setError('Failed to initialize bank connection');
            } finally {
                setLoading(false);
            }
        };

        fetchLinkToken();
    }, []);

    // Handle successful Plaid Link connection
    const handleSuccess = useCallback<PlaidLinkOnSuccess>(
        async (publicToken, metadata) => {
            setConnecting(true);
            try {
                const response = await fetch('/api/plaid/exchange-token', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        public_token: publicToken,
                        metadata: metadata,
                    }),
                });

                const data = await response.json();

                if (response.ok) {
                    showToast(data.message || 'Bank account connected successfully!', 'success');
                    onSuccess?.();
                } else {
                    showToast(data.error || 'Failed to connect bank account', 'error');
                }
            } catch (err) {
                showToast('Failed to connect bank account', 'error');
            } finally {
                setConnecting(false);
            }
        },
        [showToast, onSuccess]
    );

    const config: PlaidLinkOptions = {
        token: linkToken,
        onSuccess: handleSuccess,
        onExit: (err) => {
            if (err) {
                console.log('Plaid Link exit error:', err);
            }
        },
    };

    const { open, ready } = usePlaidLink(config);

    if (loading) {
        return (
            <Button variant="outline" className={className} disabled>
                <Loader2 size={18} className="animate-spin" />
                Loading...
            </Button>
        );
    }

    if (error) {
        return (
            <div className={`flex items-center gap-2 p-4 bg-yellow-50 border border-yellow-200 rounded-lg ${className}`}>
                <AlertCircle size={18} className="text-yellow-600" />
                <div className="flex-1">
                    <p className="text-sm text-yellow-800">{error}</p>
                    <p className="text-xs text-yellow-600 mt-1">
                        Add PLAID_CLIENT_ID and PLAID_SECRET to your .env.local file
                    </p>
                </div>
            </div>
        );
    }

    return (
        <Button
            variant="outline"
            className={`w-full ${className}`}
            onClick={() => open()}
            disabled={!ready || connecting}
        >
            {connecting ? (
                <>
                    <Loader2 size={18} className="animate-spin" />
                    Connecting...
                </>
            ) : (
                <>
                    <Building2 size={18} />
                    <Plus size={14} />
                    Connect Bank Account
                </>
            )}
        </Button>
    );
}
