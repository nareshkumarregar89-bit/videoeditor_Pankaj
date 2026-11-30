// Cloudflare Pages Serverless Function: /api/auth/verify
import { AUTH_CORS_HEADERS, jsonResponse, verifyAdminRequest } from '../../../lib/cfAuth.js';

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: AUTH_CORS_HEADERS });
}

export async function onRequestGet(context) {
  const { request, env } = context;
  const ok = await verifyAdminRequest(request, env);
  if (!ok) {
    return jsonResponse({ authenticated: false }, 401);
  }
  return jsonResponse({ authenticated: true }, 200, { 'Cache-Control': 'no-store' });
}
