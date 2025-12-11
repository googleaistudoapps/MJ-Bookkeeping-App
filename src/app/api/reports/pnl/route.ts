import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabase } from '@/lib/supabase';

export async function GET(request: NextRequest) {
    const supabase = createServerSupabase();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const searchParams = request.nextUrl.searchParams;
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');

    // Build query for transactions
    let query = supabase
        .from('transactions')
        .select(`
      amount,
      type,
      categories (
        id,
        name,
        is_tax_deductible
      )
    `)
        .eq('user_id', user.id)
        .is('deleted_at', null);

    if (startDate) {
        query = query.gte('date', startDate);
    }
    if (endDate) {
        query = query.lte('date', endDate);
    }

    const { data: transactions, error } = await query;

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Calculate P&L by category
    const incomeByCategory: Record<string, { category: string; amount: number }> = {};
    const expenseByCategory: Record<string, { category: string; amount: number; isDeductible: boolean }> = {};

    transactions?.forEach((txn: any) => {
        const catName = txn.categories?.name || 'Uncategorized';
        const amount = Number(txn.amount);

        if (txn.type === 'income') {
            if (!incomeByCategory[catName]) {
                incomeByCategory[catName] = { category: catName, amount: 0 };
            }
            incomeByCategory[catName].amount += amount;
        } else {
            if (!expenseByCategory[catName]) {
                expenseByCategory[catName] = {
                    category: catName,
                    amount: 0,
                    isDeductible: txn.categories?.is_tax_deductible || false,
                };
            }
            expenseByCategory[catName].amount += amount;
        }
    });

    const incomeData = Object.values(incomeByCategory).sort((a, b) => b.amount - a.amount);
    const expenseData = Object.values(expenseByCategory).sort((a, b) => b.amount - a.amount);

    const totalIncome = incomeData.reduce((sum, item) => sum + item.amount, 0);
    const totalExpenses = expenseData.reduce((sum, item) => sum + item.amount, 0);
    const netProfit = totalIncome - totalExpenses;

    return NextResponse.json({
        data: {
            incomeData,
            expenseData,
            totalIncome,
            totalExpenses,
            netProfit,
        },
    });
}
