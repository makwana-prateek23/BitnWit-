import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const SESSION_COOKIE_NAME = 'bitnwit_admin_session';
const CANONICAL_HOST = 'www.bitnwit.com';

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const hostHeader = (request.headers.get('host') || request.nextUrl.hostname || '').toLowerCase();
  const hostname = hostHeader.split(':')[0];

  // Canonicalize non-www and production Vercel domain to https://www.bitnwit.com
  // Skip localhost, 127.0.0.1, /api routes, /_next assets, and Google site verification files.
  const isLocal = hostname === 'localhost' || hostname === '127.0.0.1' || hostname.endsWith('.local');
  const isVerificationFile = pathname.startsWith('/google') && pathname.endsWith('.html');

  if (!isLocal && !isVerificationFile && !pathname.startsWith('/api')) {
    if (hostname === 'bitnwit.com' || hostname === 'bitn-wit.vercel.app') {
      const target = new URL(`https://${CANONICAL_HOST}${pathname}${search}`);
      return NextResponse.redirect(target, 308);
    }
  }

  // Admin route authentication guard
  let response = NextResponse.next();

  if (pathname.startsWith('/admin')) {
    if (pathname.startsWith('/admin/login')) {
      const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME)?.value;
      if (sessionCookie && sessionCookie.split('.').length === 3) {
        const url = request.nextUrl.clone();
        url.pathname = '/admin';
        return NextResponse.redirect(url);
      }
    } else {
      const sessionCookie = request.cookies.get(SESSION_COOKIE_NAME)?.value;
      if (!sessionCookie || sessionCookie.split('.').length !== 3) {
        const url = request.nextUrl.clone();
        url.pathname = '/admin/login';
        url.searchParams.set('from', pathname);
        return NextResponse.redirect(url);
      }
    }
  }

  // Prevent preview *.vercel.app deployments from being indexed in Google Search
  if (!isLocal && hostname.endsWith('.vercel.app')) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
