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
      .find({ slug: { $ne: slug }, status: { $ne: 'for-sale' } })
      .limit(6)
      .toArray();
    if (rows?.length) return JSON.parse(JSON.stringify(rows));
  } catch {
    // fallback below
  }
  return getFallbackRelated(slug);
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const listing = await getListing(slug);
  if (!listing) return { title: 'Villa Not Found — Bali Luxe' };
  const ogImage = listing.image || listing.images?.[0] || '/images/villas/our-villas-cover-aerial.webp';
  const desc = listing.description || listing.tagline || `Explore ${listing.title} in Bali with professional hospitality.`;
  return {
    title: `${listing.title} — Bali Luxe Management`,
    description: desc,
    alternates: { canonical: `/our-villas/${slug}` },
    openGraph: {
      title: `${listing.title} — Bali Luxe Management`,
      description: desc,
      url: `/our-villas/${slug}`,
      images: [{ url: ogImage }],
    },
  };
}

export default async function VillaDetailPage({ params }) {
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
        { label: 'Our Villas', href: '/our-villas' },
        { label: listing.title, href: `/our-villas/${slug}` },
      ]}
    />
  );
}
