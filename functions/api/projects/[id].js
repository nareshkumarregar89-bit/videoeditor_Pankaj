// Cloudflare Pages Serverless Function: /api/projects/:id
import { AUTH_CORS_HEADERS, jsonResponse, verifyAdminRequest } from '../../../lib/cfAuth.js';

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: AUTH_CORS_HEADERS });
}

// PUT /api/projects/:id — Update single project (Admin only)
export async function onRequestPut(context) {
  const { request, params, env } = context;
  const id = params.id;

  try {
    if (!(await verifyAdminRequest(request, env))) {
      return jsonResponse({ error: 'Unauthorized' }, 401);
    }

    if (!env.PORTFOLIO_DB) {
      return jsonResponse({ error: 'KV DB not bound' }, 500);
    }

    const updatedData = await request.json();
    const raw = await env.PORTFOLIO_DB.get('projects');
    let projects = raw ? JSON.parse(raw) : [];

    projects = projects.map((p) => (p.id === id ? { ...p, ...updatedData } : p));
    await env.PORTFOLIO_DB.put('projects', JSON.stringify(projects));

    return jsonResponse({ success: true, message: 'Project updated in KV', id });
  } catch (err) {
    return jsonResponse({ error: err.message }, 500);
  }
}

// DELETE /api/projects/:id — Delete project (Admin only)
export async function onRequestDelete(context) {
  const { request, params, env } = context;
  const id = params.id;

  try {
    if (!(await verifyAdminRequest(request, env))) {
      return jsonResponse({ error: 'Unauthorized' }, 401);
    }

    if (!env.PORTFOLIO_DB) {
      return jsonResponse({ error: 'KV DB not bound' }, 500);
    }

    const raw = await env.PORTFOLIO_DB.get('projects');
    let projects = raw ? JSON.parse(raw) : [];

    projects = projects.filter((p) => p.id !== id);
    await env.PORTFOLIO_DB.put('projects', JSON.stringify(projects));

    return jsonResponse({ success: true, message: 'Project deleted from KV', id });
  } catch (err) {
    return jsonResponse({ error: err.message }, 500);
  }
}
