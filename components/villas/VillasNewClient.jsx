'use client';

import { useState, useMemo, useRef } from 'react';
import Link from 'next/link';
import OptimizedImage from '@/components/OptimizedImage';
import { getListingHeroSrc } from '@/lib/media';
import { Search, Bed, Bath, Maximize2, Waves, ArrowRight, ArrowLeft, ArrowUpRight, MapPin, Home } from 'lucide-react';
import LikeButton from '@/components/LikeButton';
import CustomerReviewsSection from '@/components/CustomerReviewsSection';
import GetInTouchSection from '@/components/contact/GetInTouchSection';
import Reveal from '@/components/motion/Reveal';

function formatPrice(price, fallback = 'IDR 25M') {
  if (!price) return fallback;
  if (typeof price === 'string') {
    return price.replace(/\s*\/\s*(mo|month)\b/gi, '').trim();
  }
  if (typeof price === 'object') {
    if (price.value !== undefined) {
      if (typeof price.value === 'number') {
        if (price.unit && price.unit.includes('million IDR')) {
          return `IDR ${price.value}M`;
        }
        if (price.unit && price.unit.includes('USD')) {
          return `USD $${price.value.toLocaleString()}`;
        }
        return `${price.value} ${price.unit || ''}`.trim();
      }
      return String(price.value);
    }
  }
  return fallback;
}

