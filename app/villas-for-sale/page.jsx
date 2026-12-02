import Image from 'next/image';
import SalesNewClient from '@/components/sales/SalesNewClient';
import NewsletterBanner from '@/components/newsletter/NewsletterBanner';
import { getDb } from '@/lib/db/mongodb';
import { getFallbackListings } from '@/lib/listings-fallback';

export const dynamic = 'force-dynamic';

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

async function getSalesListings() {
  try {
    const db = await getDb();
    const listings = await db.collection('listings').find({ status: 'for-sale' }).toArray();
    if (listings && listings.length > 0) {
      return JSON.parse(JSON.stringify(listings));
    }
  } catch (e) {
    console.warn('DB lookup failed, using bundled fallback:', e.message);
  }

  // Bundled static fallback (always available on Vercel, no fs needed).
  return getFallbackListings({ status: 'for-sale' });
}

export default async function VillasForSalePage() {
  const listings = await getSalesListings();

  return (
    <div className="villas-new-page sales-new-page page-white">
      <SalesNewClient initialListings={listings} />
      <NewsletterBanner />
    </div>
  );
}
