import { NextResponse } from 'next/server';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { requireAdmin } from '@/lib/auth';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';

export const dynamic = 'force-dynamic';

const LOCAL_ENQUIRIES_PATH = path.join(process.cwd(), 'content', 'enquiries.json');

async function readLocalEnquiries() {
  try {
    const raw = await fs.readFile(LOCAL_ENQUIRIES_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeLocalEnquiries(items) {
  await fs.mkdir(path.dirname(LOCAL_ENQUIRIES_PATH), { recursive: true });
  await fs.writeFile(LOCAL_ENQUIRIES_PATH, JSON.stringify(items, null, 2), 'utf8');
}

// GET /api/enquiries
// Authenticated endpoint for Admin Portal to view guest list, subscribers, and enquiries
export async function GET(req) {
  const admin = requireAdmin(req.headers.get('cookie'));
  if (!admin) {
    return NextResponse.json({ success: false, error: 'Unauthorized. Staff session required.' }, { status: 401 });
  }

  const localItems = await readLocalEnquiries();

  try {
    const { getDb } = await import('@/lib/db/mongodb');
    const db = await getDb();
    const mongoItems = await db
      .collection('enquiries')
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    const merged = [...mongoItems, ...localItems].sort(
      (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
    return NextResponse.json({ success: true, enquiries: merged });
  } catch (error) {
    console.warn('[enquiries] Mongo read failed, serving local enquiries:', error.message);
    const sorted = [...localItems].sort(
      (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
    return NextResponse.json({ success: true, enquiries: sorted, source: 'local-fallback' });
  }
}

// POST /api/enquiries
// Body: { kind: 'enquiry'|'newsletter'|'contact', name?, email, phone?, topics?[], listing?, message?, source? }
// Persists to Mongo `enquiries` collection, falling back to content/enquiries.json if Atlas is unreachable.
export async function POST(req) {
  try {
    const ip = getClientIp(req);
    const limit = checkRateLimit(`enquiries:${ip}`, { windowMs: 60_000, max: 8 });
    if (!limit.allowed) {
      return NextResponse.json(
        { ok: false, error: `Too many requests. Please wait ${limit.retryAfterSec}s before trying again.` },
        { status: 429, headers: { 'Retry-After': String(limit.retryAfterSec) } }
      );
    }

    const body = await req.json();

    const kind = body.kind === 'newsletter' ? 'newsletter' : 'enquiry';
    const email = String(body.email || '').trim().toLowerCase();
    const name = String(body.name || '').trim();
    const phone = String(body.phone || '').trim();
    const topics = Array.isArray(body.topics) ? body.topics : undefined;
    const listing = body.listing ? String(body.listing) : undefined;
    const message = body.message ? String(body.message).slice(0, 5000) : undefined;
    const source = body.source ? String(body.source) : (kind === 'newsletter' ? 'newsletter_signup' : 'contact_form');

    if (!email || !email.includes('@')) {
      return NextResponse.json({ ok: false, error: 'A valid email is required.' }, { status: 400 });
    }

    const doc = {
      kind,
      source,
      name: name || (kind === 'newsletter' ? 'Guest Subscriber' : null),
      email,
      phone: phone || null,
      topics,
      listing,
      message,
      createdAt: new Date().toISOString(),
    };

    try {
      const { getDb } = await import('@/lib/db/mongodb');
      const db = await getDb();
      const result = await db
        .collection('enquiries')
        .insertOne({ ...doc, createdAt: new Date() });
      return NextResponse.json({ ok: true, success: true, id: result.insertedId?.toString() });
    } catch (dbErr) {
      console.warn('[enquiries] Mongo write failed, saving locally:', dbErr.message);
      const localItems = await readLocalEnquiries();
      const localId = crypto.randomBytes(12).toString('hex');
      localItems.unshift({ _id: localId, ...doc });
      await writeLocalEnquiries(localItems);
      return NextResponse.json({ ok: true, success: true, id: localId, storage: 'local-fallback' });
    }
  } catch (e) {
    console.error('[enquiries] request failed:', e.message);
    return NextResponse.json({ ok: false, error: 'Could not process the request.' }, { status: 400 });
  }
}

// DELETE /api/enquiries?id=<mongo_id>
// Authenticated endpoint for Admin Portal to delete an entry
export async function DELETE(req) {
  const admin = requireAdmin(req.headers.get('cookie'));
  if (!admin) {
    return NextResponse.json({ success: false, error: 'Unauthorized. Staff session required.' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) {
    return NextResponse.json({ success: false, error: 'ID is required' }, { status: 400 });
  }

  let deletedCount = 0;

  try {
    const { getDb } = await import('@/lib/db/mongodb');
    const db = await getDb();
    const { ObjectId } = await import('mongodb');

    let query;
    try {
      query = { _id: new ObjectId(id) };
    } catch {
      query = { _id: id };
    }

    const result = await db.collection('enquiries').deleteOne(query);
    deletedCount += result.deletedCount || 0;
  } catch (error) {
    console.warn('[enquiries] Mongo delete failed, checking local store:', error.message);
  }

  const localItems = await readLocalEnquiries();
  const filtered = localItems.filter((item) => String(item._id) !== String(id));
  if (filtered.length !== localItems.length) {
    deletedCount += localItems.length - filtered.length;
    await writeLocalEnquiries(filtered);
  }

  return NextResponse.json({ success: true, deletedCount });
}
