import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getDb } from '@/lib/db/mongodb';
import { requireAdmin } from '@/lib/auth';
import { sortByListingOrder } from '@/lib/data/listings';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');

  try {
    const db = await getDb();
    const query = status ? { status } : {};
    const rawListings = await db.collection('listings').find(query).sort({ updatedAt: -1 }).toArray();
    const listings = sortByListingOrder(rawListings);

    return NextResponse.json({ success: true, listings });
  } catch (error) {
    console.warn('Error fetching listings from MongoDB, falling back to content/listings.json:', error.message);
    try {
      const fs = await import('node:fs/promises');
      const path = await import('node:path');
      const raw = await fs.readFile(path.join(process.cwd(), 'content', 'listings.json'), 'utf8');
      const parsed = JSON.parse(raw);
      let listings = Array.isArray(parsed.listings) ? parsed.listings : [];
      if (status) {
        listings = listings.filter((l) => l.status === status || l.category === status);
      }
      return NextResponse.json({ success: true, listings, source: 'local-fallback' });
    } catch (fsErr) {
      return NextResponse.json({ success: false, error: fsErr.message }, { status: 500 });
    }
  }
}

export async function POST(request) {
  try {
    const admin = requireAdmin(request.headers.get('cookie'));
    if (!admin) {
      return NextResponse.json({ success: false, error: 'Unauthorized. Staff session required.' }, { status: 401 });
    }

    const body = await request.json();
    if (!body.title || !body.slug) {
      return NextResponse.json({ success: false, error: 'Title and Slug are required' }, { status: 400 });
    }

    const db = await getDb();
    const listingsCol = db.collection('listings');

    const existing = await listingsCol.findOne({ slug: body.slug });
    if (existing) {
      return NextResponse.json({ success: false, error: 'A listing with this slug already exists' }, { status: 409 });
    }

    let nextSortOrder = typeof body.sortOrder === 'number' ? body.sortOrder : undefined;
    if (nextSortOrder === undefined) {
      const topOrdered = await listingsCol
        .find({ sortOrder: { $type: 'number' } }, { projection: { sortOrder: 1 } })
        .sort({ sortOrder: -1 })
        .limit(1)
        .toArray();
      if (topOrdered.length > 0 && typeof topOrdered[0].sortOrder === 'number') {
        nextSortOrder = topOrdered[0].sortOrder + 1;
      }
    }

    const newListing = {
      ...body,
      ...(nextSortOrder !== undefined ? { sortOrder: nextSortOrder } : {}),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await listingsCol.insertOne(newListing);
    revalidatePath('/');
    revalidatePath('/our-villas');
    revalidatePath('/villas-for-sale');
    revalidatePath('/invest-in-bali');
    revalidatePath(`/our-villas/${body.slug}`);
    revalidatePath(`/villas-for-sale/${body.slug}`);
    return NextResponse.json({ success: true, insertedId: result.insertedId, listing: newListing }, { status: 201 });
  } catch (error) {
    console.error('Error creating listing:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PATCH(request) {
  try {
    const admin = requireAdmin(request.headers.get('cookie'));
    if (!admin) {
      return NextResponse.json({ success: false, error: 'Unauthorized. Staff session required.' }, { status: 401 });
    }

    const body = await request.json();
    const order = Array.isArray(body?.order)
      ? Array.from(new Set(body.order.filter((slug) => typeof slug === 'string' && slug.trim())))
      : [];

    if (order.length === 0) {
      return NextResponse.json({ success: false, error: 'A non-empty order array is required' }, { status: 400 });
    }

    const db = await getDb();
    const listingsCol = db.collection('listings');
    const ops = order.map((slug, index) => ({
      updateOne: {
        filter: { slug },
        update: { $set: { sortOrder: index } },
      },
    }));

    await listingsCol.bulkWrite(ops, { ordered: false });

    revalidatePath('/');
    revalidatePath('/our-villas');
    revalidatePath('/villas-for-sale');
    revalidatePath('/invest-in-bali');

    return NextResponse.json({ success: true, count: ops.length });
  } catch (error) {
    console.error('Error reordering listings:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
