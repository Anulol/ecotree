import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const protectedDashboardPrefixes = [
  '/dashboard/trees',
  '/dashboard/reports',
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const session = request.cookies.get('ecotree_session')?.value;
  const accountType = request.cookies.get('ecotree_account_type')?.value;

  if (pathname === '/dasboard') {
    const corrected = new URL('/dashboard', request.url);
    return NextResponse.redirect(corrected);
  }

  const requiresAuth = protectedDashboardPrefixes.some((prefix) =>
    pathname.startsWith(prefix),
  );

  if (pathname.startsWith('/dashboard/donor')) {
    if (!session) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('next', pathname);
      return NextResponse.redirect(loginUrl);
    }

    if (accountType !== 'donor') {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  if (requiresAuth && !session) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('next', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/dasboard'],
};
