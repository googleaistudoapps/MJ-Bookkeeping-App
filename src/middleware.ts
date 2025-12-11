import { NextResponse, type NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
    // For now, allow all requests while Supabase is being configured
    // This middleware will be activated once Supabase credentials are added

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    // Skip auth checking if Supabase is not configured
    if (!supabaseUrl || supabaseUrl === 'your_supabase_project_url') {
        return NextResponse.next();
    }

    // Protected routes - redirect to login if not authenticated
    // For now, we'll do a simple cookie check. Full Supabase auth will work once configured.
    const authCookie = request.cookies.get('sb-access-token') ||
        request.cookies.getAll().find(c => c.name.includes('auth-token'));

    const protectedPaths = ['/dashboard', '/transactions', '/reports', '/categories', '/settings'];
    const isProtectedPath = protectedPaths.some(path =>
        request.nextUrl.pathname.startsWith(path)
    );

    // Auth pages - redirect to dashboard if already authenticated
    const authPaths = ['/login', '/signup'];
    const isAuthPath = authPaths.some(path =>
        request.nextUrl.pathname === path
    );

    // For now, allow access to all pages until Supabase is fully configured
    // Once configured, uncomment the redirect logic below:

    // if (isProtectedPath && !authCookie) {
    //   const redirectUrl = new URL('/login', request.url);
    //   redirectUrl.searchParams.set('redirect', request.nextUrl.pathname);
    //   return NextResponse.redirect(redirectUrl);
    // }

    // if (isAuthPath && authCookie) {
    //   return NextResponse.redirect(new URL('/dashboard', request.url));
    // }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/dashboard/:path*',
        '/transactions/:path*',
        '/reports/:path*',
        '/categories/:path*',
        '/settings/:path*',
        '/login',
        '/signup',
    ],
};
