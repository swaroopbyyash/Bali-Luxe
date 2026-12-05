'use client';

import { useRef, useState, useEffect } from 'react';
import Image from '@/components/OptimizedImage';
import Link from 'next/link';
import { Bed, Bath, Maximize2, ArrowRight, ArrowLeft, ArrowUpRight } from 'lucide-react';
import LikeButton from '@/components/LikeButton';

const FEATURED_VILLAS = [
  {
    slug: 'luxury-1br-villa',
    title: 'Luxury 1 Bedroom Villa',
    tagline: 'Private pool villa with ocean views, Uluwatu',
    price: 'IDR 25M',
    unit: 'month',
    beds: '1 Bed',
    baths: '2 Bathrooms',
    area: '200 m²',
    image: '/images/home/villa-1br.webp',
  },
  {
    slug: 'palazzo-estate',
    title: 'Palazzo Estate',
    tagline: 'Family compound estate with private garden',
    price: 'IDR 32M',
    unit: 'month',
    beds: '5 Beds',
    baths: '5 Bathrooms',
    area: '350 m² + pool',
    image: '/images/home/villa-palazzo.webp',
  },
  {
    slug: '3-bedroom-rooftop-ocean-view-villa-for-sale',
    title: 'Rooftop Ocean View Villa',
    tagline: 'Panoramic sunset rooftop sanctuary, Melasti',
    price: 'IDR 45M',
    unit: 'month',
    beds: '3 Beds',
    baths: '3 Bathrooms',
    area: '340 m² + pool',
    image: '/images/home/villa-rooftop.webp',
  },
  {
    slug: 'large-3-bedroom-private-pool-villa-for-sale',
    title: 'Padang Padang Compound',
    tagline: 'Tropical garden villa with sunken pool lounge',
    price: 'IDR 38M',
    unit: 'month',
    beds: '3 Beds',
    baths: '4 Bathrooms',
    area: '420 m² + pool',
    image: '/images/home/villa-rentals-compound-clean.webp',
  },
];

export default function ServicesVillasShowcase() {
  const trackRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = () => {
    if (!trackRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = trackRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, []);

  const scrollBy = (offset) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    setTimeout(updateScrollState, 350);
  };

  return (
    <section className="services-villas-showcase">
      <div className="services-villas-showcase-inner">
        {/* Left Column: Title, Subtitle, Explore All + Scroll Arrows */}
        <div className="services-villas-showcase-left">
          <h2 className="services-villas-showcase-title">OUR VILLAS</h2>
          <p className="services-villas-showcase-sub">
            A CURATED COLLECTION OF WELL-MANAGED VILLAS
          </p>

          <div className="services-villas-showcase-actions">
            <Link href="/our-villas" className="services-villas-explore-btn">
              <span>Explore All</span>
              <ArrowRight size={14} />
            </Link>

            <div className="services-villas-nav-arrows">
              <button
                type="button"
                onClick={() => scrollBy(-384)}
                disabled={!canScrollLeft}
                className="services-villas-nav-circle"
                aria-label="Previous villas"
              >
                <ArrowLeft size={15} />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(384)}
                disabled={!canScrollRight}
                className="services-villas-nav-circle"
                aria-label="Next villas"
              >
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Horizontal Scroll Track with Exact Same Property Card Structure */}
        <div className="services-villas-showcase-track-wrap">
          <div
            ref={trackRef}
            onScroll={updateScrollState}
            className="home-villas-h-track"
          >
            {FEATURED_VILLAS.map((villa) => (
              <div key={villa.slug} className="home-ref-card-wrap">
                <div className="home-ref-card">
                  <Link
                    href={`/our-villas/${villa.slug}`}
                    className="home-ref-card-img-link"
                    aria-label={`View ${villa.title}`}
                  >
                    <Image
                      src={villa.image}
                      alt={villa.title}
                      width={560}
                      height={380}
                      className="home-ref-card-img"
                    />
                    <div className="home-ref-dots-capsule" aria-hidden="true">
                      <span className="ref-dot-pill" />
                      <span className="ref-dot-circle" />
                      <span className="ref-dot-circle" />
                    </div>
                    <div
                      className="ref-card-floating-actions"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                      }}
                    >
                      <div className="ref-card-action-circle">
                        <LikeButton slug={villa.slug} compact={true} />
                      </div>
                    </div>
                  </Link>

                  <div className="home-ref-card-body">
                    <div className="ref-card-header-row">
                      <h3 className="home-ref-card-title">
                        <Link href={`/our-villas/${villa.slug}`}>
                          {villa.title.toUpperCase()}
                        </Link>
                      </h3>
                      <div className="ref-card-price-block">
                        <strong className="home-ref-price-amount">{villa.price}</strong>
                        <span className="home-ref-price-unit">/{villa.unit}</span>
                      </div>
                    </div>

                    <p className="home-ref-card-subtitle">{villa.tagline}</p>

                    <div className="home-ref-card-specs-row">
                      <div className="home-ref-specs-left">
                        <span className="home-ref-spec-item">
                          <Bed size={15} className="home-ref-spec-icon" />
                          <span>{villa.beds}</span>
                        </span>
                        <span className="home-ref-spec-item">
                          <Bath size={15} className="home-ref-spec-icon" />
                          <span>{villa.baths}</span>
                        </span>
                        <span className="home-ref-spec-item">
                          <Maximize2 size={14} className="home-ref-spec-icon" />
                          <span>{villa.area}</span>
                        </span>
                      </div>

                      <Link
                        href={`/our-villas/${villa.slug}`}
                        className="ref-card-arrow-btn"
                        aria-label={`View dossier for ${villa.title}`}
                      >
                        <ArrowUpRight size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
