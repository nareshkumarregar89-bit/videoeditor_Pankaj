// Cloudflare Pages Serverless Function: /api/projects
import { AUTH_CORS_HEADERS, jsonResponse, verifyAdminRequest } from '../../lib/cfAuth.js';

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: AUTH_CORS_HEADERS });
}

// GET /api/projects — Public read from Cloudflare KV
export async function onRequestGet(context) {
  const { env } = context;

  try {
    let projectsData = null;

    if (env.PORTFOLIO_DB) {
      projectsData = await env.PORTFOLIO_DB.get('projects');
    }

    if (!projectsData) {
      return jsonResponse({ error: 'No projects in database' }, 404);
    }

    return new Response(projectsData, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache',
        ...AUTH_CORS_HEADERS,
      },
    });
  } catch (err) {
    return jsonResponse({ error: 'Database read failed', details: err.message }, 500);
  }
}

// POST /api/projects — Save projects array or add single project (Admin only)
export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    if (!(await verifyAdminRequest(request, env))) {
      return jsonResponse({ error: 'Unauthorized: Admin authentication required' }, 401);
    }

    if (!env.PORTFOLIO_DB) {
      return jsonResponse({ error: 'KV Database binding PORTFOLIO_DB not found' }, 500);
    }

    const payload = await request.json();

    let currentProjects = [];
    const raw = await env.PORTFOLIO_DB.get('projects');
    if (raw) {
      try {
        currentProjects = JSON.parse(raw);
      } catch (e) {}
    }

    let updatedProjects = [];

    if (Array.isArray(payload)) {
      updatedProjects = payload;
    } else if (payload && Array.isArray(payload.projects)) {
      updatedProjects = payload.projects;
    } else if (payload && payload.id) {
      const existingIdx = currentProjects.findIndex((p) => p.id === payload.id);
      if (existingIdx >= 0) {
        currentProjects[existingIdx] = { ...currentProjects[existingIdx], ...payload };
        updatedProjects = currentProjects;
      } else {
        updatedProjects = [payload, ...currentProjects];
      }
    } else {
      return jsonResponse({ error: 'Invalid payload: array or project object expected' }, 400);
    }

    await env.PORTFOLIO_DB.put('projects', JSON.stringify(updatedProjects));

    return jsonResponse({
      success: true,
      message: 'Saved to Cloudflare KV Database',
      count: updatedProjects.length,
      projects: updatedProjects,
      updatedAt: new Date().toISOString(),
    });
  } catch (err) {
    return jsonResponse({ error: 'Database write failed', details: err.message }, 500);
  }
}
