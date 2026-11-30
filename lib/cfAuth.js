// Shared Cloudflare Pages KV Session Auth Helper

export const AUTH_CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      ...AUTH_CORS_HEADERS,
      ...extraHeaders,
    },
  });
}

export function extractBearerToken(request) {
  const authHeader = request.headers.get('Authorization') || '';
  return authHeader.replace(/^Bearer\s+/i, '').trim();
}

export function generateSessionToken() {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export function isPasswordValid(password, env) {
  if (typeof password !== 'string' || !password) return false;
  const expected = env?.ADMIN_PASSWORD || 'Pkr123';
  return password === expected;
}

export async function createAdminSession(env) {
  if (!env?.PORTFOLIO_DB) {
    throw new Error('KV Database binding PORTFOLIO_DB not found');
  }
  const token = generateSessionToken();
  await env.PORTFOLIO_DB.put(
    `session:${token}`,
    JSON.stringify({ role: 'admin', createdAt: new Date().toISOString() }),
    { expirationTtl: SESSION_TTL_SECONDS }
  );
  return token;
}

export async function verifyAdminRequest(request, env) {
  const token = extractBearerToken(request);
  if (!token || !env?.PORTFOLIO_DB) return false;
  const session = await env.PORTFOLIO_DB.get(`session:${token}`);
  return Boolean(session);
}

export async function revokeAdminSession(request, env) {
  const token = extractBearerToken(request);
  if (token && env?.PORTFOLIO_DB) {
    await env.PORTFOLIO_DB.delete(`session:${token}`);
  }
}
