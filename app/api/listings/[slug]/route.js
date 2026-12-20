import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getDb } from '@/lib/db/mongodb';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET(request, { params }) {
  try {
    const { slug } = await params;
    const db = await getDb();
    const listing = await db.collection('listings').findOne({ slug });

    if (!listing) {
      return NextResponse.json({ success: false, error: 'Listing not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, listing });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const admin = requireAdmin(request.headers.get('cookie'));
    if (!admin) {
      return NextResponse.json({ success: false, error: 'Unauthorized. Staff session required.' }, { status: 401 });
    }

    const { slug } = await params;
    const body = await request.json();

    // Prevent modifying _id
    delete body._id;

    const db = await getDb();
    const result = await db.collection('listings').updateOne(
      { slug },
      {
        $set: {
          ...body,
          updatedAt: new Date(),
        },
      }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json({ success: false, error: 'Listing not found' }, { status: 404 });
    }

    revalidatePath('/');
    revalidatePath('/our-villas');
    revalidatePath('/villas-for-sale');
    revalidatePath('/invest-in-bali');
    revalidatePath(`/our-villas/${slug}`);
    revalidatePath(`/villas-for-sale/${slug}`);
    return NextResponse.json({ success: true, message: 'Listing updated successfully' });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const admin = requireAdmin(request.headers.get('cookie'));
    if (!admin) {
      return NextResponse.json({ success: false, error: 'Unauthorized. Staff session required.' }, { status: 401 });
    }

    const { slug } = await params;
    const db = await getDb();
    const result = await db.collection('listings').deleteOne({ slug });

    if (result.deletedCount === 0) {
      return NextResponse.json({ success: false, error: 'Listing not found' }, { status: 404 });
    }

    revalidatePath('/');
    revalidatePath('/our-villas');
    revalidatePath('/villas-for-sale');
    revalidatePath('/invest-in-bali');
    revalidatePath(`/our-villas/${slug}`);
    revalidatePath(`/villas-for-sale/${slug}`);
    return NextResponse.json({ success: true, message: 'Listing deleted successfully' });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