export default function VillasNewClient({ initialListings = [] }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all'); // 'all' | 'for-rent' | 'for-sale'
  const [locationFilter, setLocationFilter] = useState('all');
  const [bedroomFilter, setBedroomFilter] = useState('all');
  const gridSectionRef = useRef(null);

  const scrollToGrid = () => {
    if (gridSectionRef.current) {
      gridSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Fallback curated listings if database is empty - 100% exclusive rental portfolio
  const defaultListings = [
    {
      slug: 'luxury-1br-villa',
      title: 'Luxury 1BR Villa',
      location: 'Uluwatu, Bali',
      status: 'for-rent',
      category: 'for-rent',
      beds: 1,
      baths: 1,
      area: 120,
      image: '/images/home/villa-1br.webp',
      price: 'USD $4,200 / mo',
      badge: 'For Rent',
      feature: 'Private Pool',
    },
    {
      slug: 'palazzo-estate',
      title: 'Palazzo Estate',
      location: 'Bingin / Uluwatu, Bali',
      status: 'for-rent',
      category: 'for-rent',
      beds: 3,
      baths: 3,
      area: 1400,
      image: '/images/home/villa-palazzo.webp',
      price: 'USD $12,500 / mo',
      badge: 'For Rent',
      feature: 'Private Garden & Compound',
    },
    {
      slug: 'cliffside-sanctuary-rental',
      title: 'The Cliffside Sanctuary',
      location: 'Melasti, Uluwatu, Bali',
      status: 'for-rent',
      category: 'for-rent',
      beds: 3,
      baths: 3,
      area: 450,
      image: '/images/home/villa-rooftop.webp',
      price: 'USD $8,800 / mo',
      badge: 'For Rent',
      feature: 'Infinity Sunset Pool',
    },
    {
      slug: 'canggu-coastal-villa-rental',
      title: 'Canggu Coastal Villa',
      location: 'Berawa, Canggu, Bali',
      status: 'for-rent',
      category: 'for-rent',
      beds: 2,
      baths: 2,
      area: 280,
      image: '/images/home/villa-management-pool-clean.webp',
      price: 'USD $5,400 / mo',
      badge: 'For Rent',
      feature: 'Pool & Ricefield Views',
    },
    {
      slug: 'padang-ocean-villa-rental',
      title: 'Padang Padang Ocean Villa',
      location: 'Padang Padang, Bali',
      status: 'for-rent',
      category: 'for-rent',
      beds: 3,
      baths: 4,
      area: 380,
      image: '/images/home/villa-rentals-compound-clean.webp',
      price: 'USD $7,200 / mo',
      badge: 'For Rent',
      feature: 'Panoramic Clifftop Ocean View',
    },
    {
      slug: 'ubud-river-sanctuary-rental',
      title: 'Ubud River Sanctuary',
      location: 'Sayan, Ubud, Bali',
      status: 'for-rent',
      category: 'for-rent',
      beds: 2,
      baths: 2,
      area: 310,
      image: '/images/home/villa-rentals-compound-clean.webp',
      price: 'USD $6,200 / mo',
      badge: 'For Rent',
      feature: 'Jungle Riverfront & Plunge Pool',
    },
  ];

  const rawListings = initialListings.length > 0 ? initialListings : defaultListings;

  const filteredListings = useMemo(() => {
    return rawListings.filter((villa) => {
      const q = searchTerm.toLowerCase().trim();
      const matchSearch =
        !q ||
        villa.title?.toLowerCase().includes(q) ||
        villa.location?.toLowerCase().includes(q) ||
        villa.feature?.toLowerCase().includes(q) ||
        villa.tagline?.toLowerCase().includes(q) ||
        (villa.category && villa.category.toLowerCase().includes(q));

      // Category Pill filtering (Region / Collection)
      let matchCategory = true;
      if (activeFilter === 'uluwatu') {
        matchCategory =
          villa.location?.toLowerCase().includes('uluwatu') ||
          villa.location?.toLowerCase().includes('melasti') ||
          villa.location?.toLowerCase().includes('bingin') ||
          villa.location?.toLowerCase().includes('padang');
      } else if (activeFilter === 'canggu') {
        matchCategory =
          villa.location?.toLowerCase().includes('canggu') ||
          villa.location?.toLowerCase().includes('berawa');
      }

      const matchLocation =
        locationFilter === 'all' ||
        (villa.location && villa.location.toLowerCase().includes(locationFilter.toLowerCase()));

      let matchBedrooms = true;
      if (bedroomFilter !== 'all') {
        const beds = Number(villa.beds) || 0;
        if (bedroomFilter === '1') matchBedrooms = beds === 1;
        else if (bedroomFilter === '2') matchBedrooms = beds === 2;
        else if (bedroomFilter === '3') matchBedrooms = beds >= 3;
      }

      return matchSearch && matchCategory && matchLocation && matchBedrooms;
    });
  }, [rawListings, searchTerm, activeFilter, locationFilter, bedroomFilter]);

  const resetAllFilters = () => {
    setSearchTerm('');
    setActiveFilter('all');
    setLocationFilter('all');
    setBedroomFilter('all');
  };

  return (
    <Reveal className="villas-new-main">
      {/* ============================================================
          TOP HERO SECTION: FULL SCREEN SUNSET OCEAN BACKGROUND
          (Exact Reference: Home Hero Sunset Beach with Floating Capsule Bar)
          ============================================================ */}
      <section
        className="villas-fullscreen-hero"
        data-hero-cover="true"
        aria-label="Our Villas Hero"
      >
        {/* Full-Bleed Villa Coastal Background Media */}
        <div className="villas-fullscreen-hero-bg" aria-hidden="true">
          <OptimizedImage
            src="/images/villas/our-villas-cover-aerial.webp"
            alt="Aerial view of beachfront luxury villa pool surrounded by tropical palms"
            fill
            priority
            className="villas-fullscreen-hero-img"
            sizes="100vw"
          />
          <div className="villas-fullscreen-hero-overlay" />
        </div>

        {/* Centered Editorial Content matching reference */}
        <div className="villas-fullscreen-hero-content">
          <h1 className="villas-fullscreen-headline">
            Our Villas
          </h1>

          <p className="villas-fullscreen-subheading">
            A Curated Collection of Well-Managed Villas
          </p>

          {/* Bottom Floating Master Search Capsule Bar */}
          <div className="villas-capsule-bar-wrapper">
            <div className="villas-capsule-bar villas-capsule-master" role="search">
              <div className="villas-capsule-segment villas-capsule-search-segment">
                <div className="villas-capsule-icon-wrap">
                  <Search size={16} className="villas-capsule-icon" />
                </div>
                <div className="villas-capsule-text-col">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') scrollToGrid();
                    }}
                    placeholder="Search villas by name, location, or feature..."
                    className="villas-capsule-input villas-capsule-master-input"
                    aria-label="Master search villas"
                  />
                </div>
              </div>

              <button
                type="button"
                className="villas-capsule-btn"
                onClick={scrollToGrid}
                aria-label="Search villas"
              >
                <span>Search</span>
                <Search size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* White Section: Separate Location & Bedroom Filters + 3-Col Grid */}
      <section className="home-section-white" style={{ paddingTop: 0, paddingBottom: '72px' }}>
        <div className="villas-new-container" ref={gridSectionRef}>
          {/* Separate Location & Bedroom Filter Bar */}
          <section className="villas-filter-toolbar" aria-label="Filter villas">
            <div className="villas-filter-controls">
              <div className="villas-filter-pill-box">
                <MapPin size={15} className="villas-filter-pill-icon" />
                <span className="villas-filter-pill-label">Location</span>
                <select
                  className="villas-filter-pill-select"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  aria-label="Filter by location"
                >
                  <option value="all">All Bali Locations</option>
                  <option value="uluwatu">Uluwatu, Bali</option>
                  <option value="canggu">Canggu, Bali</option>
                  <option value="bingin">Bingin / Uluwatu</option>
                  <option value="melasti">Melasti, Bali</option>
                  <option value="padang padang">Padang Padang</option>
                  <option value="ubud">Ubud, Bali</option>
                </select>
              </div>

              <div className="villas-filter-pill-box">
                <Bed size={15} className="villas-filter-pill-icon" />
                <span className="villas-filter-pill-label">Bedrooms</span>
                <select
                  className="villas-filter-pill-select"
                  value={bedroomFilter}
                  onChange={(e) => setBedroomFilter(e.target.value)}
                  aria-label="Filter by bedrooms"
                >
                  <option value="all">Any Bedrooms</option>
                  <option value="1">1 Bedroom</option>
                  <option value="2">2 Bedrooms</option>
                  <option value="3">3+ Bedrooms</option>
                </select>
              </div>

              {(searchTerm || locationFilter !== 'all' || bedroomFilter !== 'all') && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="villas-filter-clear-btn"
                >
                  Clear filters
                </button>
              )}
            </div>

            <div className="villas-filter-count">
              Showing {filteredListings.length} {filteredListings.length === 1 ? 'Villa' : 'Villas'}
            </div>
          </section>

          {/* 3-Column Villa Listing Grid */}
          <section className="villas-new-grid-section">
          {filteredListings.length === 0 ? (
            <div className="villas-new-empty">
              <p>No villas found matching &ldquo;{searchTerm}&rdquo;.</p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="villas-new-reset-btn"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="villas-new-grid">
              {filteredListings.map((villa) => {
                const imgSrc = getListingHeroSrc(villa, '/images/home/villa-1br.webp');
                return (
                  <div key={villa.slug} className="villas-new-card">
                    <Link href={`/our-villas/${villa.slug}`} className="villas-new-card-img-link" aria-label={`View ${villa.title}`}>
                      <OptimizedImage
                        src={imgSrc}
                        alt={villa.title}
                        width={580}
                        height={390}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="villas-new-card-img"
                      />

                      {/* Capsule Carousel Dots Indicator (Reference Matched) */}
                      <div className="home-ref-dots-capsule" aria-hidden="true">
                        <span className="ref-dot-pill" />
                        <span className="ref-dot-circle" />
                        <span className="ref-dot-circle" />
                      </div>

                      {/* Floating Like Button on Image Top-Right */}
                      <div className="ref-card-floating-like" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                        <LikeButton slug={villa.slug} compact={true} />
                      </div>
                    </Link>

                    <div className="villas-new-card-body">
                      {/* Row 1: Title on Left + Price on Right */}
                      <div className="ref-card-header-row">
                        <h3 className="villas-new-card-title">
                          <Link href={`/our-villas/${villa.slug}`}>
                            {villa.title.toUpperCase()}
                          </Link>
                        </h3>

                        <div className="ref-card-price-block">
                          <span className="ref-price-amount">{formatPrice(villa.price, 'IDR 25M')}</span>
                          <span className="ref-price-period">/month</span>
                        </div>
                      </div>

                      {/* Row 2: Location */}
                      <p className="ref-card-address">{villa.tagline || villa.location || 'Private pool villa with ocean views, Uluwatu'}</p>

                      {/* Row 3: Specs + Circular Arrow Button */}
                      <div className="ref-card-specs-row">
                        <div className="ref-card-specs-left">
                          <span className="villas-new-spec-item">
                            <Bed size={15} />
                            <span>{villa.beds || 1} Bed</span>
                          </span>
                          <span className="villas-new-spec-item">
                            <Bath size={15} />
                            <span>{villa.baths || 1} Bath</span>
                          </span>
                          <span className="villas-new-spec-item">
                            <Maximize2 size={14} />
                            <span>{typeof villa.area === 'string' && villa.area.includes('m²') ? villa.area : `${villa.area || 200} m²`}</span>
                          </span>
                        </div>

                        <Link
                          href={`/our-villas/${villa.slug}`}
                          className="ref-card-arrow-btn"
                          aria-label={`View ${villa.title}`}
                        >
                          <ArrowUpRight size={16} />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          </section>
        </div>
      </section>

      {/* Sand Section: GUEST REVIEWS (Google Customer Reviews Carousel) */}
      <section className="home-section-sand" style={{ padding: '48px 0 36px' }}>
        <CustomerReviewsSection />
      </section>

      {/* White Section: GET IN TOUCH */}
      <div className="band-white-contact">
        <GetInTouchSection />
      </div>
    </Reveal>
  );
}
