/**
 * Basic auth gate for BTA dashboards.
 * Set on Vercel Project → Settings → Environment Variables:
 *   BASIC_AUTH_USER (default: bta)
 *   BASIC_AUTH_PASSWORD (required)
 */
export const config = {
  matcher: ['/((?!favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
};

export default function middleware(request) {
  const user = process.env.BASIC_AUTH_USER || 'bta';
  const pass = process.env.BASIC_AUTH_PASSWORD;

  if (!pass) {
    return new Response('Dashboard auth is not configured (BASIC_AUTH_PASSWORD missing).', {
      status: 503,
      headers: { 'content-type': 'text/plain; charset=utf-8' },
    });
  }

  const header = request.headers.get('authorization');
  if (header) {
    const [scheme, encoded] = header.split(' ');
    if (scheme === 'Basic' && encoded) {
      try {
        const decoded = atob(encoded);
        const i = decoded.indexOf(':');
        const u = decoded.slice(0, i);
        const p = decoded.slice(i + 1);
        if (u === user && p === pass) {
          return;
        }
      } catch (_) {}
    }
  }

  return new Response('Authentication required', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="BTA Dashboards", charset="UTF-8"',
      'cache-control': 'no-store',
    },
  });
}
