import { getDb } from '@/lib/db/mongodb';
import { getFallbackListingBySlug, getFallbackRelated } from '@/lib/listings-fallback';
import ListingDetailView from '@/components/ListingDetailView';
import Breadcrumbs from '@/components/Breadcrumbs';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

async function getListing(slug) {
  try {
    const db = await getDb();
    const listing = await db.collection('listings').findOne({ slug });
    if (listing) {
      return JSON.parse(JSON.stringify(listing));
    }
  } catch (e) {
    console.warn('DB lookup failed, using bundled fallback:', e.message);
  }

  // Bundled static fallback (always available on Vercel, no fs needed).
  return getFallbackListingBySlug(slug);
}

async function getRelatedListings(slug) {
  try {
    const db = await getDb();
    const rows = await db
      .collection('listings')
      .find({ slug: { $ne: slug }, status: 'for-sale' })
      .limit(6)
      .toArray();
    if (rows?.length) return JSON.parse(JSON.stringify(rows));
  } catch {
    // fallback below
  }
  return getFallbackRelated(slug, { status: 'for-sale' });
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const listing = await getListing(slug);
  if (!listing) return { title: 'Property Not Found — Bali Luxe' };
  const ogImage = listing.image || listing.images?.[0] || '/images/sales/sales-hero.webp';
  const desc = listing.description || listing.tagline || `Explore ${listing.title} for sale in Bali.`;
  return {
    title: `${listing.title} — Bali Luxe Real Estate`,
    description: desc,
    alternates: { canonical: `/villas-for-sale/${slug}` },
    openGraph: {
      title: `${listing.title} — Bali Luxe Real Estate`,
      description: desc,
      url: `/villas-for-sale/${slug}`,
      images: [{ url: ogImage }],
    },
  };
}

export default async function SaleVillaDetailPage({ params }) {
  const { slug } = await params;
  const [listing, relatedListings] = await Promise.all([
    getListing(slug),
    getRelatedListings(slug),
  ]);

  if (!listing) {
    notFound();
  }

  return (
    <ListingDetailView
      listing={listing}
      relatedListings={relatedListings}
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Villas for Sale', href: '/villas-for-sale' },
        { label: listing.title, href: `/villas-for-sale/${slug}` },
      ]}
    />
  );
}
