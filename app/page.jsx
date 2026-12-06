import Link from 'next/link';
import dynamic from 'next/dynamic';
import Image from '@/components/OptimizedImage';
import { ArrowRight } from 'lucide-react';
import HomeHeroCrossfade from '@/components/home/HomeHeroCrossfade';
import Reveal from '@/components/motion/Reveal';
import Magnetic from '@/components/motion/Magnetic';

const HomeVillasHorizontalScroll = dynamic(() => import('@/components/home/HomeVillasHorizontalScroll'));
const HomeSalesShowcase = dynamic(() => import('@/components/home/HomeSalesShowcase'));
const GetInTouchSection = dynamic(() => import('@/components/contact/GetInTouchSection'));
const NewsletterBanner = dynamic(() => import('@/components/newsletter/NewsletterBanner'));
const VantaBackground = dynamic(() => import('@/components/motion/VantaBackground'));
const TestimonialSlider = dynamic(() =>
  import('@/components/home/HomeSectionsClient').then((m) => m.TestimonialSlider)
);
const WhyChooseAccordion = dynamic(() =>
  import('@/components/home/HomeSectionsClient').then((m) => m.WhyChooseAccordion)
);

export const metadata = {
  title: 'Bali Luxe Management — Professional Villa Management & Hospitality in Bali',
  description: 'A reputation built on trust, not promises. Professional villa management, curated rental sanctuaries, and prime real estate across Bali.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Bali Luxe Management — Professional Villa Management & Hospitality in Bali',
    description: 'Professional villa management, curated rental sanctuaries, and prime real estate across Bali.',
    url: '/',
    images: [{ url: '/images/home/hero-sunset-beach.webp' }],
  },
};

