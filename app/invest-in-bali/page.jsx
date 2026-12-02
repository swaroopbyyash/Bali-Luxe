import Image from 'next/image';
import Link from 'next/link';
import { Home, Building2, Globe, ArrowUpRight, ArrowRight } from 'lucide-react';
import ListingCard from '@/components/ListingCard';
import ContactForm from '@/components/ContactForm';
import NewsletterBanner from '@/components/newsletter/NewsletterBanner';
import Reveal from '@/components/motion/Reveal';
import { getDb } from '@/lib/db/mongodb';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Invest in Bali — Curated Real Estate & Investment | Bali Luxe',
  description: 'Find the right property in Bali with confidence. Exclusive clifftop villas, beachfront land, and prime investment opportunities in Uluwatu.',
  alternates: { canonical: '/invest-in-bali' },
  openGraph: {
    title: 'Invest in Bali — Curated Real Estate & Investment | Bali Luxe',
    description: 'Exclusive clifftop villas, beachfront land, and prime investment opportunities in Bali.',
    url: '/invest-in-bali',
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
    console.warn('Using fallback sales listings:', e.message);
  }

  // Fallback to content/listings.json
  try {
    const fs = await import('fs/promises');
    const path = await import('path');
    const filePath = path.join(process.cwd(), 'content', 'listings.json');
    const content = await fs.readFile(filePath, 'utf-8');
    const data = JSON.parse(content);
    return (data.listings || []).filter((l) => l.status === 'for-sale');
  } catch {
    return [];
  }
}

const propertyTypes = ['Villas', 'Commercial Spaces', 'Land', 'Resale Properties'];

