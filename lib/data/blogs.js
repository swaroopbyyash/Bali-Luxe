import { cache } from 'react';
import { getDb } from '@/lib/db/mongodb';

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
    return serialize(blogs);
  } catch {
    return [];
  }
});

export const getBlogBySlug = cache(async (slug) => {
  if (!slug) return null;
  try {
    const db = await getDb();
    const blog = await db.collection('blogs').findOne({ slug });
    return blog ? serialize(blog) : null;
  } catch {
    return null;
  }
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
    return serialize(rows);
  } catch {
    return [];
  }
});
