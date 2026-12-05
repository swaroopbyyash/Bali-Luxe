import { notFound } from 'next/navigation';
import ListingDetailView from '@/components/ListingDetailView';
import { getListingBySlug, getRelatedListings, getRentalListings } from '@/lib/data/listings';

export const revalidate = 60;

export async function generateStaticParams() {
  const listings = await getRentalListings();
  return listings.map((l) => ({ slug: l.slug })).filter((x) => Boolean(x.slug));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const listing = await getListingBySlug(slug);
  if (!listing) return { title: 'Villa Not Found — Bali Luxe' };
  const ogImage =
    listing.cloudinaryHero?.url ||
    listing.image ||
    listing.images?.[0] ||
    '/images/villas/our-villas-cover-aerial.webp';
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
    getListingBySlug(slug),
    getRelatedListings(slug, 'for-rent'),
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
