'use client';

import { useState, useMemo, useRef } from 'react';
import Link from 'next/link';
import OptimizedImage from '@/components/OptimizedImage';
import { getListingHeroSrc } from '@/lib/media';
import { Search, Bed, Bath, Maximize2, Waves, ArrowRight, ArrowLeft, ArrowUpRight, MapPin, Home } from 'lucide-react';
import LikeButton from '@/components/LikeButton';
import CustomerReviewsSection from '@/components/CustomerReviewsSection';
import GetInTouchSection from '@/components/contact/GetInTouchSection';

function formatPrice(price, fallback = '$ 1,850,000') {
  if (!price) return fallback;
  if (typeof price === 'string') return price;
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

export default function SalesNewClient({ initialListings = [] }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all'); // 'all' | 'villas' | 'land'
  const [locationFilter, setLocationFilter] = useState('all');
  const [bedroomFilter, setBedroomFilter] = useState('all');
  const gridSectionRef = useRef(null);

  const scrollToGrid = () => {
    if (gridSectionRef.current) {
      gridSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Fallback curated listings - 100% exclusive for-sale & investment portfolio
  const defaultSales = [
    {
      slug: '3-bedroom-rooftop-ocean-view-villa-for-sale',
      title: '3-Bedroom Rooftop Ocean View Villa',
      location: 'Melasti, Uluwatu, Bali',
      beds: 3,
      baths: 3,
      area: 340,
      image: '/images/home/villa-rooftop.webp',
      price: 'USD $580,000',
      badge: 'For Sale',
      feature: 'Ocean View Rooftop',
    },
    {
      slug: 'large-3-bedroom-private-pool-villa-for-sale',
      title: 'Large 3-Bedroom Private Pool Villa',
      location: 'Padang Padang, Bali',
      beds: 3,
      baths: 4,
      area: 420,
      image: '/images/home/villa-palazzo.webp',
      price: 'USD $695,000',
      badge: 'For Sale',
      feature: 'Private Pool & Garden',
    },
    {
      slug: '2-bed-villa-rooftop-ocean-view-for-sale',
      title: '2-Bed Villa Rooftop Ocean View',
      location: 'Melasti, Uluwatu, Bali',
      beds: 2,
      baths: 2,
      area: 210,
      image: '/images/home/villa-1br.webp',
      price: 'USD $420,000',
      badge: 'For Sale',
      feature: 'Modern Luxury Villa',
    },
    {
      slug: 'freehold-land-for-sale-in-melasti-uluwatu-180-ocean-view',
      title: 'Freehold Land in Melasti (180° Ocean View)',
      location: 'Melasti Clifftops, Bali',
      beds: 0,
      baths: 0,
      area: 1200,
      image: '/images/home/why-choose-beach-clean.jpg',
      price: 'USD $890,000',
      isLand: true,
      category: 'land',
      badge: 'Freehold Land',
      feature: '180° Panoramic Ocean View',
    },
    {
      slug: 'clifftop-luxury-compound-sale',
      title: 'Clifftop Luxury Compound for Sale',
      location: 'Bingin / Uluwatu, Bali',
      beds: 4,
      baths: 5,
      area: 650,
      image: '/images/home/villa-palazzo.webp',
      price: 'USD $1,250,000',
      badge: 'For Sale',
      feature: 'Exclusive Clifftop Estate',
    },
    {
      slug: 'echo-beach-investment-villa-sale',
      title: 'Echo Beach Turnkey Villa for Sale',
      location: 'Canggu, Bali',
      beds: 2,
      baths: 2,
      area: 280,
      image: '/images/home/villa-management-pool-clean.webp',
      price: 'USD $520,000',
      badge: 'For Sale',
      feature: 'Turnkey Rental ROI 14%',
    },
  ];

  const rawListings = initialListings.length > 0 ? initialListings : defaultSales;

  const filtered = useMemo(() => {
    return rawListings.filter((l) => {
      const q = searchTerm.toLowerCase().trim();
      const matchSearch =
        !q ||
        l.title?.toLowerCase().includes(q) ||
        l.location?.toLowerCase().includes(q) ||
        l.feature?.toLowerCase().includes(q) ||
        l.tagline?.toLowerCase().includes(q);

      if (!matchSearch) return false;

      // Property type filter
      if (activeFilter === 'villas') {
        if (l.isLand || l.category === 'land' || l.beds === 0) return false;
      } else if (activeFilter === 'land') {
        if (!l.isLand && l.category !== 'land' && l.kind !== 'land') return false;
      }

      // Location filter
      if (locationFilter !== 'all') {
        if (!l.location || !l.location.toLowerCase().includes(locationFilter.toLowerCase())) {
          return false;
        }
      }

      // Bedroom filter
      if (bedroomFilter !== 'all') {
        const beds = Number(l.beds) || 0;
        if (bedroomFilter === '1' && beds !== 1) return false;
        if (bedroomFilter === '2' && beds !== 2) return false;
        if (bedroomFilter === '3' && beds < 3) return false;
      }

      return true;
    });
  }, [rawListings, searchTerm, activeFilter, locationFilter, bedroomFilter]);

  const resetAllFilters = () => {
    setSearchTerm('');
    setActiveFilter('all');
    setLocationFilter('all');
    setBedroomFilter('all');
  };

  return (
    <div className="villas-new-main">
      {/* ============================================================
          TOP HERO SECTION: FULL SCREEN SUNSET OCEAN BACKGROUND
          (Exact Reference: Home Hero Sunset Beach with Floating Capsule Bar)
          ============================================================ */}
      <section
        className="villas-fullscreen-hero"
        data-hero-cover="true"
        aria-label="Villas for Sale Hero"
      >
        {/* Full-Bleed Oceanfront Infinity Pool Background Media */}
        <div className="villas-fullscreen-hero-bg" aria-hidden="true">
          <OptimizedImage
            src="/images/sales/sales-hero.webp"
            alt="Oceanfront infinity pool and tropical palm overlooking the sea in Bali"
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
            Invest in Bali
          </h1>

          <p className="villas-fullscreen-subheading">
            Find the Right Property in Bali — With Confidence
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
                    placeholder="Search villas or land by name, location, or feature..."
                    className="villas-capsule-input villas-capsule-master-input"
                    aria-label="Master search properties"
                  />
                </div>
              </div>

              <button
                type="button"
                className="villas-capsule-btn"
                onClick={scrollToGrid}
                aria-label="Search properties"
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
        <div className="villas-new-container sales-new-container" ref={gridSectionRef}>
          {/* Separate Location & Bedroom Filter Bar */}
          <section className="villas-filter-toolbar" aria-label="Filter properties">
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
                  <option value="melasti">Melasti Clifftops</option>
                  <option value="uluwatu">Uluwatu, Bali</option>
                  <option value="padang padang">Padang Padang</option>
                  <option value="canggu">Canggu, Bali</option>
                  <option value="bingin">Bingin</option>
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
              Showing {filtered.length} {filtered.length === 1 ? 'Property' : 'Properties'}
            </div>
          </section>

          {/* 3-Column Luxury Grid */}
          <section className="villas-new-grid-section">
          {filtered.length === 0 ? (
            <div className="villas-new-empty">
              <p>No investment opportunities matching &ldquo;{searchTerm}&rdquo;.</p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="villas-new-reset-btn"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="villas-new-grid">
              {filtered.map((item) => {
                const imgSrc = getListingHeroSrc(item, '/images/home/villa-rooftop.webp');

                return (
                  <div key={item.slug} className="villas-new-card">
                    <Link href={`/villas-for-sale/${item.slug}`} className="villas-new-card-img-link" aria-label={`View ${item.title}`}>
                      <OptimizedImage
                        src={imgSrc}
                        alt={item.title}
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
                        <LikeButton slug={item.slug} compact={true} />
                      </div>
                    </Link>

                    <div className="villas-new-card-body">
                      {/* Row 1: Title on Left + Price on Right */}
                      <div className="ref-card-header-row">
                        <h3 className="villas-new-card-title">
                          <Link href={`/villas-for-sale/${item.slug}`}>
                            {item.title.toUpperCase()}
                          </Link>
                        </h3>

                        <div className="ref-card-price-block">
                          <span className="ref-price-amount">{formatPrice(item.price, 'USD $580,000')}</span>
                        </div>
                      </div>

                      {/* Row 2: Location */}
                      <p className="ref-card-address">{item.location || 'Melasti Clifftops, Uluwatu, Bali'}</p>

                      {/* Row 3: Specs + Circular Arrow Button */}
                      <div className="ref-card-specs-row">
                        <div className="ref-card-specs-left">
                          {!item.isLand ? (
                            <>
                              <span className="villas-new-spec-item">
                                <Bed size={15} />
                                <span>{item.beds || 2} Bed</span>
                              </span>
                              <span className="villas-new-spec-item">
                                <Bath size={15} />
                                <span>{item.baths || 2} Bath</span>
                              </span>
                              <span className="villas-new-spec-item">
                                <Maximize2 size={14} />
                                <span>{typeof item.area === 'string' && item.area.includes('m²') ? item.area : `${item.area || 250} m²`}</span>
                              </span>
                            </>
                          ) : (
                            <>
                              <span className="villas-new-spec-item">
                                <Waves size={15} />
                                <span>Ocean View</span>
                              </span>
                              <span className="villas-new-spec-item">
                                <Maximize2 size={14} />
                                <span>{typeof item.area === 'string' && item.area.includes('m²') ? item.area : `${item.area || 1200} m²`}</span>
                              </span>
                            </>
                          )}
                        </div>

                        <Link
                          href={`/villas-for-sale/${item.slug}`}
                          className="ref-card-arrow-btn"
                          aria-label={`View ${item.title}`}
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
    </div>
  );
}
