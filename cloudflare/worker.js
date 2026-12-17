const ALLOWED_ORIGINS = new Set([
  'https://socheat-ntti7lab.github.io'
]);

function responseHeaders(origin) {
  const headers = new Headers({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Vary': 'Origin'
  });

  if (ALLOWED_ORIGINS.has(origin)) {
    headers.set('Access-Control-Allow-Origin', origin);
    headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    headers.set('Access-Control-Allow-Headers', 'Content-Type');
  }

  return headers;
}

function jsonResponse(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: responseHeaders(origin)
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') || '';

    if (request.method === 'OPTIONS') {
      if (!ALLOWED_ORIGINS.has(origin)) {
        return new Response(null, { status: 403 });
      }
      return new Response(null, {
        status: 204,
        headers: responseHeaders(origin)
      });
    }

    if (url.pathname === '/stats' && request.method === 'GET') {
      try {
        const row = await env.DB
          .prepare('SELECT total_visits FROM public_visit_counter WHERE id = 1')
          .first();
        if (!row) {
          return jsonResponse({ error: 'Visit counter is not initialized.' }, 503, origin);
        }
        return jsonResponse({ totalVisits: row.total_visits }, 200, origin);
      } catch (error) {
        console.error('Unable to read public visit count:', error);
        return jsonResponse({ error: 'Unable to read visit count.' }, 500, origin);
      }
    }

    if (url.pathname === '/visit' && request.method === 'POST') {
      if (!ALLOWED_ORIGINS.has(origin)) {
        return jsonResponse({ error: 'Origin not allowed.' }, 403, origin);
      }

      try {
        await env.DB
          .prepare('UPDATE public_visit_counter SET total_visits = total_visits + 1 WHERE id = 1')
          .run();
        const row = await env.DB
          .prepare('SELECT total_visits FROM public_visit_counter WHERE id = 1')
          .first();
        if (!row) {
          return jsonResponse({ error: 'Visit counter is not initialized.' }, 503, origin);
        }
        return jsonResponse({ totalVisits: row.total_visits }, 200, origin);
      } catch (error) {
        console.error('Unable to increment public visit count:', error);
        return jsonResponse({ error: 'Unable to increment visit count.' }, 500, origin);
      }
    }

    if (url.pathname === '/stats' || url.pathname === '/visit') {
      return jsonResponse({ error: 'Method not allowed.' }, 405, origin);
    }

    return jsonResponse({ error: 'Not found.' }, 404, origin);
  }
};
