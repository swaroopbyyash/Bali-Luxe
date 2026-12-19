'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from '@/components/OptimizedImage';
import { usePathname } from 'next/navigation';
import { Mail, Phone, ArrowUp } from 'lucide-react';
import WhatsAppIcon from '@/components/icons/WhatsAppIcon';
import Magnetic from '@/components/motion/Magnetic';
import VantaBackground from '@/components/motion/VantaBackground';

export default function Footer() {
  const pathname = usePathname();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const isNew = pathname?.includes('-new');

  useEffect(() => {
    const checkScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', checkScroll, { passive: true });
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="public-footer bali-luxe-footer">
      {/* Ambient Fluid Fog Motion in Charcoal */}
      <VantaBackground
        effect="fog"
        highlightColor={0x353e4f}
        midtoneColor={0x1c212a}
        lowlightColor={0x11141a}
        baseColor={0x0a0c10}
        opacity={0.5}
        speed={0.75}
        interactive={false}
        style={{ zIndex: 0 }}
      />

      {/* Palm Trees Background with Multiply Blending & 50% Opacity */}
      <div className="footer-bg-wrap" aria-hidden="true">
        <Image
          src="/images/footer/footer-palms.webp"
          alt=""
          fill
          priority={false}
          className="footer-bg-img"
        />
      </div>

      <div className="footer-wrap">
        {/* ── 2-Column Grid (Reference Matched: Column 1 = Brand & Contact, Column 2 = Headline & Menu) ── */}
        <div className="footer-main-grid">
          {/* Column 1: Logo & Say Hello */}
          <div className="footer-col-left">
            <div className="footer-logo-box">
              <Link href="/" aria-label="Bali Luxe Management - Home">
                <Image
                  src="/images/logo-light.png"
                  alt="Bali Luxe Management"
                  width={150}
                  height={96}
                  className="footer-logo-img"
                />
              </Link>
            </div>

            <div className="footer-contact-block">
              <div className="footer-section-label">SAY HELLO</div>
              <div className="footer-contact-items">
                <a
                  href="mailto:info@baliluxemanagement.com"
                  className="footer-contact-link"
                >
                  <Mail size={15} className="contact-icon" />
                  <span>
                    Mail Us At : <strong className="contact-highlight">Info@baliluxemanagement.com</strong>
                  </span>
                </a>

                <a
                  href="https://wa.me/6282230887516?text=Hello%20Bali%20Luxe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-contact-link"
                >
                  <Phone size={15} className="contact-icon" />
                  <span>
                    Call Us At: <strong className="contact-highlight">+62 822 3088 7516</strong>
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Big Bellefair Statement & Menu (Both Left-Aligned in Column 2) */}
          <div className="footer-col-right">
            <div className="footer-headline-box">
              <h2 className="footer-headline">
                MANAGING VILLAS WITH<br />
                PRECISION, CARE &amp;<br />
                CLARITY.
              </h2>
            </div>

            <div className="footer-menu-block">
              <div className="footer-section-label">MENU</div>
              <nav className="footer-nav-menu">
                <Link href="/">Home</Link>
                <Link href="/our-villas">Our Villas</Link>
                <Link href="/about-us">About Us</Link>
                <Link href="/services">Services</Link>
                <Link href="/villas-for-sale">Sales</Link>
                <Link href="/blog">Blogs</Link>
                <Link href="/contact">Contact</Link>
              </nav>
            </div>
          </div>
        </div>

        {/* ── Full Width Subtle Divider Line ── */}
        <div className="footer-divider-line" />

        {/* ── Bottom Row: Copyright in Warm Luxury Bronze ── */}
        <div
          className="footer-bottom-row"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <p className="footer-copyright-text">
            Bali Luxe Management&copy; {new Date().getFullYear()}. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center', fontSize: '12px' }}>
            <Link href="/privacy-policy" style={{ color: 'rgba(255,255,255,0.72)', textDecoration: 'none' }}>
              Privacy Policy
            </Link>
            <Link href="/terms" style={{ color: 'rgba(255,255,255,0.72)', textDecoration: 'none' }}>
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>

      {/* ── Floating Action Widgets with Magnetic Physics ── */}
      <div className="footer-floating-widgets">
        {/* Floating WhatsApp Card & Button */}
        <Magnetic strength={0.35}>
          <a
            href="https://wa.me/6282230887516?text=Hello%20Bali%20Luxe"
            target="_blank"
            rel="noopener noreferrer"
            className="floating-wa-container"
            aria-label="Need Help? Chat with Us on WhatsApp"
          >
            <div className="wa-help-card">
              <span className="wa-help-sub">NEED HELP?</span>
              <span className="wa-help-main">CHAT WITH US</span>
            </div>
            <div className="wa-green-circle">
              <WhatsAppIcon size={21} color="#ffffff" className="wa-svg" />
            </div>
          </a>
        </Magnetic>

        {/* Scroll To Top Button */}
        <Magnetic strength={0.35}>
          <button
            type="button"
            onClick={scrollToTop}
            className={`floating-scroll-top ${showScrollTop ? 'visible' : ''}`}
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} />
          </button>
        </Magnetic>
      </div>
    </footer>
  );
}
