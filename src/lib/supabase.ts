import { createBrowserClient } from '@supabase/ssr';
import { SupabaseClient } from '@supabase/supabase-js';
import { Database } from '@/types/database';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Check if Supabase is properly configured
export const isSupabaseConfigured = () => {
    return (
        supabaseUrl &&
        supabaseUrl !== 'your_supabase_project_url' &&
        supabaseUrl.includes('supabase') &&
        supabaseAnonKey &&
        supabaseAnonKey !== 'your_supabase_anon_key' &&
        supabaseAnonKey.length > 20
    );
};

// Client-side Supabase client using SSR-compatible browser client
// This properly handles cookies for authentication
let browserClient: SupabaseClient<Database> | null = null;

export function createClientSupabase(): SupabaseClient<Database> | null {
    if (!isSupabaseConfigured()) {
        return null;
    }

    if (!browserClient) {
        browserClient = createBrowserClient<Database>(supabaseUrl, supabaseAnonKey);
    }

    return browserClient;
}

// Export for backwards compatibility - use createClientSupabase() instead
export const supabase = isSupabaseConfigured()
    ? createBrowserClient<Database>(supabaseUrl, supabaseAnonKey)
    : null;

// Helper to get supabase url and key for API routes
export const getSupabaseConfig = () => ({
    url: supabaseUrl,
    anonKey: supabaseAnonKey,
});
