import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabase } from '@/lib/supabase';

export async function PUT(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    const supabase = createServerSupabase();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();

    const { data, error } = await supabase
        .from('categories')
        .update({
            name: body.name,
            type: body.type,
            is_tax_deductible: body.is_tax_deductible,
            color: body.color,
        })
        .eq('id', params.id)
        .eq('user_id', user.id)
        .select()
        .single();

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ data });
}

export async function DELETE(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    const supabase = createServerSupabase();

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Check if it's a system category
    const { data: category } = await supabase
        .from('categories')
        .select('is_system')
        .eq('id', params.id)
        .eq('user_id', user.id)
        .single();

    if (category?.is_system) {
        return NextResponse.json({ error: 'Cannot delete system categories' }, { status: 400 });
    }

    const { error } = await supabase
        .from('categories')
        .delete()
        .eq('id', params.id)
        .eq('user_id', user.id);

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
}
