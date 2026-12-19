import Link from 'next/link';
import { PhoneCall, Clock, Mail, ArrowRight } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import ListingImage from '@/components/ListingImage';
import VantaBackground from '@/components/motion/VantaBackground';
import Reveal from '@/components/motion/Reveal';

export const metadata = {
  title: 'Contact Us — Bali Luxe Uluwatu Sanctuaries',
  description: 'Tell us when and where you would like to stay and we will confirm availability within 24 hours.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact Us — Bali Luxe Uluwatu Sanctuaries',
    description: 'Speak with our villa management and concierge team in Uluwatu, Bali.',
    url: '/contact',
    images: [{ url: '/images/home/hero-sunset-beach.webp' }],
  },
};

export default function ContactPage() {
  return (
    <Reveal className="contact-page-wrap" style={{ padding: 0 }}>
      {/* ============================================================
          1. TOP HERO SPLIT + FORM & PHOTO SPLIT (White)
          ============================================================ */}
      <section className="home-section-white contact-hero-band">
        <div className="home-wrap">
          <div className="contact-hero-split">
            <div>
              <div className="about-pill-badge" style={{ marginBottom: '14px' }}>
                <span>✦ PRIVATE CONCIERGE</span>
              </div>
              <h1 className="contact-hero-title">Contact Us</h1>
            </div>
            <p className="contact-hero-desc">
              Tell us when and where you&apos;d like to stay or invest, and our Bali concierge team will confirm availability within 24 hours.
            </p>
          </div>

          <div className="contact-main-split">
            {/* Left Column: Structured Form Card */}
            <ContactForm />

            {/* Right Column: Balanced Atmospheric Sanctuary Card */}
            <div className="contact-photo-card">
              <ListingImage
                src="bali-luxe/luxury-1br-villa/hero"
                alt="Uluwatu Clifftop Sanctuary"
                width={800}
                height={1000}
                priority
                crop={{ type: 'auto', source: true }}
                className="contact-photo-card-img"
              />
              <div className="contact-photo-overlay" />
              <div className="contact-photo-badge">
                Your Sanctuary
              </div>
              <div className="contact-photo-caption-card">
                <div className="contact-caption-eyebrow">24-HOUR CONCIERGE GUARANTEE</div>
                <h3 className="contact-caption-title">Canggu • Uluwatu • Ubud</h3>
                <p className="contact-caption-desc">
                  Direct owner &amp; guest coordination with zero platform fees or automated delays.
                </p>
                <a
                  href="https://wa.me/6282230887516?text=Hello%20Bali%20Luxe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-caption-wa-link"
                >
                  <span>Chat directly on WhatsApp</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          2. MIDDLE CHANNELS (3 BALANCED CARDS - Sand)
          ============================================================ */}
      <section className="home-section-sand">
        <div className="home-wrap">
          <div className="contact-channels-grid" data-reveal-group data-stagger="0.1">
            {/* Column 1: Call & WhatsApp */}
            <div className="contact-channel-card" data-reveal>
              <div className="contact-channel-icon-wrap">
                <PhoneCall size={20} />
              </div>
              <h3 className="contact-channel-title">Call &amp; WhatsApp</h3>
              <div className="contact-channel-line">
                <a href="https://wa.me/6282230887516?text=Hello%20Bali%20Luxe" target="_blank" rel="noopener noreferrer" className="contact-channel-link">
                  WhatsApp: +62 822 3088 7516
                </a>
              </div>
              <div className="contact-channel-line">
                <a href="tel:+6282230887516" className="contact-channel-link">
                  Call: +62 822 3088 7516
                </a>
              </div>
            </div>

            {/* Column 2: Working Hours */}
            <div className="contact-channel-card" data-reveal>
              <div className="contact-channel-icon-wrap">
                <Clock size={20} />
              </div>
              <h3 className="contact-channel-title">Working Hours</h3>
              <div className="contact-channel-line">Daily: 8am – 8pm WITA</div>
              <div className="contact-channel-line">24/7 Dedicated Concierge</div>
            </div>

            {/* Column 3: Write to Us */}
            <div className="contact-channel-card" data-reveal>
              <div className="contact-channel-icon-wrap">
                <Mail size={20} />
              </div>
              <h3 className="contact-channel-title">Write to Us</h3>
              <div className="contact-channel-line">
                <a href="mailto:info@baliluxemanagement.com" className="contact-channel-link">
                  info@baliluxemanagement.com
                </a>
              </div>
              <div className="contact-channel-line">
                <a href="mailto:concierge@baliluxemanagement.com" className="contact-channel-link">
                  concierge@baliluxemanagement.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          3. BOTTOM BANNER: DISCOVER YOUR NEXT ESCAPE (White)
          ============================================================ */}
      <section className="home-section-white">
        <div className="home-wrap">
          <div className="contact-bottom-banner" style={{ position: 'relative', overflow: 'hidden', margin: 0 }}>
            <VantaBackground
              effect="fog"
              highlightColor={0x4a5568}
              midtoneColor={0x242a35}
              lowlightColor={0x151820}
              baseColor={0x0f1218}
              opacity={0.62}
              speed={0.85}
              interactive={false}
              style={{ borderRadius: 'inherit', zIndex: 0 }}
            />

            <div style={{ position: 'relative', zIndex: 2 }} data-reveal>
              <div className="contact-bottom-tag">Start now</div>
              <h2 className="contact-bottom-title">
                Discover your next perfect tropical escape
              </h2>
              <p className="contact-bottom-subtitle">
                Plan your stay in minutes and enjoy every moment of your private Bali retreat with dedicated on-ground hospitality.
              </p>
              <Link href="/our-villas" className="pill">
                Explore Sanctuaries <ArrowRight size={15} className="pill-arrow" />
              </Link>
            </div>

            <div className="contact-bottom-photos" style={{ position: 'relative', zIndex: 2 }}>
              <div className="contact-bottom-photo-item">
                <ListingImage
                  src="bali-luxe/palazzo-estate/hero"
                  alt="Palazzo Estate Uluwatu"
                  width={500}
                  height={650}
                  crop={{ type: 'auto', source: true }}
                />
              </div>
              <div className="contact-bottom-photo-item">
                <ListingImage
                  src="bali-luxe/3-bedroom-rooftop-ocean-view-villa-for-sale/hero"
                  alt="Melasti Bay Clifftop Residence"
                  width={500}
                  height={650}
                  crop={{ type: 'auto', source: true }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
