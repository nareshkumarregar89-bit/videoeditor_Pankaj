// Cloudflare Pages Serverless Function: /api/auth/login
import {
  AUTH_CORS_HEADERS,
  createAdminSession,
  isPasswordValid,
  jsonResponse,
} from '../../../lib/cfAuth.js';

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: AUTH_CORS_HEADERS });
}

export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    const body = await request.json();
    const password = body ? body.password : '';

    if (isPasswordValid(password, env)) {
      const token = await createAdminSession(env);
      return jsonResponse({
        success: true,
        token,
        message: 'Authentication successful',
      });
    }

    return jsonResponse(
      {
        success: false,
        message: 'Invalid security passkey. Access denied.',
      },
      401
    );
  } catch (err) {
    return jsonResponse({ error: 'Auth failed', details: err.message }, 500);
  }
}
