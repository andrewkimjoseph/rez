import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { pathWithRedirect, safeRedirectTarget } from '@/lib/safe-redirect';

const PUBLIC_PATHS = ['/sign-in', '/terms-of-service', '/privacy-policy', '/about'];

function destinationUrl(request: NextRequest, path: string): URL {
  return new URL(path, request.url);
}

function withNoIndex(response: NextResponse): NextResponse {
  response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return response;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === '/terms-of-service') {
    return withNoIndex(
      NextResponse.redirect('https://thecanvassing.xyz/rez/terms', 301),
    );
  }

  if (pathname === '/privacy-policy') {
    return withNoIndex(
      NextResponse.redirect('https://thecanvassing.xyz/rez/privacy', 301),
    );
  }

  if (pathname === '/') {
    const dashboardUrl = new URL('/dashboard', request.url);
    return withNoIndex(NextResponse.redirect(dashboardUrl));
  }

  if (PUBLIC_PATHS.some((path) => pathname.startsWith(path))) {
    if (pathname === '/sign-in') {
      const token = request.cookies.get('firebaseToken');
      if (token) {
        const redirectTarget = safeRedirectTarget(request.nextUrl.searchParams.get('redirect'));
        const orgId = request.cookies.get('organizationId');
        if (!orgId) {
          const onboardingUrl = destinationUrl(
            request,
            pathWithRedirect('/organization-onboarding', redirectTarget),
          );
          return withNoIndex(NextResponse.redirect(onboardingUrl));
        }
        const destination = destinationUrl(request, redirectTarget ?? '/dashboard');
        return withNoIndex(NextResponse.redirect(destination));
      }
    }
    return withNoIndex(NextResponse.next());
  }

  const token = request.cookies.get('firebaseToken');
  if (!token) {
    const requested = `${pathname}${request.nextUrl.search}`;
    const signInUrl = destinationUrl(
      request,
      pathWithRedirect('/sign-in', safeRedirectTarget(requested)),
    );
    return withNoIndex(NextResponse.redirect(signInUrl));
  }

  const orgId = request.cookies.get('organizationId');
  const redirectTarget = safeRedirectTarget(request.nextUrl.searchParams.get('redirect'));
  if (orgId && pathname === '/organization-onboarding') {
    const destination = destinationUrl(request, redirectTarget ?? '/dashboard');
    return withNoIndex(NextResponse.redirect(destination));
  }
  if (!orgId && pathname !== '/organization-onboarding') {
    const requested = `${pathname}${request.nextUrl.search}`;
    const onboardingUrl = destinationUrl(
      request,
      pathWithRedirect(
        '/organization-onboarding',
        safeRedirectTarget(requested) ?? redirectTarget,
      ),
    );
    return withNoIndex(NextResponse.redirect(onboardingUrl));
  }

  return withNoIndex(NextResponse.next());
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)',
  ],
};
