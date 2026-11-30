// Cloudflare Pages Serverless Function: /api/inquiries/:id/read
import { AUTH_CORS_HEADERS, jsonResponse, verifyAdminRequest } from '../../../../lib/cfAuth.js';

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: AUTH_CORS_HEADERS });
}

export async function onRequestPatch(context) {
  const { request, params, env } = context;
  const { id } = params;

  try {
    if (!(await verifyAdminRequest(request, env))) {
      return jsonResponse({ error: 'Unauthorized' }, 401);
    }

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

    return jsonResponse({ success: true });
  } catch (err) {
    return jsonResponse({ error: err.message }, 500);
  }
}
