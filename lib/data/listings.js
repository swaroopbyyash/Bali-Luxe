import { cache } from 'react';
import { getDb } from '@/lib/db/mongodb';
import {
  getFallbackListings,
  getFallbackListingBySlug,
  getFallbackRelated,
} from '@/lib/listings-fallback';

// Lightweight projection for grid/card lists (avoids transferring long descriptions/full photo arrays)
const LISTING_CARD_PROJECTION = {
  _id: 1,
  slug: 1,
  title: 1,
  location: 1,
  status: 1,
  category: 1,
  isLand: 1,
  price: 1,
  beds: 1,
  baths: 1,
  area: 1,
  tagline: 1,
  badge: 1,
  feature: 1,
  image: 1,
  images: 1,
  hero: 1,
  cloudinaryHero: 1,
  sortOrder: 1,
  updatedAt: 1,
};

function serialize(data) {
  return JSON.parse(JSON.stringify(data));
}

export function sortByListingOrder(listings) {
  return [...listings].sort((a, b) => {
    const aOrder = typeof a.sortOrder === 'number' ? a.sortOrder : Number.MAX_SAFE_INTEGER;
    const bOrder = typeof b.sortOrder === 'number' ? b.sortOrder : Number.MAX_SAFE_INTEGER;
    if (aOrder !== bOrder) return aOrder - bOrder;
    const aTime = a.updatedAt ? new Date(a.updatedAt).getTime() : 0;
    const bTime = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
    return bTime - aTime;
  });
}

export const getRentalListings = cache(async () => {
  try {
    const db = await getDb();
    const listings = await db
      .collection('listings')
      .find({ status: { $ne: 'for-sale' } }, { projection: LISTING_CARD_PROJECTION })
      .sort({ updatedAt: -1 })
      .toArray();
    if (listings?.length > 0) {
      return serialize(sortByListingOrder(listings));
    }
  } catch (e) {
    console.warn('DB lookup failed, using bundled fallback:', e.message);
  }
  return getFallbackListings();
});

export const getSalesListings = cache(async () => {
  try {
    const db = await getDb();
    const listings = await db
      .collection('listings')
      .find({ status: 'for-sale' }, { projection: LISTING_CARD_PROJECTION })
      .sort({ updatedAt: -1 })
      .toArray();
    if (listings?.length > 0) {
      return serialize(sortByListingOrder(listings));
    }
  } catch (e) {
    console.warn('DB lookup failed, using bundled fallback:', e.message);
  }
  return getFallbackListings({ status: 'for-sale' });
});

export const getListingBySlug = cache(async (slug) => {
  if (!slug) return null;
  try {
    const db = await getDb();
    const listing = await db.collection('listings').findOne({ slug });
    if (listing) {
      return serialize(listing);
    }
  } catch (e) {
    console.warn('DB lookup failed, using bundled fallback:', e.message);
  }
  return getFallbackListingBySlug(slug);
});

export const getRelatedListings = cache(async (slug, status) => {
  const isSale = status === 'for-sale';
  const query = isSale
    ? { slug: { $ne: slug }, status: 'for-sale' }
    : { slug: { $ne: slug }, status: { $ne: 'for-sale' } };

  try {
    const db = await getDb();
    const rows = await db
      .collection('listings')
      .find(query, { projection: LISTING_CARD_PROJECTION })
      .limit(6)
      .toArray();
    if (rows?.length) {
      return serialize(sortByListingOrder(rows));
    }
  } catch {
    // fallback below
  }
  return getFallbackRelated(slug, isSale ? { status: 'for-sale' } : undefined);
});
