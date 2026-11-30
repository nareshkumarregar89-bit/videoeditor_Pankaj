// Cloudflare Pages Serverless Function: /api/inquiries
import { AUTH_CORS_HEADERS, jsonResponse, verifyAdminRequest } from '../../lib/cfAuth.js';

const DEFAULT_INQUIRIES = [
  {
    id: 'inq-1795194381766',
    name: 'Arjun Singhania',
    email: 'arjun@singhaniafilms.in',
    projectType: 'Commercial / Brand Film',
    budget: '₹1,50,000 — ₹3,00,000',
    message: 'Hi Pankaj, we are producing a 60s national commercial for an automotive brand. Looking for lead cinematic editing with dynamic match cuts, sound design pacing, and master color finish.',
    status: 'unread',
    createdAt: '2026-11-20T17:06:21.766Z'
  },
  {
    id: 'inq-1718900000001',
    name: 'Karan Malhotra',
    email: 'karan@desiurbanmusic.com',
    projectType: 'Music Video',
    budget: '₹50,000 — ₹1,00,000',
    message: 'Loved your cut on Nocturn! We have a high-energy hip-hop music video. Need fast-paced kinetic editing and film grain emulation curves.',
    status: 'unread',
    createdAt: '2026-11-20T14:30:00.000Z'
  },
  {
    id: 'inq-1718900000002',
    name: 'Pooja Verma',
    email: 'pooja@indiefilms.in',
    projectType: 'Narrative Short',
    budget: '₹75,000 — ₹1,50,000',
    message: 'Hi Pankaj, we have an indie festival short film shot on raw cinema camera rushes. Looking for fine cutting and emotional tempo control.',
    status: 'read',
    createdAt: '2026-11-19T18:15:00.000Z'
  }
];

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: AUTH_CORS_HEADERS });
}

// GET /api/inquiries — Read all inquiries (Admin only)
export async function onRequestGet(context) {
  const { request, env } = context;

  try {
    if (!(await verifyAdminRequest(request, env))) {
      return jsonResponse({ error: 'Unauthorized: Admin authentication required' }, 401);
    }

    let inquiries = DEFAULT_INQUIRIES;

    if (env.PORTFOLIO_DB) {
      const stored = await env.PORTFOLIO_DB.get('inquiries');
      if (stored) {
        inquiries = JSON.parse(stored);
      }
    }

    return jsonResponse(inquiries, 200, { 'Cache-Control': 'no-cache' });
  } catch (err) {
    return jsonResponse({ error: 'Failed to load inquiries', details: err.message }, 500);
  }
}

// POST /api/inquiries — Submit inquiry from public Contact form
export async function onRequestPost(context) {
  const { request, env } = context;

  try {
    const data = await request.json();
    const newInquiry = {
      id: `inq-${Date.now()}`,
      name: data.name || 'Anonymous Client',
      email: data.email || 'noreply@client.com',
      projectType: data.projectType || 'General Inquiry',
      budget: data.budget || 'Custom Scope',
      message: data.message || '',
      status: 'unread',
      createdAt: new Date().toISOString(),
    };

    if (env.PORTFOLIO_DB) {
      const stored = await env.PORTFOLIO_DB.get('inquiries');
      let list = stored ? JSON.parse(stored) : DEFAULT_INQUIRIES;
      list = [newInquiry, ...list];
      await env.PORTFOLIO_DB.put('inquiries', JSON.stringify(list));
    }

    return jsonResponse({ success: true, inquiry: newInquiry }, 201);
  } catch (err) {
    return jsonResponse({ error: 'Failed to record inquiry', details: err.message }, 500);
  }
}
