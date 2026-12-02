import { NextResponse } from 'next/server';
import fs from 'node:fs/promises';
import path from 'node:path';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

const LOCAL_AVAILABILITY_PATH = path.join(process.cwd(), 'content', 'availability.json');

async function readLocalAvailability() {
  try {
    const raw = await fs.readFile(LOCAL_AVAILABILITY_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

async function writeLocalAvailability(map) {
  await fs.mkdir(path.dirname(LOCAL_AVAILABILITY_PATH), { recursive: true });
  await fs.writeFile(LOCAL_AVAILABILITY_PATH, JSON.stringify(map, null, 2), 'utf8');
}

function normalizeDates(dates) {
  if (!Array.isArray(dates)) return [];
  const valid = dates
    .map((d) => String(d || '').trim())
    .filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d));
  return Array.from(new Set(valid)).sort();
}

function normalizeEntry(entry) {
  if (Array.isArray(entry)) {
    return { blockedDates: normalizeDates(entry), maxGuests: null };
  }
  if (entry && typeof entry === 'object') {
    const cap = Number(entry.maxGuests);
    return {
      blockedDates: normalizeDates(entry.blockedDates),
      maxGuests: Number.isFinite(cap) && cap >= 1 ? Math.min(30, Math.round(cap)) : null,
    };
  }
  return { blockedDates: [], maxGuests: null };
}

// GET /api/availability?slug=<slug>
export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const slug = searchParams.get('slug');
  const localMap = await readLocalAvailability();

  try {
    const { getDb } = await import('@/lib/db/mongodb');
    const db = await getDb();

    if (slug) {
      const doc = await db.collection('availability').findOne({ slug });
      const localEntry = normalizeEntry(localMap[slug]);
      const mergedDates = normalizeDates([
        ...(doc?.blockedDates || []),
        ...localEntry.blockedDates,
      ]);
      const maxGuests =
        (Number.isFinite(Number(doc?.maxGuests)) && Number(doc.maxGuests) >= 1
          ? Number(doc.maxGuests)
          : null) ?? localEntry.maxGuests;
      return NextResponse.json({ success: true, slug, blockedDates: mergedDates, maxGuests });
    }

    const docs = await db.collection('availability').find({}).toArray();
    const result = {};
    Object.keys(localMap).forEach((k) => {
      result[k] = normalizeEntry(localMap[k]);
    });
    docs.forEach((doc) => {
      if (doc?.slug) {
        const cur = result[doc.slug] || { blockedDates: [], maxGuests: null };
        result[doc.slug] = {
          blockedDates: normalizeDates([...(doc.blockedDates || []), ...cur.blockedDates]),
          maxGuests: doc.maxGuests ?? cur.maxGuests ?? null,
        };
      }
    });
    return NextResponse.json({ success: true, availability: result });
  } catch (error) {
    console.warn('[availability] Mongo read failed, serving local availability:', error.message);
    if (slug) {
      const entry = normalizeEntry(localMap[slug]);
      return NextResponse.json({
        success: true,
        slug,
        blockedDates: entry.blockedDates,
        maxGuests: entry.maxGuests,
      });
    }
    return NextResponse.json({ success: true, availability: localMap });
  }
}

// POST /api/availability
// Body: { slug: string, blockedDates?: string[], maxGuests?: number | null }
export async function POST(req) {
  const admin = requireAdmin(req.headers.get('cookie'));
  if (!admin) {
    return NextResponse.json({ success: false, error: 'Unauthorized. Staff session required.' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const slug = String(body.slug || '').trim();
    if (!slug) {
      return NextResponse.json({ success: false, error: 'Property slug is required.' }, { status: 400 });
    }

    const localMap = await readLocalAvailability();
    const prev = normalizeEntry(localMap[slug]);

    const blockedDates = body.blockedDates !== undefined ? normalizeDates(body.blockedDates) : prev.blockedDates;
    let maxGuests = prev.maxGuests;
    if (body.maxGuests !== undefined) {
      const n = Number(body.maxGuests);
      maxGuests = body.maxGuests === null || body.maxGuests === '' ? null : (Number.isFinite(n) && n >= 1 ? Math.min(30, Math.round(n)) : prev.maxGuests);
    }

    localMap[slug] = { blockedDates, maxGuests };
    await writeLocalAvailability(localMap);

    try {
      const { getDb } = await import('@/lib/db/mongodb');
      const db = await getDb();
      await db.collection('availability').updateOne(
        { slug },
        { $set: { slug, blockedDates, maxGuests, updatedAt: new Date() } },
        { upsert: true }
      );
    } catch (dbErr) {
      console.warn('[availability] Mongo write failed, saved locally:', dbErr.message);
    }

    return NextResponse.json({ success: true, slug, blockedDates, maxGuests });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
