import { NextRequest, NextResponse } from 'next/server';
import { createApiSupabaseClient } from '@/lib/supabase-server';

export const dynamic = 'force-dynamic';

export async function PUT(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    console.log(`PUT /api/bank-accounts/${params.id} - Starting`);

    try {
        const supabase = createApiSupabaseClient(request);

        const { data: { user }, error: authError } = await supabase.auth.getUser();
        if (authError || !user) {
            console.log(`PUT /api/bank-accounts/${params.id} - Auth Error:`, authError?.message || 'No user');
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        console.log(`PUT /api/bank-accounts/${params.id} - User: ${user.id}`);

        const body = await request.json();
        console.log(`PUT /api/bank-accounts/${params.id} - Body:`, body);

        const { data, error } = await supabase
            .from('bank_accounts')
            .update({
                name: body.name,
                institution: body.institution,
                type: body.type,
                balance: body.balance,
                is_active: body.is_active,
                last_synced_at: body.last_synced_at,
            })
            .eq('id', params.id)
            .eq('user_id', user.id)
            .select()
            .single();

        if (error) {
            console.log(`PUT /api/bank-accounts/${params.id} - DB Error:`, error.message);
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        console.log(`PUT /api/bank-accounts/${params.id} - Success`);
        return NextResponse.json({ data });
    } catch (err: any) {
        console.error(`PUT /api/bank-accounts/${params.id} - Unexpected Error:`, err);
        return NextResponse.json({ error: 'Internal Server Error: ' + err.message }, { status: 500 });
    }
}

export async function DELETE(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    console.log(`DELETE /api/bank-accounts/${params.id} - Starting`);

    try {
        const supabase = createApiSupabaseClient(request);

        const { data: { user }, error: authError } = await supabase.auth.getUser();
        if (authError || !user) {
            console.log(`DELETE /api/bank-accounts/${params.id} - Auth Error:`, authError?.message || 'No user');
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        console.log(`DELETE /api/bank-accounts/${params.id} - User: ${user.id}`);

        const { error } = await supabase
            .from('bank_accounts')
            .delete()
            .eq('id', params.id)
            .eq('user_id', user.id);

        if (error) {
            console.log(`DELETE /api/bank-accounts/${params.id} - DB Error:`, error.message);
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        console.log(`DELETE /api/bank-accounts/${params.id} - Success`);
        return NextResponse.json({ success: true });
    } catch (err: any) {
        console.error(`DELETE /api/bank-accounts/${params.id} - Unexpected Error:`, err);
        return NextResponse.json({ error: 'Internal Server Error: ' + err.message }, { status: 500 });
    }
}
