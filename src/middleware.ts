import { NextRequest, NextResponse } from 'next/server';
import { verifyAccessToken, verifyRefreshToken } from '@/lib/jwt';

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;

  // Public routes (no authentication needed)
  const isPublicRoute =
    path === '/auth/login' ||
    path === '/auth/signup' ||
    path === '/auth/forgot-password' ||
    path === '/';

  // Get tokens from cookies
  const accessToken = request.cookies.get('access_token')?.value;
  const refreshToken = request.cookies.get('refresh_token')?.value;

  // Try to verify access token
  let user = accessToken ? await verifyAccessToken(accessToken) : null;

  // If access token expired/invalid but refresh token exists
  // Don't redirect - let client handle token refresh
  if (!user && refreshToken && !isPublicRoute) {
    const refreshValid = await verifyRefreshToken(refreshToken);
    if (refreshValid) {
      return NextResponse.next();
    }
  }

  // If trying to access protected route without valid tokens
  if (!isPublicRoute && !user) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  // If already logged in and trying to access auth pages
  if (user && (path === '/auth/login' || path === '/auth/signup')) {
    return NextResponse.redirect(new URL('/admin/dashboard', request.url));
  }

  // If on login/signup page with no access token but valid refresh token
  // Verify refresh token and redirect to dashboard
  if (!user && refreshToken && (path === '/auth/login' || path === '/auth/signup')) {
    const refreshValid = await verifyRefreshToken(refreshToken);
    if (refreshValid) {
      return NextResponse.redirect(new URL('/admin/dashboard', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/profile/:path*',
    '/admin',
    '/admin/:path*',
    '/auth/login',
    '/auth/signup',
    '/auth/forgot-password',
  ],
};