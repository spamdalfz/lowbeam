import { NextResponse } from 'next/server';
import { PREVIEW_COOKIE, VARIANT_COOKIE, isVariant, pickVariant } from './lib/experiment';

// Runs before a page loads. It puts each visitor in version A or B, remembers it
// in a cookie, and serves that version at the same address. Both versions are
// built ahead of time, so there is no delay and no flash of the wrong headline.
export function proxy(request) {
  const url = request.nextUrl.clone();

  // /v/a/... is internal. If someone lands on it, send them to the real address.
  const internal = url.pathname.match(/^\/v\/[ab](\/.*)?$/);
  if (internal) {
    url.pathname = internal[1] || '/';
    return NextResponse.redirect(url, 308);
  }

  // Add ?version=a or ?version=b to any address to check a version by hand. It lasts
  // until the browser closes, and isn't counted in the test (see ExperimentView.jsx).
  const requested = url.searchParams.get('version');
  if (isVariant(requested)) {
    url.searchParams.delete('version');
    const response = NextResponse.redirect(url, 307);
    response.cookies.set(PREVIEW_COOKIE, requested, { sameSite: 'lax', path: '/' });
    return response;
  }

  const preview = request.cookies.get(PREVIEW_COOKIE)?.value;
  const saved = request.cookies.get(VARIANT_COOKIE)?.value;

  // New visitors are assigned from their IP address and browser instead of at random.
  // Someone who blocks cookies would otherwise flip between versions on every request,
  // and Next.js reloads a page over and over when its version keeps changing.
  const assigned = isVariant(saved)
    ? saved
    : pickVariant(`${request.headers.get('x-forwarded-for')} ${request.headers.get('user-agent')}`);
  const variant = isVariant(preview) ? preview : assigned;

  url.pathname = `/v/${variant}${url.pathname === '/' ? '' : url.pathname}`;
  const response = NextResponse.rewrite(url);

  if (assigned !== saved) {
    response.cookies.set(VARIANT_COOKIE, assigned, {
      maxAge: 60 * 60 * 24 * 90,
      sameSite: 'lax',
      path: '/',
    });
  }
  return response;
}

// Skip the Studio, the forms, Next.js files and anything with a file extension.
export const config = {
  matcher: ['/((?!studio|start|api|_next|.*\\..*).*)'],
};
