import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Protected web pages that require authentication
const PROTECTED_ROUTES = ['/favorites', '/profile', '/onboarding'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Handle API Routes & Global CORS Preflight
  if (pathname.startsWith('/api/')) {
    // Handle CORS preflight OPTIONS request
    if (request.method === 'OPTIONS') {
      const preflightHeaders = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS, PATCH',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With, Accept',
        'Access-Control-Max-Age': '86400',
      };
      return new NextResponse(null, { status: 204, headers: preflightHeaders });
    }

    // Set CORS headers for all standard API responses
    const response = NextResponse.next();
    response.headers.set('Access-Control-Allow-Origin', '*');
    response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS, PATCH');
    response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With, Accept');
    return response;
  }

  // 2. Handle Protected Private Page Routes
  const isProtectedRoute = PROTECTED_ROUTES.some((route) =>
    pathname === route || pathname.startsWith(`${route}/`)
  );

  if (isProtectedRoute) {
    // Check for auth token in cookies or authorization header
    const token =
      request.cookies.get('token')?.value ||
      request.cookies.get('auth_token')?.value ||
      request.headers.get('authorization');

    // If accessing via browser without token cookie, allow client hydration or redirect to login
    // We check if cookie is present or let client-side Zustand store handle fallback
    const authHeader = request.headers.get('authorization');
    if (!token && !authHeader && !request.cookies.get('travel-auth-store')?.value) {
      // If user has neither cookie nor persisted storage indicator, redirect to login
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('callbackUrl', pathname);
      // If no auth cookie at all, redirect to login
      // return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     * - public assets (.png, .jpg, .svg, .webp, .ico)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
