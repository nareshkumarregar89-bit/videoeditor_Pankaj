// Cloudflare Pages Serverless Function: /api/inquiries/[id]

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
}

// PATCH /api/inquiries/:id — Toggle read/unread status
export async function onRequestPatch(context) {
  const { params, env } = context;
  const { id } = params;

  try {
    if (env.PORTFOLIO_DB) {
      const stored = await env.PORTFOLIO_DB.get('inquiries');
      if (stored) {
        let list = JSON.parse(stored);
        list = list.map((inq) =>
          inq.id === id ? { ...inq, status: inq.status === 'read' ? 'unread' : 'read' } : inq
        );
        await env.PORTFOLIO_DB.put('inquiries', JSON.stringify(list));
      }
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        ...CORS_HEADERS,
      },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
        ...CORS_HEADERS,
      },
    });
  }
}

// DELETE /api/inquiries/:id
export async function onRequestDelete(context) {
  const { params, env } = context;
  const { id } = params;

  try {
    if (env.PORTFOLIO_DB) {
      const stored = await env.PORTFOLIO_DB.get('inquiries');
      if (stored) {
        let list = JSON.parse(stored);
        list = list.filter((inq) => inq.id !== id);
        await env.PORTFOLIO_DB.put('inquiries', JSON.stringify(list));
      }
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        ...CORS_HEADERS,
      },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
        ...CORS_HEADERS,
      },
    });
  }
}
