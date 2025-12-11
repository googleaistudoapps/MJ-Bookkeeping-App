import { NextRequest, NextResponse } from 'next/server';
import { createApiSupabaseClient } from '@/lib/supabase-server';
import { plaidClient, isPlaidConfigured } from '@/lib/plaid';

export const dynamic = 'force-dynamic';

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
    const { accountId } = body;

    try {
        // Get the bank account with Plaid credentials
        const { data: bankAccount, error: fetchError } = await supabase
            .from('bank_accounts')
            .select('*')
            .eq('id', accountId)
            .eq('user_id', user.id)
            .single();

        if (fetchError || !bankAccount) {
            return NextResponse.json({ error: 'Bank account not found' }, { status: 404 });
        }

        if (!bankAccount.plaid_access_token) {
            return NextResponse.json({ error: 'Account not connected to Plaid' }, { status: 400 });
        }

        // Sync transactions from Plaid
        const now = new Date();
        const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

        const transactionsResponse = await plaidClient.transactionsGet({
            access_token: bankAccount.plaid_access_token,
            start_date: thirtyDaysAgo.toISOString().split('T')[0],
            end_date: now.toISOString().split('T')[0],
        });

        const transactions = transactionsResponse.data.transactions;
        let importedCount = 0;

        // Get default income and expense categories
        const { data: categories } = await supabase
            .from('categories')
            .select('id, name, type')
            .eq('user_id', user.id);

        const incomeCategory = categories?.find(c => c.name === 'Income') || categories?.find(c => c.type === 'income');
        const expenseCategory = categories?.find(c => c.name === 'Other Expenses') || categories?.find(c => c.type === 'expense');

        // Import transactions
        for (const txn of transactions) {
            // Check if transaction already exists
            const { data: existing } = await supabase
                .from('transactions')
                .select('id')
                .eq('user_id', user.id)
                .eq('plaid_transaction_id', txn.transaction_id)
                .single();

            if (!existing) {
                // Negative amounts in Plaid = money out (expense)
                // Positive amounts = money in (income)
                const isExpense = txn.amount > 0;

                await supabase
                    .from('transactions')
                    .insert({
                        user_id: user.id,
                        bank_account_id: bankAccount.id,
                        plaid_transaction_id: txn.transaction_id,
                        date: txn.date,
                        description: txn.name || txn.merchant_name || 'Unknown',
                        amount: Math.abs(txn.amount),
                        type: isExpense ? 'expense' : 'income',
                        category_id: isExpense ? expenseCategory?.id : incomeCategory?.id,
                        source: 'plaid',
                        notes: txn.merchant_name ? `Merchant: ${txn.merchant_name}` : null,
                    });

                importedCount++;
            }
        }

        // Update last synced timestamp and balance
        const accountInfo = transactionsResponse.data.accounts.find(
            a => a.account_id === bankAccount.plaid_account_id
        );

        await supabase
            .from('bank_accounts')
            .update({
                last_synced_at: new Date().toISOString(),
                balance: accountInfo?.balances.current || bankAccount.balance,
            })
            .eq('id', accountId);

        return NextResponse.json({
            success: true,
            imported: importedCount,
            total: transactions.length,
            message: `Synced ${importedCount} new transactions`,
        });
    } catch (error: any) {
        console.error('Plaid sync error:', error.response?.data || error.message);
        return NextResponse.json(
            { error: 'Failed to sync transactions' },
            { status: 500 }
        );
    }
}
