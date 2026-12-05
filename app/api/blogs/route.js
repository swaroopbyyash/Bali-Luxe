import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getDb } from '@/lib/db/mongodb';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

// GET /api/blogs  (?tag=Uluwatu+Living)
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const tag = searchParams.get('tag');

    const db = await getDb();
    const query = tag ? { tag } : {};
    const blogs = await db.collection('blogs').find(query).sort({ publishedAt: -1 }).toArray();

    return NextResponse.json({ success: true, blogs });
  } catch (error) {
    console.error('Error fetching blogs:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// POST /api/blogs  { title, slug, tag, author?, excerpt?, coverImage?, body, publishedAt? }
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
    const col = db.collection('blogs');

    const existing = await col.findOne({ slug: body.slug });
    if (existing) {
      return NextResponse.json({ success: false, error: 'A post with this slug already exists' }, { status: 409 });
    }

    const newBlog = {
      ...body,
      publishedAt: body.publishedAt || new Date().toISOString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await col.insertOne(newBlog);
    revalidatePath('/blog');
    revalidatePath(`/blog/${body.slug}`);
    return NextResponse.json({ success: true, insertedId: result.insertedId, blog: newBlog }, { status: 201 });
  } catch (error) {
    console.error('Error creating blog:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