export default function HomePage() {
  return (
    <Reveal className="home-editorial-page">
      {/* ============================================================
          SECTION 1: HERO (Reference: Cinematic Moody Ocean & Pill CTA)
          ============================================================ */}
      <section className="home-hero-sky">
        <HomeHeroCrossfade />

        <div className="home-hero-content">
          <div className="home-hero-eyebrow">
            A REPUTATION BUILT ON TRUST, NOT PROMISES.
          </div>

          <h1 className="home-hero-headline">
            PROFESSIONAL VILLA MANAGEMENT &amp;<br />
            HOSPITALITY IN BALI
          </h1>

          <div className="home-hero-actions-group">
            {/* Pill Buttons matching Reference with Magnetic Physics */}
            <div className="home-hero-pills">
              <Magnetic strength={0.25}>
                <Link href="/our-villas" className="home-hero-pill-btn primary">
                  <span>Villa Rentals</span>
                  <span className="pill-circle-badge">
                    <ArrowRight size={13} strokeWidth={2.5} />
                  </span>
                </Link>
              </Magnetic>
              <Magnetic strength={0.25}>
                <Link href="/services" className="home-hero-pill-btn secondary">
                  <span>Villa Management</span>
                  <span className="pill-circle-badge">
                    <ArrowRight size={13} strokeWidth={2.5} />
                  </span>
                </Link>
              </Magnetic>
            </div>

            {/* Social Proof matching Reference: Overlapping Avatars + Text (No Stars) */}
            <div className="home-hero-social-proof">
              <div className="hero-avatar-cluster">
                <Image
                  src="/images/home/avatars/avatar-1.webp"
                  alt="Bali Luxe Guest"
                  width={34}
                  height={34}
                  className="hero-avatar-circle"
                />
                <Image
                  src="/images/home/avatars/avatar-2.webp"
                  alt="Bali Luxe Owner"
                  width={34}
                  height={34}
                  className="hero-avatar-circle"
                />
                <Image
                  src="/images/home/avatars/avatar-3.webp"
                  alt="Bali Luxe Partner"
                  width={34}
                  height={34}
                  className="hero-avatar-circle"
                />
              </div>
              <span className="hero-social-text">
                Trusted by 100+ owners &amp; guests
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 2: OUR VILLAS (Horizontal Scroll & Reference Cards)
          ============================================================ */}
      <HomeVillasHorizontalScroll />

      {/* ============================================================
          SECTION 3: ABOUT BALI LUXE MANAGEMENT (Seamless Sand Section)
          ============================================================ */}
      <section className="home-section-sand">
        <div className="home-wrap">
          <div className="home-about-split" data-reveal>
            {/* Left Column */}
            <div className="home-about-left">
              <h2 className="home-about-heading">
                ABOUT BALI LUXE<br />MANAGEMENT
              </h2>
              <div className="home-about-tagline">
                STRUCTURED MANAGEMENT. THOUGHTFUL SERVICE.
              </div>
            </div>

            {/* Right Column */}
            <div className="home-about-right">
              <p className="home-about-p">
                Bali Luxe Management is a Bali-based villa management and hospitality company.
              </p>
              <p className="home-about-p">
                We work with owners, developers, and investors who value structure, reliability, and long-term care—while creating private, comfortable, and considered stays for guests.
              </p>
              <p className="home-about-italic">
                Measured by design. Strong systems. Experienced teams. Clear communication.
              </p>
            </div>
          </div>

          {/* Bottom 4 Feature Pillars */}
          <div className="home-features-bar">
            <div className="home-feature-cell">
              <Image
                src="/images/home/icons/operational-excellence.png"
                alt="Operational Excellence"
                width={151}
                height={150}
                className="home-feature-icon"
              />
              <span className="home-feature-text">OPERATIONAL<br />EXCELLENCE</span>
            </div>
            <div className="home-feature-cell">
              <Image
                src="/images/home/icons/owner-led-strategy.png"
                alt="Owner-Led Strategy"
                width={174}
                height={150}
                className="home-feature-icon"
              />
              <span className="home-feature-text">OWNER-LED<br />STRATEGY</span>
            </div>
            <div className="home-feature-cell">
              <Image
                src="/images/home/icons/dedicated-maintenance.png"
                alt="Dedicated Maintenance"
                width={151}
                height={150}
                className="home-feature-icon"
              />
              <span className="home-feature-text">DEDICATED<br />MAINTENANCE</span>
            </div>
            <div className="home-feature-cell">
              <Image
                src="/images/home/icons/thoughtful-service.png"
                alt="Thoughtful Service"
                width={174}
                height={150}
                className="home-feature-icon"
              />
              <span className="home-feature-text">THOUGHTFUL<br />SERVICE</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 4: TWO-COLUMN PILLARS (Seamless White Section)
          ============================================================ */}
      <section className="home-section-white">
        <div className="home-wrap">
          <div className="home-two-pillars-grid" data-reveal-group>
            {/* Pillar 1: Villa Management */}
            <div className="home-pillar-col" data-reveal>
              <h2 className="home-pillar-title">VILLA MANAGEMENT</h2>
              <div className="home-pillar-subtitle">
                FOR OWNERS WHO VALUE RELIABILITY, CLARITY, AND PROFESSIONAL OVERSIGHT.
              </div>
              <div className="home-pillar-img-box">
                <Image
                  src="/images/home/pillar-villa-management.webp"
                  alt="Villa Management"
                  width={560}
                  height={320}
                  className="home-pillar-img"
                />
              </div>
              <p className="home-pillar-p">
                We partner with villa owners, developers, and investors to manage high-quality assets with structure, transparency, and long-term care.
              </p>
              <p className="home-pillar-p">
                Our focus is operational excellence from staffing and maintenance to guest coordination and reporting delivered with consistency and discretion.
              </p>
              <Link href="/services" className="home-pillar-cta-btn">
                <span>EXPLORE VILLA MANAGEMENT</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            {/* Pillar 2: Villa Rentals */}
            <div className="home-pillar-col" data-reveal>
              <h2 className="home-pillar-title">VILLA RENTALS</h2>
              <div className="home-pillar-subtitle">
                PROFESSIONALLY MANAGED HOMES ACROSS BALI&apos;S MOST CONSIDERED LOCATIONS.
              </div>
              <div className="home-pillar-img-box">
                <Image
                  src="/images/home/pillar-villa-rentals.webp"
                  alt="Villa Rentals"
                  width={560}
                  height={320}
                  className="home-pillar-img"
                />
              </div>
              <p className="home-pillar-p">
                Our villa portfolio is carefully selected for exceptional quality, prime location, and the consistent care with which each home is maintained and presented.
              </p>
              <p className="home-pillar-p">
                Guests enjoy calm, private stays supported by thoughtful service and seamless coordination — without the noise of a booking platform.
              </p>
              <Link href="/our-villas" className="home-pillar-cta-btn">
                <span>EXPLORE VILLA RENTALS</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 5: OUR BELIEVE (Full-Bleed Smoky Fog)
          ============================================================ */}
      <section className="home-section-smoky-believe">
        <VantaBackground
          effect="fog"
          highlightColor={0x64748b}
          midtoneColor={0x333c4d}
          lowlightColor={0x171b24}
          baseColor={0x0f1218}
          blurFactor={0.55}
          zoom={1.15}
          opacity={0.45}
          speed={1.35}
          interactive={false}
        />
        <div className="home-wrap" style={{ position: 'relative', zIndex: 2 }}>
          <div className="home-believe-content" data-reveal>
            <div className="home-believe-eyebrow">OUR BELIEVE</div>
            <blockquote className="home-believe-quote">
              To us, true luxury lives in connection — between people, places, and experiences. Each celebration, stay, or voyage we create is rooted in authenticity and detail — designed not to impress, but to move.
            </blockquote>
            <Link href="/about-us#founder" className="home-believe-link">
              LETTER FROM THE FOUNDER
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 6: REAL ESTATE SALES (3 Curated Properties for Sale)
          ============================================================ */}
      <HomeSalesShowcase />

      {/* ============================================================
          SECTION 7: GET IN TOUCH (Reference Contact Structure)
          ============================================================ */}
      <GetInTouchSection />

      {/* ============================================================
          SECTION 8: CUSTOMER REVIEWS (Google Customer Reviews Carousel)
          ============================================================ */}
      <TestimonialSlider />

      {/* ============================================================
          SECTION 9: WHY CHOOSE BALI LUXE (Seamless Sand Section)
          ============================================================ */}
      <section className="home-section-sand home-why-sand-section">
        <div className="home-wrap">
          <div className="home-why-split" data-reveal>
            {/* Left Image */}
            <div className="home-why-img-col">
              <Image
                src="/images/home/why-choose-daybed.webp"
                alt="Why Choose Bali Luxe Management"
                width={520}
                height={560}
                className="home-why-img"
              />
            </div>

            {/* Right Text & Accordion */}
            <div className="home-why-text-col">
              <h2 className="home-why-title">
                WHY CHOOSE BALI<br />LUXE MANAGEMENT
              </h2>
              <div className="home-why-subtitle">
                PROFESSIONAL VILLA MANAGEMENT, WITHOUT THE NOISE
              </div>

              <WhyChooseAccordion />

              <Link href="/about-us" className="home-pillar-cta-btn" style={{ marginTop: '28px' }}>
                <span>MORE ABOUT US</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 10: NEWSLETTER (Reference Emerald Banner)
          ============================================================ */}
      <NewsletterBanner />
    </Reveal>
  );
}
