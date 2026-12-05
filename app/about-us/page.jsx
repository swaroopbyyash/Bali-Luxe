import Image from '@/components/OptimizedImage';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import GetInTouchSection from '@/components/contact/GetInTouchSection';
import VantaBackground from '@/components/motion/VantaBackground';
import AboutMetricsCounter from '@/components/about/AboutMetricsCounter';
import ServicesVillasShowcase from '@/components/services/ServicesVillasShowcase';
import AboutHeroReviewFlipper from '@/components/about/AboutHeroReviewFlipper';
import Reveal from '@/components/motion/Reveal';

export const metadata = {
  title: 'About Us — Bali Luxe Property Management',
  description: 'Professional villa management built on structure and trust across Canggu, Uluwatu, and Ubud in Bali.',
  alternates: { canonical: '/about-us' },
  openGraph: {
    title: 'About Us — Bali Luxe Property Management',
    description: 'Professional villa management built on structure and trust across Canggu, Uluwatu, and Ubud in Bali.',
    url: '/about-us',
    images: [{ url: '/images/home/real-estate-sales-sunlit.webp' }],
  },
};

export default function AboutUsPage() {
  return (
    <Reveal className="about-new-page page-white">
      {/* ============================================================
          SECTION 1: 50/50 EDITORIAL SPLIT HERO
          ============================================================ */}
      <section className="about-split-hero" aria-label="About Bali Luxe Hero">
        {/* Left Column: Clean Brand-Consistent Editorial Copy */}
        <div className="about-split-hero-left">
          <div className="about-split-hero-main">
            <h1 className="about-split-hero-title">
              BALI LUXE PROPERTY<br />MANAGEMENT
            </h1>
            <div className="about-split-eyebrow">
              PROFESSIONAL VILLA MANAGEMENT, BUILT ON STRUCTURE AND TRUST
            </div>

            <p className="about-split-hero-desc" style={{ marginBottom: '12px' }}>
              Full-spectrum villa management in Bali for owners who value clarity, consistency, and long-term asset care.
            </p>
            <p className="about-split-hero-desc">
              Through experienced teams, clear systems, and thoughtful hospitality, we protect your property&apos;s value while crafting exceptional guest stays.
            </p>

            <div className="about-split-hero-actions">
              <Link href="/our-villas" className="home-pillar-cta-btn">
                <span>VILLA RENTALS</span>
                <ArrowRight size={14} />
              </Link>
              <Link href="/services" className="about-split-secondary-link">
                <span>OUR SERVICES</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* Right Column: Full-Bleed Architectural Photo + Vertically Flipping Review Card */}
        <div className="about-split-hero-right">
          <Image
            src="/images/home/real-estate-sales-sunlit.webp"
            alt="Sunlit luxury Bali villa interior with tropical palms"
            fill
            priority
            className="about-split-hero-img"
            sizes="(max-width: 960px) 100vw, 50vw"
          />
          <div className="about-split-hero-scrim" aria-hidden="true" />

          <AboutHeroReviewFlipper />
        </div>
      </section>

      {/* ============================================================
          SECTION 2: 3 KEY METRICS BAR (White, Right Below Hero)
          ============================================================ */}
      <section className="home-section-white about-metrics-band">
        <div className="home-wrap">
          <AboutMetricsCounter />
        </div>
      </section>

      {/* ============================================================
          SECTION 2B: WHO WE ARE (Master Split Guideline, Sand)
          ============================================================ */}
      <section className="home-section-sand">
        <div className="home-wrap">
          <div className="home-sales-split" data-reveal-group data-stagger="0.08">
            <div className="home-sales-img-col" data-reveal>
              <Image
                src="/images/about/who-we-are-pavilion.webp"
                alt="Bali Luxe Villa Management Pool Pavilion"
                width={580}
                height={400}
                className="home-sales-img"
              />
            </div>

            <div className="home-sales-text-col" data-reveal>
              <h2 className="home-sales-title">WHO WE ARE</h2>
              <div className="home-sales-subtitle">
                STRUCTURED MANAGEMENT. THOUGHTFUL HOSPITALITY. TRUSTED RESULTS.
              </div>
              <p className="home-sales-p">
                We are a Bali-based villa management company partnering with private owners, developers, and investors across <strong>Canggu, Uluwatu, and Ubud</strong>.
              </p>
              <p className="home-sales-p">
                Combining local operational expertise with international hospitality standards, we focus on well-managed portfolios, clear processes, and long-term care.
              </p>
              <Link href="/contact" className="home-pillar-cta-btn">
                <span>CONNECT WITH US</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 3: OUR VALUES (White Editorial Grid + Vertical Dividers)
          ============================================================ */}
      <section className="home-section-white">
        <div className="home-wrap">
          <div className="about-new-center-header" style={{ marginBottom: '44px' }} data-reveal>
            <h2 className="about-new-teal-heading">OUR VALUES</h2>
            <div className="about-new-teal-sub">
              THE PRINCIPLES GUIDING EVERY VILLA WE MANAGE
            </div>
          </div>

          <div className="about-values-beige-grid" data-reveal-group data-stagger="0.08">
            {[
              {
                num: '01',
                title: 'Transparency',
                desc: 'Owners stay informed with clear updates and straightforward reporting.',
                icon: '/images/about/values/transparency.png',
                w: 131,
                h: 150,
              },
              {
                num: '02',
                title: 'Quality',
                desc: 'High standards across housekeeping, maintenance, and guest service.',
                icon: '/images/about/values/quality.png',
                w: 177,
                h: 150,
              },
              {
                num: '03',
                title: 'Data-Informed Decisions',
                desc: 'Pricing, performance, and strategy guided by experience and market insight.',
                icon: '/images/about/values/data-informed.png',
                w: 139,
                h: 150,
              },
              {
                num: '04',
                title: 'Collaboration',
                desc: 'A skilled in-house team working closely with trusted local partners.',
                icon: '/images/about/values/collaboration.png',
                w: 262,
                h: 150,
              },
              {
                num: '05',
                title: 'Accountability',
                desc: 'We take responsibility for results and stand behind our work.',
                icon: '/images/about/values/accountability.png',
                w: 125,
                h: 150,
              },
            ].map((val) => (
              <div key={val.num} className="about-value-beige-item" data-reveal>
                <div className="about-value-beige-num">{val.num}</div>
                <div className="about-value-beige-icon-wrap">
                  <Image
                    src={val.icon}
                    alt={val.title}
                    width={val.w}
                    height={val.h}
                    className="about-value-beige-icon"
                  />
                </div>
                <h3 className="about-value-beige-title">{val.title}</h3>
                <p className="about-value-beige-desc">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 4: OUR BELIEVE (Full-Bleed Smoky Fog)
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
          opacity={0.85}
          speed={1.35}
          interactive={false}
        />
        <div className="home-wrap" style={{ position: 'relative', zIndex: 2 }}>
          <div className="home-believe-content" data-reveal>
            <div className="home-believe-eyebrow">OUR BELIEVE</div>
            <blockquote className="home-believe-quote">
              To us, true luxury lives in connection — between people, places, and experiences. Each celebration, stay, or voyage we create is rooted in authenticity and detail — designed not to impress, but to move.
            </blockquote>
            <Link href="/contact" className="home-believe-link">
              LETTER FROM THE FOUNDER
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 5: OUR APPROACH (Exact 4-Card Overlay Grid, White)
          ============================================================ */}
      <section className="home-section-white">
        <div className="home-wrap">
          <div className="services-who-wrap">
            <div className="about-new-center-header" style={{ marginBottom: '36px' }} data-reveal>
              <h2 className="about-new-teal-heading">OUR APPROACH</h2>
            </div>
            <div className="services-who-grid" data-reveal-group data-stagger="0.08">
              {[
                {
                  title: 'Structure',
                  desc: 'Clear systems, defined responsibilities, and consistent standards across every villa.',
                  image: '/images/about/approach/structure-clean.webp',
                  icon: '/images/about/approach/icon-structure.png',
                },
                {
                  title: 'Transparency',
                  desc: 'Regular reporting, open communication, and full visibility into operations and performance.',
                  image: '/images/about/approach/transparency.webp',
                  icon: '/images/about/approach/icon-transparency.png',
                },
                {
                  title: 'Experience',
                  desc: 'Years of on-ground operational knowledge guiding decisions, not assumptions.',
                  image: '/images/about/approach/experience.webp',
                  icon: '/images/about/approach/icon-experience.png',
                },
                {
                  title: 'Consistency',
                  desc: 'Reliable execution that protects both the guest experience and the owner’s investment.',
                  image: '/images/about/approach/consistency.webp',
                  icon: '/images/about/approach/icon-consistency.png',
                },
              ].map((item) => (
                <div key={item.title} className="services-who-card about-approach-card" data-reveal>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 580px) 100vw, (max-width: 980px) 50vw, 25vw"
                    className="services-who-img"
                  />
                  <div className="services-who-gradient" aria-hidden="true" />
                  <Image
                    src={item.icon}
                    alt=""
                    width={26}
                    height={26}
                    aria-hidden="true"
                    loading="lazy"
                    className="about-approach-subtle-icon"
                  />
                  <div className="about-approach-content">
                    <h3 className="services-who-title">{item.title}</h3>
                    <p className="about-approach-desc">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 6: GET IN TOUCH (Sand)
          ============================================================ */}
      <GetInTouchSection />

      {/* ============================================================
          SECTION 5: OUR VILLAS HORIZONTAL SHOWCASE (White)
          ============================================================ */}
      <ServicesVillasShowcase />
    </Reveal>
  );
}
