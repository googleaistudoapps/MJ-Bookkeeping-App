import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextRequest, NextResponse } from 'next/server';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export function createApiSupabaseClient(request: NextRequest) {
    const response = NextResponse.next();

    return createServerClient(supabaseUrl, supabaseAnonKey, {
        cookies: {
            get(name: string) {
                return request.cookies.get(name)?.value;
            },
            set(name: string, value: string, options: CookieOptions) {
                response.cookies.set({ name, value, ...options });
            },
            remove(name: string, options: CookieOptions) {
                response.cookies.set({ name, value: '', ...options });
            },
        },
    });
}
