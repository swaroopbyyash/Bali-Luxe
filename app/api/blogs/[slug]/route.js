import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getDb } from '@/lib/db/mongodb';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

// GET /api/blogs/[slug]
export async function GET(request, { params }) {
  try {
    const { slug } = await params;
    const db = await getDb();
    const blog = await db.collection('blogs').findOne({ slug });

    if (!blog) {
      return NextResponse.json({ success: false, error: 'Post not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, blog });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// PUT /api/blogs/[slug]
export async function PUT(request, { params }) {
  try {
    const admin = requireAdmin(request.headers.get('cookie'));
    if (!admin) {
      return NextResponse.json({ success: false, error: 'Unauthorized. Staff session required.' }, { status: 401 });
    }

    const { slug } = await params;
    const body = await request.json();
    delete body._id;
    // Slug is the identity key — don't allow it to move under a PUT.
    delete body.slug;

    const db = await getDb();
    const result = await db.collection('blogs').updateOne(
      { slug },
      { $set: { ...body, updatedAt: new Date() } }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json({ success: false, error: 'Post not found' }, { status: 404 });
    }

    revalidatePath('/blog');
    revalidatePath(`/blog/${slug}`);
    return NextResponse.json({ success: true, message: 'Post updated successfully' });
  } catch (error) {
    console.error('Error updating blog:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// DELETE /api/blogs/[slug]
export async function DELETE(request, { params }) {
  try {
    const admin = requireAdmin(request.headers.get('cookie'));
    if (!admin) {
      return NextResponse.json({ success: false, error: 'Unauthorized. Staff session required.' }, { status: 401 });
    }

    const { slug } = await params;
    const db = await getDb();
    const result = await db.collection('blogs').deleteOne({ slug });

    if (result.deletedCount === 0) {
      return NextResponse.json({ success: false, error: 'Post not found' }, { status: 404 });
    }

    revalidatePath('/blog');
    revalidatePath(`/blog/${slug}`);
    return NextResponse.json({ success: true, message: 'Post deleted successfully' });
  } catch (error) {
    console.error('Error deleting blog:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
