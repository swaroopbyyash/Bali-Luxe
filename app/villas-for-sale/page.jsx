import SalesNewClient from '@/components/sales/SalesNewClient';
import NewsletterBanner from '@/components/newsletter/NewsletterBanner';
import { getSalesListings } from '@/lib/data/listings';

export const revalidate = 60;

export const metadata = {
  title: 'Villas for Sale — Curated Real Estate & Investment in Bali | Bali Luxe',
  description: 'Find the right property in Bali with confidence. Exclusive clifftop villas, beachfront land, and prime investment opportunities.',
  alternates: { canonical: '/villas-for-sale' },
  openGraph: {
    title: 'Villas for Sale — Curated Real Estate & Investment in Bali | Bali Luxe',
    description: 'Exclusive clifftop villas, beachfront land, and prime investment opportunities in Bali.',
    url: '/villas-for-sale',
    images: [{ url: '/images/sales/sales-hero.webp' }],
  },
};

export default async function VillasForSalePage() {
  const listings = await getSalesListings();

  return (
    <div className="villas-new-page sales-new-page page-white">
      <SalesNewClient initialListings={listings} />
      <NewsletterBanner />
    </div>
  );
}
