import Image from '@/components/OptimizedImage';
import Link from 'next/link';
import {
  Zap,
  Diamond,
  Feather,
  Sun,
  Heart,
  Clock,
  Star,
  RotateCcw,
  Waves,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';
import ServicesHotspots from '@/components/services/ServicesHotspots';
import HorizontalCardSlider from '@/components/HorizontalCardSlider';
import {
  TestimonialSlider,
  WhyChooseAccordion,
  HomeQuickContactForm,
} from '@/components/home/HomeSectionsClient';
import { AboutVillasSlider } from '@/components/about/AboutNewClient';
import ServicesVillasShowcase from '@/components/services/ServicesVillasShowcase';
import HomeHeroCrossfade from '@/components/home/HomeHeroCrossfade';
import Magnetic from '@/components/motion/Magnetic';
import Reveal from '@/components/motion/Reveal';

export const metadata = {
  title: 'Services — Complete Villa Management Solutions | Bali Luxe',
  description: 'End-to-end villa management designed to protect your asset, simplify ownership, and deliver long-term performance across Bali.',
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Services — Complete Villa Management Solutions | Bali Luxe',
    description: 'End-to-end villa management designed to protect your asset and deliver long-term performance across Bali.',
    url: '/services',
    images: [{ url: '/images/services/marquee-property-management.webp' }],
  },
};

