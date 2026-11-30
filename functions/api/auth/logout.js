// Cloudflare Pages Serverless Function: /api/auth/logout
import { AUTH_CORS_HEADERS, jsonResponse, revokeAdminSession } from '../../../lib/cfAuth.js';

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: AUTH_CORS_HEADERS });
}

export async function onRequestPost(context) {
  const { request, env } = context;
  try {
    await revokeAdminSession(request, env);
  } catch (err) {}
  return jsonResponse({ success: true });
}
