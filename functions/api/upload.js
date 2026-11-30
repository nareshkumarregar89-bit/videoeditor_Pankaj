// Cloudflare Pages Serverless Function: /api/upload
import { AUTH_CORS_HEADERS, jsonResponse, verifyAdminRequest } from '../../lib/cfAuth.js';

const MAX_BYTES = 10 * 1024 * 1024; // 10MB safe under Cloudflare KV 25MB value limit

function getExtension(file) {
  const mime = (file.type || '').toLowerCase();
  if (mime.includes('webp')) return 'webp';
  if (mime.includes('png')) return 'png';
  if (mime.includes('gif')) return 'gif';
  if (mime.includes('svg')) return 'svg';
  if (mime.includes('jpeg') || mime.includes('jpg')) return 'jpg';
  const match = (file.name || '').match(/\.([a-z0-9]+)$/i);
  return match ? match[1].toLowerCase() : 'jpg';
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: AUTH_CORS_HEADERS });
}

// POST /api/upload — Store uploaded image in Cloudflare KV (Admin only)
export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    if (!(await verifyAdminRequest(request, env))) {
      return jsonResponse({ error: 'Unauthorized: Admin authentication required' }, 401);
    }

    if (!env.PORTFOLIO_DB) {
      return jsonResponse({ error: 'KV Database binding PORTFOLIO_DB not found' }, 500);
    }

    const formData = await request.formData();
    const file = formData.get('image');

    if (!file || typeof file.arrayBuffer !== 'function') {
      return jsonResponse({ error: 'No image file uploaded' }, 400);
    }

    if (file.type && !file.type.startsWith('image/')) {
      return jsonResponse({ error: 'Only image files are allowed' }, 400);
    }

    const buffer = await file.arrayBuffer();
    if (buffer.byteLength > MAX_BYTES) {
      return jsonResponse({ error: 'Image size exceeds 10MB limit' }, 400);
    }

    const ext = getExtension(file);
    const id = `img-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

    await env.PORTFOLIO_DB.put(`media:${id}`, buffer, {
      metadata: {
        contentType: file.type || 'image/jpeg',
        filename: file.name || id,
        uploadedAt: new Date().toISOString(),
      },
    });

    return jsonResponse({
      success: true,
      url: `/api/media/${id}`,
      id,
    });
  } catch (err) {
    return jsonResponse({ error: 'Upload failed', details: err.message }, 500);
  }
}