export default async function InvestInBaliPage() {
  const listings = await getSalesListings();

  return (
    <Reveal className="invest-new-page">
      {/* ============================================================
          SECTION 1: HERO HEADER (Dark)
          ============================================================ */}
      <section className="home-section-sand invest-hero-band">
        <div className="home-wrap">
          <div className="about-new-center-header" style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h1 className="about-new-teal-heading">INVEST IN BALI</h1>
            <div className="about-new-teal-sub">FIND YOUR DREAM HOME IN BALI</div>
          </div>

          <div className="invest-hero-content">
            <h2 className="invest-hero-title">
              Find the Right Property —<br />With Confidence
            </h2>
            <p className="invest-hero-desc">
              Villas, commercial spaces, land and resale properties across Uluwatu and beyond —
              curated for enduring value and architectural excellence.
            </p>

            {/* Property Type Filter Strip */}
            <div className="invest-type-strip">
              {propertyTypes.map((t, i) => (
                <button
                  key={t}
                  className={`invest-type-pill ${i === 0 ? 'invest-type-pill--active' : ''}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 2: FEATURED SPLIT (White)
          ============================================================ */}
      <section className="home-section-white">
        <div className="home-wrap">
          <div className="about-new-center-header" style={{ marginBottom: '32px' }} data-reveal>
            <h2 className="about-new-teal-heading">CURATED PROPERTIES</h2>
            <div className="about-new-teal-sub">EXCLUSIVE LISTINGS</div>
          </div>

          {listings.length === 0 ? (
            <p style={{ color: 'var(--muted)', textAlign: 'center', padding: '40px 0' }}>
              Properties are being curated. Check back soon for exclusive listings.
            </p>
          ) : (
            <div className="invest-listings-grid" data-reveal>
              {listings.map((listing) => (
                <ListingCard key={listing.slug} listing={listing} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ============================================================
          SECTION 3: WHY INVEST (Sand)
          ============================================================ */}
      <section className="home-section-sand">
        <div className="home-wrap">
          <div className="invest-why-grid" data-reveal-group data-stagger="0.08">
            <div className="invest-why-img-col" data-reveal>
              <Image
                src="/images/home/why-choose-beach-clean.jpg"
                alt="Bali real estate investment"
                width={600}
                height={700}
                className="home-why-img"
              />
            </div>
            <div className="invest-why-text-col" data-reveal>
              <h2 className="home-why-title">
                WHY INVEST<br />IN BALI
              </h2>
              <div className="home-why-subtitle">
                STRUCTURED ADVICE, CLEAR RETURNS
              </div>

              <div className="invest-why-points">
                <div className="invest-why-point">
                  <div className="invest-why-icon">01</div>
                  <div>
                    <h4>Established Market</h4>
                    <p>Bali&apos;s villa market has demonstrated consistent resilience and growth across prime locations — Uluwatu, Canggu, and Ubud.</p>
                  </div>
                </div>
                <div className="invest-why-point">
                  <div className="invest-why-icon">02</div>
                  <div>
                    <h4>Transparent Process</h4>
                    <p>We guide you through every step — from due diligence to leasehold or freehold acquisition — with clear documentation.</p>
                  </div>
                </div>
                <div className="invest-why-point">
                  <div className="invest-why-icon">03</div>
                  <div>
                    <h4>Management-Ready</h4>
                    <p>Every property we present can be operated by our management team — turning your investment into a performing asset.</p>
                  </div>
                </div>
              </div>

              <Link href="/contact" className="home-pillar-cta-btn" style={{ marginTop: '32px' }}>
                <span>DISCUSS YOUR INVESTMENT</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 4: PROPERTY CATEGORIES (White)
          ============================================================ */}
      <section className="home-section-white">
        <div className="home-wrap">
          <div className="about-new-center-header" style={{ marginBottom: '32px' }} data-reveal>
            <h2 className="about-new-teal-heading">PROPERTY CATEGORIES</h2>
            <div className="about-new-teal-sub">WHAT WE OFFER</div>
          </div>

          <div className="invest-categories-grid" data-reveal-group data-stagger="0.08">
            <div className="invest-category-card" data-reveal>
              <div className="invest-cat-icon">
                <Home size={28} />
              </div>
              <h3>LUXURY VILLAS</h3>
              <p>Curated oceanfront and clifftop residences in Uluwatu, Canggu, and Ubud.</p>
            </div>
            <div className="invest-category-card" data-reveal>
              <div className="invest-cat-icon">
                <Building2 size={28} />
              </div>
              <h3>COMMERCIAL SPACES</h3>
              <p>Restaurants, cafes, and boutique hospitality spaces in high-traffic locations.</p>
            </div>
            <div className="invest-category-card" data-reveal>
              <div className="invest-cat-icon">
                <Globe size={28} />
              </div>
              <h3>LAND</h3>
              <p>Freehold and leasehold land parcels with ocean, rice terrace, and cliff views.</p>
            </div>
            <div className="invest-category-card" data-reveal>
              <div className="invest-cat-icon">
                <ArrowUpRight size={28} />
              </div>
              <h3>RESALE</h3>
              <p>Off-market resale opportunities with established income and documented history.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 5: GET IN TOUCH (Sand)
          ============================================================ */}
      <section className="home-section-sand">
        <div className="home-wrap">
          <div style={{ textAlign: 'center', marginBottom: '40px' }} data-reveal>
            <h2 className="about-new-teal-heading" style={{ fontSize: 'var(--fs-h2)' }}>GET IN TOUCH</h2>
            <div className="about-new-teal-sub">START YOUR INVESTMENT JOURNEY</div>
          </div>
          <ContactFormWrapper />
        </div>
      </section>

      {/* ============================================================
          SECTION 6: NEWSLETTER (Dark)
          ============================================================ */}
      <NewsletterBanner />
    </Reveal>
  );
}

function ContactFormWrapper() {
  return (
    <div style={{ maxWidth: '680px', margin: '0 auto' }}>
      <p style={{ textAlign: 'center', color: 'var(--muted)', marginBottom: '28px', lineHeight: 1.7 }}>
        Tell us about your investment goals and timeline — our team will respond within 24 hours with curated options.
      </p>
      <ContactForm />
    </div>
  );
}
