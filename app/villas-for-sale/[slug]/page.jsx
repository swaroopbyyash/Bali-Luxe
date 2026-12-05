import { notFound } from 'next/navigation';
import ListingDetailView from '@/components/ListingDetailView';
import { getListingBySlug, getRelatedListings, getSalesListings } from '@/lib/data/listings';

export const revalidate = 60;

export async function generateStaticParams() {
  const listings = await getSalesListings();
  return listings.map((l) => ({ slug: l.slug })).filter((x) => Boolean(x.slug));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const listing = await getListingBySlug(slug);
  if (!listing) return { title: 'Property Not Found — Bali Luxe' };
  const ogImage =
    listing.cloudinaryHero?.url ||
    listing.image ||
    listing.images?.[0] ||
    '/images/sales/sales-hero.webp';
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
    getListingBySlug(slug),
    getRelatedListings(slug, 'for-sale'),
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
