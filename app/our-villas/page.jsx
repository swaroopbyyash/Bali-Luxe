import VillasNewClient from '@/components/villas/VillasNewClient';
import NewsletterBanner from '@/components/newsletter/NewsletterBanner';
import { getRentalListings } from '@/lib/data/listings';

export const revalidate = 60;

export const metadata = {
  title: 'Our Villas — Curated Villa Collection in Bali',
  description: 'A curated collection of well-managed luxury villas for rent and sale across Uluwatu, Canggu, and Bali.',
  alternates: { canonical: '/our-villas' },
  openGraph: {
    title: 'Our Villas — Curated Villa Collection in Bali',
    description: 'A curated collection of well-managed luxury villas across Uluwatu, Canggu, and Bali.',
    url: '/our-villas',
    images: [{ url: '/images/villas/our-villas-cover-aerial.webp' }],
  },
};

export default async function OurVillasPage() {
  const listings = await getRentalListings();

  return (
    <div className="villas-new-page page-white">
      <VillasNewClient initialListings={listings} />
      <NewsletterBanner />
    </div>
  );
}
