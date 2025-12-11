import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabase } from '@/lib/supabase';

export async function GET(request: NextRequest) {
    const supabase = createServerSupabase();

    // Get the current user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Parse query parameters
    const searchParams = request.nextUrl.searchParams;
    const search = searchParams.get('search') || '';
    const type = searchParams.get('type') || 'all';
    const categoryId = searchParams.get('categoryId') || 'all';
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');
    const limit = parseInt(searchParams.get('limit') || '50');
    const offset = parseInt(searchParams.get('offset') || '0');

    // Build query
    let query = supabase
        .from('transactions')
        .select(`
      *,
      categories (
        id,
        name,
        type,
        color
      )
    `)
        .eq('user_id', user.id)
        .is('deleted_at', null)
        .order('date', { ascending: false })
        .range(offset, offset + limit - 1);

    // Apply filters
    if (search) {
        query = query.ilike('description', `%${search}%`);
    }
    if (type !== 'all') {
        query = query.eq('type', type);
    }
    if (categoryId !== 'all') {
        query = query.eq('category_id', categoryId);
    }
    if (startDate) {
        query = query.gte('date', startDate);
    }
    if (endDate) {
        query = query.lte('date', endDate);
    }

    const { data, error, count } = await query;

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ data, count });
}

export async function POST(request: NextRequest) {
    const supabase = createServerSupabase();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();

    // Validate required fields
    if (!body.date || !body.amount || !body.description || !body.type) {
        return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const { data, error } = await supabase
        .from('transactions')
        .insert({
            user_id: user.id,
            date: body.date,
            amount: body.amount,
            description: body.description,
            type: body.type,
            category_id: body.category_id || null,
            notes: body.notes || null,
            source: body.source || 'manual',
            bank_account_id: body.bank_account_id || null,
        })
        .select(`
      *,
      categories (
        id,
        name,
        type,
        color
      )
    `)
        .single();

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ data }, { status: 201 });
}
