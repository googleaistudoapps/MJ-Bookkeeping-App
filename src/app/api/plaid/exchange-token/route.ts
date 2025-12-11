import { NextRequest, NextResponse } from 'next/server';
import { createApiSupabaseClient } from '@/lib/supabase-server';
import { plaidClient, isPlaidConfigured } from '@/lib/plaid';

export async function POST(request: NextRequest) {
    if (!isPlaidConfigured()) {
        return NextResponse.json(
            { error: 'Plaid is not configured' },
            { status: 500 }
        );
    }

    const supabase = createApiSupabaseClient(request);

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { public_token, metadata } = body;

    if (!public_token) {
        return NextResponse.json({ error: 'Missing public_token' }, { status: 400 });
    }

    try {
        // Exchange public token for access token
        const exchangeResponse = await plaidClient.itemPublicTokenExchange({
            public_token,
        });

        const accessToken = exchangeResponse.data.access_token;
        const itemId = exchangeResponse.data.item_id;

        // Get account details
        const accountsResponse = await plaidClient.accountsGet({
            access_token: accessToken,
        });

        const accounts = accountsResponse.data.accounts;
        const institution = metadata?.institution;

        // Store each account in the database
        const savedAccounts = [];
        for (const account of accounts) {
            const { data, error } = await supabase
                .from('bank_accounts')
                .insert({
                    user_id: user.id,
                    name: account.name,
                    institution: institution?.name || 'Unknown Bank',
                    type: account.type,
                    balance: account.balances.current || 0,
                    plaid_account_id: account.account_id,
                    plaid_access_token: accessToken,
                    plaid_item_id: itemId,
                    is_active: true,
                    last_synced_at: new Date().toISOString(),
                })
                .select()
                .single();

            if (error) {
                console.error('Error saving bank account:', error);
            } else {
                savedAccounts.push(data);
            }
        }

        return NextResponse.json({
            success: true,
            accounts: savedAccounts,
            message: `Successfully connected ${savedAccounts.length} account(s)`,
        });
    } catch (error: any) {
        console.error('Plaid exchange error:', error.response?.data || error.message);
        return NextResponse.json(
            { error: 'Failed to connect bank account' },
            { status: 500 }
        );
    }
}
