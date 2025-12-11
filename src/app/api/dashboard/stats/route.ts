import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabase } from '@/lib/supabase';

export async function GET(request: NextRequest) {
    const supabase = createServerSupabase();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const now = new Date();
    const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];
    const currentMonthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().split('T')[0];
    const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1).toISOString().split('T')[0];
    const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0).toISOString().split('T')[0];

    // Get current month transactions
    const { data: currentMonthTxns } = await supabase
        .from('transactions')
        .select('amount, type')
        .eq('user_id', user.id)
        .is('deleted_at', null)
        .gte('date', currentMonthStart)
        .lte('date', currentMonthEnd);

    // Get last month transactions
    const { data: lastMonthTxns } = await supabase
        .from('transactions')
        .select('amount, type')
        .eq('user_id', user.id)
        .is('deleted_at', null)
        .gte('date', lastMonthStart)
        .lte('date', lastMonthEnd);

    // Get bank account balances
    const { data: bankAccounts } = await supabase
        .from('bank_accounts')
        .select('balance')
        .eq('user_id', user.id)
        .eq('is_active', true);

    // Calculate current month stats
    const currentIncome = currentMonthTxns?.filter(t => t.type === 'income').reduce((sum, t) => sum + Number(t.amount), 0) || 0;
    const currentExpenses = currentMonthTxns?.filter(t => t.type === 'expense').reduce((sum, t) => sum + Number(t.amount), 0) || 0;
    const currentProfit = currentIncome - currentExpenses;

    // Calculate last month stats
    const lastIncome = lastMonthTxns?.filter(t => t.type === 'income').reduce((sum, t) => sum + Number(t.amount), 0) || 0;
    const lastExpenses = lastMonthTxns?.filter(t => t.type === 'expense').reduce((sum, t) => sum + Number(t.amount), 0) || 0;
    const lastProfit = lastIncome - lastExpenses;

    // Calculate total cash balance
    const cashBalance = bankAccounts?.reduce((sum, acc) => sum + Number(acc.balance), 0) || 0;

    // Calculate percentage changes
    const calculateChange = (current: number, previous: number) => {
        if (previous === 0) return current > 0 ? 100 : 0;
        return ((current - previous) / previous) * 100;
    };

    const stats = {
        cashBalance,
        monthlyIncome: currentIncome,
        monthlyExpenses: currentExpenses,
        netProfit: currentProfit,
        cashBalanceChange: 0, // Would need historical data for this
        incomeChange: calculateChange(currentIncome, lastIncome),
        expenseChange: calculateChange(currentExpenses, lastExpenses),
        profitChange: calculateChange(currentProfit, lastProfit),
    };

    return NextResponse.json({ data: stats });
}
