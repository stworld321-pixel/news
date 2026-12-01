import { NextRequest, NextResponse } from 'next/server';

// The root layout renders <html lang>, but App Router gives it no pathname.
// Pass the edition down as a request header so Tamil pages stop claiming lang="en".
export function middleware(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.set('x-mfn-lang', request.nextUrl.pathname.startsWith('/tamil') ? 'ta' : 'en');
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|images/|icon.svg|site.webmanifest|favicon.ico).*)'],
};
