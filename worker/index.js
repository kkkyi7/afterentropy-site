const PAGES_ORIGIN = 'https://kkkyi7.github.io/afterentropy-site';
const MEDIA_ORIGIN = 'https://github.com/kkkyi7/afterentropy-site/releases/download/media-v1/';
const CACHE_VER = 'v4';
const ALLOWED_MEDIA = new Set([
  'leica-directors-cut.mp4',
  's16-finals.mp4',
  'taolizi-promo.mp4',
  'zenthy-009.mp4',
  'zenthy-stickers.mp4',
  'kungfupunk-clay.mp4',
]);

function withSecurityHeaders(headers) {
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('X-Frame-Options', 'SAMEORIGIN');
  return headers;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // Canonical redirect www -> apex
    if (url.hostname === 'www.afterentropy.win') {
      url.hostname = 'afterentropy.win';
      return Response.redirect(url.toString(), 301);
    }

    // 1. Same-origin edge-cached media proxy for showcase MP4s (supports HTTP Range seeking)
    if (url.pathname.startsWith('/media/')) {
      const filename = url.pathname.slice('/media/'.length);
      if (!ALLOWED_MEDIA.has(filename)) {
        return new Response('Media not found', { status: 404 });
      }

      const rangeHeader = request.headers.get('range');
      const cache = caches.default;
      const cacheKey = new Request(url.origin + url.pathname, { method: 'GET' });

      if (!rangeHeader && request.method === 'GET') {
        const cached = await cache.match(cacheKey);
        if (cached) return cached;
      }

      const upstreamHeaders = new Headers();
      if (rangeHeader) upstreamHeaders.set('Range', rangeHeader);
      upstreamHeaders.set('User-Agent', 'Afterentropy-Edge-Media/1.0');

      const upstream = await fetch(MEDIA_ORIGIN + filename, {
        method: request.method === 'HEAD' ? 'HEAD' : 'GET',
        headers: upstreamHeaders,
        redirect: 'follow',
      });

      if (!upstream.ok && upstream.status !== 206) {
        return new Response('Media upstream error', { status: upstream.status });
      }

      const respHeaders = new Headers();
      respHeaders.set('Content-Type', 'video/mp4');
      respHeaders.set('Accept-Ranges', 'bytes');
      respHeaders.set('Cache-Control', 'public, max-age=31536000, immutable');
      for (const h of ['Content-Length', 'Content-Range', 'ETag', 'Last-Modified']) {
        const val = upstream.headers.get(h);
        if (val) respHeaders.set(h, val);
      }

      const response = new Response(upstream.body, {
        status: upstream.status,
        headers: respHeaders,
      });

      if (!rangeHeader && request.method === 'GET' && upstream.status === 200) {
        ctx.waitUntil(cache.put(cacheKey, response.clone()));
      }
      return response;
    }

    // 2. If native Workers Static Assets binding is present (via cf deploy), use it directly
    if (env && env.ASSETS) {
      const assetResp = await env.ASSETS.fetch(request);
      if (assetResp.status !== 404) {
        const h = withSecurityHeaders(new Headers(assetResp.headers));
        return new Response(assetResp.body, { status: assetResp.status, headers: h });
      }
      const notFound = await env.ASSETS.fetch(new Request(new URL('/404.html', url.origin)));
      if (notFound.ok) {
        return new Response(notFound.body, { status: 404, headers: withSecurityHeaders(new Headers(notFound.headers)) });
      }
      return assetResp;
    }

    // 3. Edge-cached static origin mode (backed by kkkyi7/afterentropy-site GitHub Pages CI/CD)
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method Not Allowed', { status: 405 });
    }

    let path = url.pathname;
    // Normalize directory URLs without trailing slash (no extension)
    const lastSeg = path.split('/').pop() || '';
    if (path !== '/' && !path.endsWith('/') && !lastSeg.includes('.')) {
      url.pathname = path + '/';
      return Response.redirect(url.toString(), 301);
    }

    const isImmutable =
      path.startsWith('/_astro/') ||
      path.startsWith('/images/') ||
      path.startsWith('/demos/pmo/assets/');

    const cache = caches.default;
    const cacheKey = new Request(url.origin + path + '?v=' + CACHE_VER, { method: 'GET' });
    if (request.method === 'GET') {
      const hit = await cache.match(cacheKey);
      if (hit) return hit;
    }

    const upstreamUrl = PAGES_ORIGIN + path;
    let upstream = await fetch(upstreamUrl, {
      method: request.method,
      headers: { 'User-Agent': 'Afterentropy-Edge/1.0' },
      redirect: 'follow',
    });

    if (upstream.status === 404) {
      const nf = await fetch(`${PAGES_ORIGIN}/404.html`, {
        headers: { 'User-Agent': 'Afterentropy-Edge/1.0' },
      });
      const nfHeaders = withSecurityHeaders(new Headers(nf.headers));
      nfHeaders.set('Content-Type', 'text/html; charset=utf-8');
      nfHeaders.set('Cache-Control', 'public, max-age=60');
      return new Response(nf.body, { status: 404, headers: nfHeaders });
    }

    const respHeaders = withSecurityHeaders(new Headers(upstream.headers));
    respHeaders.delete('content-security-policy');
    respHeaders.set(
      'Cache-Control',
      isImmutable
        ? 'public, max-age=31536000, immutable'
        : 'public, max-age=300, stale-while-revalidate=86400'
    );

    const response = new Response(upstream.body, {
      status: upstream.status,
      headers: respHeaders,
    });

    if (request.method === 'GET' && upstream.status === 200) {
      ctx.waitUntil(cache.put(cacheKey, response.clone()));
    }
    return response;
  },
};
