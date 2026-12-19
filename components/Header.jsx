'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from '@/components/OptimizedImage';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight } from 'lucide-react';
import SavedCounter from '@/components/SavedCounter';
import WhatsAppIcon from '@/components/icons/WhatsAppIcon';
import Magnetic from '@/components/motion/Magnetic';

export default function Header() {
  const pathname = usePathname();
  const isCoverPath =
    pathname === '/' ||
    pathname === '/our-villas' ||
    pathname === '/villas-for-sale';

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hasCover, setHasCover] = useState(isCoverPath);
  const [isScrolled, setIsScrolled] = useState(false);

  // Check if current page has a top cover/hero element and monitor scroll position
  const evaluateHeaderState = useCallback(() => {
    // Top cover elements across pages: Home hero sky, Our Villas full-screen hero, Sales banner
    const coverSelectors = [
      '.home-hero-sky',
      '.villas-fullscreen-hero',
      '.villas-new-hero-banner',
      '[data-hero-cover="true"]',
    ];

    let foundHero = null;
    for (const sel of coverSelectors) {
      const el = document.querySelector(sel);
      if (el) {
        foundHero = el;
        break;
      }
    }

    if (!foundHero) {
      if (!isCoverPath) {
        setHasCover(false);
        setIsScrolled(true);
      }
      return;
    }

    setHasCover(true);
    const rect = foundHero.getBoundingClientRect();
    // Header height is approx 72px; when hero bottom crosses above header, trigger scrolled state
    const pastHero = rect.bottom <= 72;
    setIsScrolled(pastHero);
  }, [isCoverPath]);

  useEffect(() => {
    // Initial evaluation
    evaluateHeaderState();

    let ticking = false;
    const handleScrollOrResize = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          evaluateHeaderState();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });

    // Re-check after brief delay to accommodate hydration / DOM mounting
    const timer = setTimeout(evaluateHeaderState, 120);

    return () => {
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
      clearTimeout(timer);
    };
  }, [pathname, evaluateHeaderState]);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Our Villas', href: '/our-villas' },
    { label: 'About Us', href: '/about-us' },
    { label: 'Services', href: '/services' },
    { label: 'Sales', href: '/villas-for-sale' },
  ];

  // The header is transparent only when on a page with a cover hero AND before scrolling past it
  const isTransparent = hasCover && !isScrolled;

  return (
    <header
      className={`public-header ${isTransparent ? 'header-transparent' : 'header-scrolled'}`}
    >
      <div className="header-inner">
        {/* Left: Crossfading Bali Luxe Logo */}
        <Link href="/" className="header-logo-link" aria-label="Bali Luxe Management - Home">
          <div className="header-logo-stack">
            <Image
              src="/images/logo-light.png"
              alt="Bali Luxe Management"
              width={112}
              height={70}
              loading="eager"
              className={`header-logo-img logo-light ${isTransparent ? 'active' : ''}`}
            />
            <Image
              src="/images/logo-dark.png"
              alt="Bali Luxe Management"
              width={112}
              height={70}
              loading="eager"
              className={`header-logo-img logo-dark ${!isTransparent ? 'active' : ''}`}
            />
          </div>
        </Link>

        {/* Right: Clean Navigation Links & Pill CTA (Reference: Hydraoo) */}
        <nav className="header-nav-desktop">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== '/' && pathname.startsWith(link.href.replace('-new', '')));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link-item ${isActive ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            );
          })}

          <SavedCounter isTransparent={isTransparent} />

          {/* Pill CTA Button with Magnetic Pull */}
          <Magnetic strength={0.25}>
            <a
              href="https://wa.me/6282230887516?text=Hello%20Bali%20Luxe"
              target="_blank"
              rel="noopener noreferrer"
              className={`header-cta-pill ${isTransparent ? 'pill-transparent' : 'pill-scrolled'}`}
            >
              <span>Inquire Now</span>
              <span className="pill-arrow-wrap">
                <ArrowRight size={12} strokeWidth={2.5} />
              </span>
            </a>
          </Magnetic>
        </nav>

        {/* Mobile Actions */}
        <div className="header-mobile-actions">
          <SavedCounter isTransparent={isTransparent} />
          <button
            type="button"
            className={`mobile-menu-toggle ${isTransparent ? 'btn-light' : 'btn-dark'}`}
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-nav-drawer">
          <div className="mobile-nav-links">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== '/' && pathname.startsWith(link.href.replace('-new', '')));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="mobile-nav-link"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact Us
            </Link>
          </div>

          <div className="mobile-drawer-footer">
            <div className="mobile-contact-card">
              <div className="concierge-title">Bali Luxe Concierge</div>
              <a
                href="https://wa.me/6282230887516?text=Hello%20Bali%20Luxe"
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-wa-btn"
                style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
              >
                <WhatsAppIcon size={16} color="#ffffff" />
                <span>Chat on WhatsApp (+62 822 3088 7516)</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
