// Cloudflare Pages Serverless Function: /api/site-content
import { AUTH_CORS_HEADERS, jsonResponse, verifyAdminRequest } from '../../lib/cfAuth.js';

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: AUTH_CORS_HEADERS });
}

// GET /api/site-content — Public read of editable site copy & photo URLs
export async function onRequestGet(context) {
  const { env } = context;

  try {
    let content = null;
    if (env.PORTFOLIO_DB) {
      const raw = await env.PORTFOLIO_DB.get('site_content');
      if (raw) {
        content = JSON.parse(raw);
      }
    }

    return jsonResponse({ content }, 200, { 'Cache-Control': 'no-cache' });
  } catch (err) {
    return jsonResponse({ error: 'Site content read failed', details: err.message }, 500);
  }
}

async function handleSave(context) {
  const { request, env } = context;

  try {
    if (!(await verifyAdminRequest(request, env))) {
      return jsonResponse({ error: 'Unauthorized: Admin authentication required' }, 401);
    }

    if (!env.PORTFOLIO_DB) {
      return jsonResponse({ error: 'KV Database binding PORTFOLIO_DB not found' }, 500);
    }

    const payload = await request.json();
    const content = payload && payload.content ? payload.content : payload;

    if (!content || typeof content !== 'object' || Array.isArray(content)) {
      return jsonResponse({ error: 'Invalid site content payload' }, 400);
    }

    await env.PORTFOLIO_DB.put('site_content', JSON.stringify(content));

    return jsonResponse({
      success: true,
      message: 'Site content saved to Cloudflare KV Database',
      content,
      updatedAt: new Date().toISOString(),
    });
  } catch (err) {
    return jsonResponse({ error: 'Site content write failed', details: err.message }, 500);
  }
}

export const onRequestPut = handleSave;
export const onRequestPost = handleSave;
