import { NextRequest, NextResponse } from 'next/server';
import { createApiSupabaseClient } from '@/lib/supabase-server';

export async function DELETE(request: NextRequest) {
    const supabase = createApiSupabaseClient(request);

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { confirmText } = body;

    // Require user to type "DELETE" to confirm
    if (confirmText !== 'DELETE') {
        return NextResponse.json({ error: 'Please type DELETE to confirm' }, { status: 400 });
    }

    try {
        // Delete all user data in order (respect foreign keys)

        // 1. Delete transactions
        await supabase
            .from('transactions')
            .delete()
            .eq('user_id', user.id);

        // 2. Delete categories
        await supabase
            .from('categories')
            .delete()
            .eq('user_id', user.id);

        // 3. Delete bank accounts
        await supabase
            .from('bank_accounts')
            .delete()
            .eq('user_id', user.id);

        // 4. Delete profile
        await supabase
            .from('profiles')
            .delete()
            .eq('id', user.id);

        // 5. Sign out user (this will invalidate their session)
        await supabase.auth.signOut();

        // Note: The actual auth.users entry can only be deleted by admin
        // The user's auth account will remain but all data will be gone

        return NextResponse.json({ success: true, message: 'Account data deleted successfully' });
    } catch (error: any) {
        console.error('Delete account error:', error);
        return NextResponse.json({ error: 'Failed to delete account data' }, { status: 500 });
    }
}
