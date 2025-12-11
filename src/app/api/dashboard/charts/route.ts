import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabase } from '@/lib/supabase';

export async function GET(request: NextRequest) {
    const supabase = createServerSupabase();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get last 6 months data
    const months = [];
    const now = new Date();

    for (let i = 5; i >= 0; i--) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const startDate = date.toISOString().split('T')[0];
        const endDate = new Date(date.getFullYear(), date.getMonth() + 1, 0).toISOString().split('T')[0];
        const monthName = date.toLocaleString('default', { month: 'short' });

        months.push({ monthName, startDate, endDate });
    }

    // Fetch data for each month
    const incomeExpenseData = await Promise.all(
        months.map(async ({ monthName, startDate, endDate }) => {
            const { data } = await supabase
                .from('transactions')
                .select('amount, type')
                .eq('user_id', user.id)
                .is('deleted_at', null)
                .gte('date', startDate)
                .lte('date', endDate);

            const income = data?.filter(t => t.type === 'income').reduce((sum, t) => sum + Number(t.amount), 0) || 0;
            const expenses = data?.filter(t => t.type === 'expense').reduce((sum, t) => sum + Number(t.amount), 0) || 0;

            return { month: monthName, income, expenses };
        })
    );

    // Get category breakdown for current month
    const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];
    const currentMonthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().split('T')[0];

    const { data: categoryData } = await supabase
        .from('transactions')
        .select(`
      amount,
      type,
      categories (
        id,
        name,
        color
      )
    `)
        .eq('user_id', user.id)
        .eq('type', 'expense')
        .is('deleted_at', null)
        .gte('date', currentMonthStart)
        .lte('date', currentMonthEnd);

    // Group by category
    const categoryTotals: Record<string, { name: string; value: number; color: string }> = {};

    categoryData?.forEach((txn: any) => {
        const catId = txn.categories?.id || 'uncategorized';
        const catName = txn.categories?.name || 'Uncategorized';
        const catColor = txn.categories?.color || '#6B7280';

        if (!categoryTotals[catId]) {
            categoryTotals[catId] = { name: catName, value: 0, color: catColor };
        }
        categoryTotals[catId].value += Number(txn.amount);
    });

    const categoryBreakdown = Object.values(categoryTotals)
        .sort((a, b) => b.value - a.value)
        .slice(0, 6)
        .map(cat => {
            const total = Object.values(categoryTotals).reduce((sum, c) => sum + c.value, 0);
            return {
                ...cat,
                percentage: total > 0 ? Math.round((cat.value / total) * 100 * 10) / 10 : 0,
            };
        });

    return NextResponse.json({
        data: {
            incomeExpenseData,
            categoryBreakdown,
        },
    });
}
