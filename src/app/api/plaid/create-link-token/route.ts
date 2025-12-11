import { NextRequest, NextResponse } from 'next/server';
import { createApiSupabaseClient } from '@/lib/supabase-server';
import { plaidClient, isPlaidConfigured, PLAID_PRODUCTS, PLAID_COUNTRY_CODES } from '@/lib/plaid';

export async function POST(request: NextRequest) {
    // Check if Plaid is configured
    if (!isPlaidConfigured()) {
        return NextResponse.json(
            { error: 'Plaid is not configured. Please add PLAID_CLIENT_ID and PLAID_SECRET to .env.local' },
            { status: 500 }
        );
    }

    const supabase = createApiSupabaseClient(request);

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
        // Create a link token for the user
        const response = await plaidClient.linkTokenCreate({
            user: {
                client_user_id: user.id,
            },
            client_name: 'MJ Bookkeeping',
            products: PLAID_PRODUCTS,
            country_codes: PLAID_COUNTRY_CODES,
            language: 'en',
        });

        return NextResponse.json({ link_token: response.data.link_token });
    } catch (error: any) {
        console.error('Plaid link token error:', error.response?.data || error.message);
        return NextResponse.json(
            { error: 'Failed to create link token' },
            { status: 500 }
        );
    }
}
