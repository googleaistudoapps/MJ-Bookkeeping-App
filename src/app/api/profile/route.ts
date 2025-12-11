import { NextRequest, NextResponse } from 'next/server';
import { createApiSupabaseClient } from '@/lib/supabase-server';

export async function GET(request: NextRequest) {
    const supabase = createApiSupabaseClient(request);

    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
        console.log('Profile GET - Auth error:', authError?.message || 'No user');
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    console.log('Profile GET - User:', user.id);

    const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

    if (error) {
        console.log('Profile GET - DB error:', error.message);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ data });
}

export async function PUT(request: NextRequest) {
    const supabase = createApiSupabaseClient(request);

    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
        console.log('Profile PUT - Auth error:', authError?.message || 'No user');
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    console.log('Profile PUT - User:', user.id);

    const body = await request.json();
    console.log('Profile PUT - Body:', body);

    const { data, error } = await supabase
        .from('profiles')
        .update({
            name: body.name,
            business_name: body.business_name,
            business_ein: body.business_ein,
            fiscal_year_start: body.fiscal_year_start,
            date_format: body.date_format,
            number_format: body.number_format,
            updated_at: new Date().toISOString(),
        })
        .eq('id', user.id)
        .select()
        .single();

    if (error) {
        console.log('Profile PUT - DB error:', error.message);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

    console.log('Profile PUT - Success:', data);
    return NextResponse.json({ data });
}
