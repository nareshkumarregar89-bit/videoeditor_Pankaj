// Cloudflare Pages Serverless Function: /api/media/:id

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function onRequestGet(context) {
  const { params, env } = context;
  const id = params.id;

  if (!id || !env.PORTFOLIO_DB) {
    return new Response('Not found', { status: 404, headers: CORS_HEADERS });
  }

  try {
    const { value, metadata } = await env.PORTFOLIO_DB.getWithMetadata(`media:${id}`, 'arrayBuffer');
    if (!value) {
      return new Response('Media not found', { status: 404, headers: CORS_HEADERS });
    }

    return new Response(value, {
      status: 200,
      headers: {
        'Content-Type': (metadata && metadata.contentType) || 'image/jpeg',
        'Cache-Control': 'public, max-age=31536000, immutable',
        ...CORS_HEADERS,
      },
    });
  } catch (err) {
    return new Response('Failed to load media', { status: 500, headers: CORS_HEADERS });
  }
}
