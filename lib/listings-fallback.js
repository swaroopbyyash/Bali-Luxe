// Static fallback for listing pages.
//
// On Vercel's serverless filesystem, `fs.readFile('content/listings.json')`
// does not work (the file is not shipped to /var/task). So instead we import
// the JSON statically here — the bundler includes it in the function bundle —
// giving every listing page a reliable render even when MongoDB is unreachable
// (e.g. Atlas intermittently throwing a TLS error).
//
// Keep content/listings.json in sync with MongoDB (export from the admin panel)
// so the fallback mirrors the live data.
import raw from '../content/listings.json';

const ALL = (raw && raw.listings) || [];

/**
 * Return listings for a given status bucket.
 * - 'for-rent' → rentals only
 * - 'for-sale' → sales only
 * - (unset)    → rentals (everything that isn't for-sale), matching /our-villas
 */
export function getFallbackListings({ status } = {}) {
  if (status === 'for-sale') return ALL.filter((l) => l.status === 'for-sale');
  if (status === 'for-rent') return ALL.filter((l) => l.status === 'for-rent');
  return ALL.filter((l) => l.status !== 'for-sale');
}

/** Find a single listing by slug (any status). */
export function getFallbackListingBySlug(slug) {
  if (!slug) return null;
  return ALL.find((l) => l.slug === slug) || null;
}

/** Related listings for a slug, scoped to the same status bucket. */
export function getFallbackRelated(slug, { status } = {}) {
  const pool = getFallbackListings({ status });
  return pool.filter((l) => l.slug !== slug).slice(0, 6);
}
