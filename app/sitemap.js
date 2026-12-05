import fs from 'node:fs/promises';
import path from 'node:path';

export default async function sitemap() {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://baliluxe.com').replace(/\/$/, '');
  const now = new Date();

  const staticRoutes = [
    { url: `${baseUrl}/`, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/our-villas`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/villas-for-sale`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/about-us`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/services`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/invest-in-bali`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/blog`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/contact`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/privacy-policy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/terms`, changeFrequency: 'yearly', priority: 0.3 },
  ].map((entry) => ({ ...entry, lastModified: now }));

  const dynamicRoutes = [];

  try {
    const listingsRaw = await fs.readFile(path.join(process.cwd(), 'content', 'listings.json'), 'utf8');
    const listings = JSON.parse(listingsRaw)?.listings || [];
    for (const item of listings) {
      if (!item?.slug) continue;
      const prefix = item.status === 'for-sale' ? '/villas-for-sale' : '/our-villas';
      dynamicRoutes.push({
        url: `${baseUrl}${prefix}/${item.slug}`,
        lastModified: item.updatedAt ? new Date(item.updatedAt) : now,
        changeFrequency: 'weekly',
        priority: 0.8,
      });
    }
  } catch {
    // Fallback gracefully if listings file is unavailable
  }

  try {
    const blogsRaw = await fs.readFile(path.join(process.cwd(), 'content', 'blogs.json'), 'utf8');
    const parsedBlogs = JSON.parse(blogsRaw);
    const blogs = Array.isArray(parsedBlogs) ? parsedBlogs : parsedBlogs?.blogs || [];
    for (const post of blogs) {
      if (!post?.slug) continue;
      dynamicRoutes.push({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: post.updatedAt ? new Date(post.updatedAt) : now,
        changeFrequency: 'monthly',
        priority: 0.6,
      });
    }
  } catch {
    // Fallback gracefully if blogs file is unavailable
  }

  return [...staticRoutes, ...dynamicRoutes];
}
