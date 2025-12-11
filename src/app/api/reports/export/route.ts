import { NextRequest, NextResponse } from 'next/server';
import { createApiSupabaseClient } from '@/lib/supabase-server';

export async function GET(request: NextRequest) {
    const supabase = createApiSupabaseClient(request);

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const searchParams = request.nextUrl.searchParams;
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');
    const format = searchParams.get('format') || 'json';

    // Build query
    let query = supabase
        .from('transactions')
        .select(`
      id,
      date,
      description,
      amount,
      type,
      notes,
      source,
      categories (
        name
      )
    `)
        .eq('user_id', user.id)
        .is('deleted_at', null)
        .order('date', { ascending: false });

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

    if (format === 'csv') {
        // Generate CSV
        const headers = ['Date', 'Description', 'Category', 'Type', 'Amount', 'Notes'];
        const rows = transactions?.map((txn: any) => [
            txn.date,
            `"${(txn.description || '').replace(/"/g, '""')}"`,
            txn.categories?.name || 'Uncategorized',
            txn.type,
            txn.type === 'income' ? txn.amount : -txn.amount,
            txn.notes ? `"${txn.notes.replace(/"/g, '""')}"` : '',
        ]) || [];

        const csv = [headers.join(','), ...rows.map((row: (string | number)[]) => row.join(','))].join('\n');

        return new NextResponse(csv, {
            headers: {
                'Content-Type': 'text/csv',
                'Content-Disposition': `attachment; filename="transactions_export_${new Date().toISOString().split('T')[0]}.csv"`,
            },
        });
    }

    return NextResponse.json({ data: transactions });
}
