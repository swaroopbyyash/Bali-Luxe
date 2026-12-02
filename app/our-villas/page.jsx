import Image from 'next/image';
import VillasNewClient from '@/components/villas/VillasNewClient';
import NewsletterBanner from '@/components/newsletter/NewsletterBanner';
import { getDb } from '@/lib/db/mongodb';
import { getFallbackListings } from '@/lib/listings-fallback';

export const dynamic = 'force-dynamic';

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

async function getListings() {
  try {
    const db = await getDb();
    const listings = await db.collection('listings').find({ status: { $ne: 'for-sale' } }).toArray();
    if (listings && listings.length > 0) {
      return JSON.parse(JSON.stringify(listings));
    }
  } catch (e) {
    console.warn('DB lookup failed, using bundled fallback:', e.message);
  }

  // Bundled static fallback (always available on Vercel, no fs needed).
  return getFallbackListings();
}

export default async function OurVillasPage() {
  const listings = await getListings();

  return (
    <div className="villas-new-page page-white">
      <VillasNewClient initialListings={listings} />
      <NewsletterBanner />
    </div>
  );
}
