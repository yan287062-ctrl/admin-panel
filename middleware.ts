import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { ADMIN_COOKIE_NAME, verifyAdminSessionToken } from './lib/admin-auth';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Keep /api/supabase open for the storefront reverse proxy & /api/admin/auth open for login
  if (pathname.startsWith('/api/supabase') || pathname.startsWith('/api/admin/auth')) {
    return NextResponse.next();
  }

  // Strictly protect all other Admin API routes (/api, /api/autofill, /api/admin/data, etc.)
  if (pathname === '/api' || pathname.startsWith('/api/')) {
    const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
    const session = await verifyAdminSessionToken(token);

    if (!session.valid) {
      return NextResponse.json(
        { ok: false, success: false, error: 'Unauthorized: Admin session required' },
        { status: 401 }
      );
    }
  }

  const response = NextResponse.next();
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'no-referrer');
  response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|webp|ico)$).*)'],
};