export default function ServicesPage() {
  return (
    <Reveal className="services-new-page page-white">
      {/* ============================================================
          SECTION 1: CENTERED HEADER + SWIFT HORIZONTAL GALLERY (White)
          ============================================================ */}
      <section className="home-section-white services-hero-band">
        <div className="home-wrap">
          <div className="services-new-hero-header">
            <h1 className="services-new-hero-title">OUR SERVICES</h1>
            <p className="services-new-hero-subtitle">
              Complete Villa Management Solutions
            </p>
          </div>
        </div>

        <div className="services-marquee-viewport" aria-label="Service Pillars Gallery">
          <div className="services-marquee-track">
            {[0, 1].map((dupIdx) => {
              const pillars = [
                {
                  title: 'Property Management',
                  lead: 'Full Operational Care for Your Villa',
                  desc: 'Our core service covers the complete day-to-day management of your property, ensuring it remains well-maintained, compliant, and guest-ready at all times.',
                  image: '/images/services/marquee-property-management.webp',
                },
                {
                  title: 'Rental & Revenue Management',
                  lead: 'Strategic Performance for Rental Villas',
                  desc: 'For owners who choose to rent their villas, we offer structured revenue management focused on sustainable income and quality guests, not short-term spikes.',
                  image: '/images/services/marquee-rental-revenue.webp',
                },
                {
                  title: 'Premium Guest Services',
                  lead: 'Thoughtful Hospitality That Elevates Every Stay',
                  desc: 'Exceptional guest experiences come from preparation, responsiveness, and attention to detail.',
                  image: '/images/services/marquee-guest-services.webp',
                },
                {
                  title: 'Owner Services',
                  lead: 'Support Designed Around You',
                  desc: 'We work with owners as long-term partners, providing services that make ownership seamless and stress-free.',
                  image: '/images/services/marquee-owner-services.webp',
                },
              ];
              return (
                <div key={dupIdx} className="services-marquee-group" aria-hidden={dupIdx === 1}>
                  {[...pillars, ...pillars].map((item, idx) => (
                    <div key={`${dupIdx}-${idx}-${item.title}`} className="services-marquee-card">
                      <Image
                        src={item.image}
                        alt={item.title}
                        width={420}
                        height={540}
                        className="services-marquee-img"
                      />
                      <div className="services-marquee-gradient" />
                      <div className="services-marquee-content">
                        <div className="services-marquee-title">{item.title}</div>
                        <div className="services-marquee-hover-details">
                          <div className="services-marquee-lead">{item.lead}</div>
                          <p className="services-marquee-desc">{item.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        <div className="home-wrap">
          <p className="services-unified-narrative">
            Owning a villa in Bali should feel rewarding — not demanding. We provide end-to-end management built for{' '}
            <strong>clarity, asset protection, and long-term performance</strong>.
          </p>
        </div>
      </section>

      {/* ============================================================
          SECTION 2: HOW OUR MANAGEMENT WORKS (Sand)
          ============================================================ */}
      <section className="home-section-sand">
        <div className="home-wrap">
          <div className="about-new-center-header" style={{ marginBottom: '40px' }} data-reveal>
            <h2 className="about-new-teal-heading">HOW OUR MANAGEMENT WORKS</h2>
            <div className="about-new-teal-sub">
              FOUR STRUCTURED PHASES FROM ONBOARDING TO PERFORMANCE
            </div>
          </div>

          <HorizontalCardSlider
            itemCount={4}
            prevLabel="Previous management phase"
            nextLabel="Next management phase"
            controlsLabel="Management phases slider controls"
            revealGroup
          >
            {[
              {
                step: '01',
                title: 'Discovery & Audit',
                desc: 'We evaluate your villa’s condition, market positioning, and revenue potential to define clear ownership goals.',
                icon: Heart,
              },
              {
                step: '02',
                title: 'Tailored Strategy',
                desc: 'A custom operational model built around your priorities—whether private family use, full-time rentals, or hybrid.',
                icon: Clock,
              },
              {
                step: '03',
                title: 'Seamless Onboarding',
                desc: 'We train dedicated on-site staff, implement preventative maintenance, and launch curated booking channels.',
                icon: Star,
              },
              {
                step: '04',
                title: 'Active Stewardship',
                desc: 'Daily hospitality, rigorous inspections, and transparent monthly financial reporting with zero guesswork.',
                icon: RotateCcw,
              },
            ].map((item) => {
              const IconComp = item.icon;
              return (
                <div key={item.step} className="services-process-card services-process-slide" data-reveal>
                  <div className="services-process-top">
                    <span className="services-process-step">{item.step}</span>
                    <span className="services-process-icon">
                      <IconComp size={18} />
                    </span>
                  </div>
                  <h3 className="services-process-title">{item.title}</h3>
                  <p className="services-process-desc">{item.desc}</p>
                </div>
              );
            })}
          </HorizontalCardSlider>
        </div>
      </section>

      {/* ============================================================
          SECTION 3: HOME STAGING & INTERIOR STYLING (White)
          ============================================================ */}
      <section className="home-section-white">
        <div className="home-wrap">
          <div className="about-new-center-header" style={{ marginBottom: '20px' }} data-reveal>
            <h2 className="about-new-teal-heading">HOME STAGING AND INTERIOR STYLING</h2>
            <div className="about-new-teal-sub">THOUGHTFUL DESIGN AND REFINED DETAIL.</div>
            <p
              className="services-new-staging-p"
              style={{ maxWidth: '640px', margin: '16px auto 0', textAlign: 'center' }}
            >
              A curated styling service designed to elevate your property&apos;s visual appeal and booking potential—available standalone or as part of a complete setup.
            </p>
          </div>

          <div className="services-bento-grid" style={{ marginTop: '28px' }} data-reveal-group data-stagger="0.07">
            {/* Row 1, Col 1: Photo */}
            <div className="services-bento-photo-tile" data-reveal>
              <Image
                src="/images/services/staging-styling.webp"
                alt="Styling and Furniture Guidance"
                width={500}
                height={500}
                className="services-bento-img"
              />
            </div>

            {/* Row 1, Col 2: Light Text Card */}
            <div className="services-bento-text-tile light" data-reveal>
              <h3 className="services-bento-title">Styling &amp; Furniture Guidance</h3>
              <p className="services-bento-desc">
                Tailored spatial layout, bespoke furnishings, and cohesive interior direction for modern tropical living.
              </p>
            </div>

            {/* Row 1, Col 3: Photo */}
            <div className="services-bento-photo-tile" data-reveal>
              <Image
                src="/images/services/staging-rental-readiness.webp"
                alt="Property Preparation for Rental Readiness"
                width={500}
                height={500}
                className="services-bento-img"
              />
            </div>

            {/* Row 1, Col 4: Dark Charcoal Text Card */}
            <div className="services-bento-text-tile dark" data-reveal>
              <h3 className="services-bento-title">Rental Readiness</h3>
              <p className="services-bento-desc">
                Complete turn-key property preparation calibrated for luxury bookings, photography, and guest comfort.
              </p>
            </div>

            {/* Row 2, Col 1: Slate Teal Text Card */}
            <div className="services-bento-text-tile slate" data-reveal>
              <h3 className="services-bento-title">Finishing Touches &amp; Detailing</h3>
              <p className="services-bento-desc">
                Layered linens, ambient lighting, and artisanal Balinese accents that elevate every guest arrival.
              </p>
            </div>

            {/* Row 2, Col 2: Photo */}
            <div className="services-bento-photo-tile" data-reveal>
              <Image
                src="/images/services/staging-curated-decor.webp"
                alt="Finishing Touches and Decorative Detailing"
                width={500}
                height={500}
                className="services-bento-img"
              />
            </div>

            {/* Row 2, Col 3: Light Text Card */}
            <div className="services-bento-text-tile light" data-reveal>
              <h3 className="services-bento-title">Curated Décor Selection</h3>
              <p className="services-bento-desc">
                Thoughtfully sourced ceramics, artwork, and natural textures to elevate overall aesthetic appeal.
              </p>
            </div>

            {/* Row 2, Col 4: Photo */}
            <div className="services-bento-photo-tile" data-reveal>
              <Image
                src="/images/services/staging-finishing-touches.webp"
                alt="Curated Decor Selection"
                width={500}
                height={500}
                className="services-bento-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 4: WHO OUR SERVICES ARE FOR (Sand)
          ============================================================ */}
      <section className="home-section-sand">
        <div className="home-wrap">
          <ServicesHotspots />
        </div>
      </section>

      {/* ============================================================
          SECTION 5: GUEST IMPRESSIONS (White)
          ============================================================ */}
      <section className="home-section-white band-white-reviews" style={{ padding: '48px 0 36px' }}>
        <TestimonialSlider />
      </section>

      {/* ============================================================
          SECTION 7: INVEST IN REAL ESTATE (Sand)
          ============================================================ */}
      <section className="home-section-sand">
        <div className="home-wrap">
          <div className="home-sales-split" data-reveal-group data-stagger="0.08">
            <div className="home-sales-img-col" data-reveal>
              <Image
                src="/images/home/real-estate-sales-sunlit.webp"
                alt="Invest in Real Estate Bali"
                width={580}
                height={400}
                className="home-sales-img"
              />
            </div>
            <div className="home-sales-text-col" data-reveal>
              <h2 className="home-sales-title">INVEST IN REAL<br />ESTATE</h2>
              <div className="home-sales-subtitle">FIND YOUR DREAM HOME IN BALI</div>
              <p className="home-sales-p">
                Explore a carefully curated collection of villas, residences, and investment opportunities across Bali&apos;s most sought-after locations.
              </p>
              <p className="home-sales-p">
                We guide you toward the right property — aligned with your lifestyle, objectives, and long-term vision — through transparent advice and end-to-end support.
              </p>
              <div className="home-sales-categories">
                Villas · Commercial Spaces · Land · Resale Properties
              </div>
              <Link href="/villas-for-sale" className="home-pillar-cta-btn">
                <span>EXPLORE PROPERTIES</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 11: OUR VILLAS HORIZONTAL SHOWCASE
          ============================================================ */}
      <ServicesVillasShowcase />
    </Reveal>
  );
}
