import { cache } from 'react';
import { getDb } from '@/lib/db/mongodb';
import fallbackBlogs from '../../content/blogs.json';

const FALLBACK_BLOGS = Array.isArray(fallbackBlogs)
  ? [...fallbackBlogs].sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
  : [];

const BLOG_CARD_PROJECTION = {
  _id: 1,
  slug: 1,
  title: 1,
  tag: 1,
  author: 1,
  publishedAt: 1,
  coverImage: 1,
  image: 1,
  excerpt: 1,
  summary: 1,
};

function serialize(data) {
  return JSON.parse(JSON.stringify(data));
}

export const getAllBlogs = cache(async () => {
  try {
    const db = await getDb();
    const blogs = await db
      .collection('blogs')
      .find({}, { projection: BLOG_CARD_PROJECTION })
      .sort({ publishedAt: -1 })
      .toArray();
    if (blogs?.length > 0) return serialize(blogs);
  } catch {
    // Fallback below
  }
  return FALLBACK_BLOGS;
});

export const getBlogBySlug = cache(async (slug) => {
  if (!slug) return null;
  try {
    const db = await getDb();
    const blog = await db.collection('blogs').findOne({ slug });
    if (blog) return serialize(blog);
  } catch {
    // Fallback below
  }
  return FALLBACK_BLOGS.find((b) => b.slug === slug) || null;
});

export const getRelatedBlogs = cache(async (slug) => {
  try {
    const db = await getDb();
    const rows = await db
      .collection('blogs')
      .find({ slug: { $ne: slug } }, { projection: BLOG_CARD_PROJECTION })
      .sort({ publishedAt: -1 })
      .limit(3)
      .toArray();
    if (rows?.length > 0) return serialize(rows);
  } catch {
    // Fallback below
  }
  return FALLBACK_BLOGS.filter((b) => b.slug !== slug).slice(0, 3);
});
