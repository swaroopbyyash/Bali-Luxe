'use client';

import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import OptimizedImage from '@/components/OptimizedImage';
import { getListingHeroSrc } from '@/lib/media';
import { Bed, Bath, Maximize2, ArrowRight, ArrowLeft, ArrowUpRight } from 'lucide-react';
import LikeButton from '@/components/LikeButton';
import Magnetic from '@/components/motion/Magnetic';


export default function HomeVillasHorizontalScroll({ initialVillas }) {
  const trackRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Default curated villas matching the user's reference
  const defaultVillas = [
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
      tagline: 'Tropical garden villa with sunken pool lounge, Padang Padang',
      price: 'IDR 38M',
      unit: 'month',
      beds: '3 Beds',
      baths: '4 Bathrooms',
      area: '420 m² + pool',
      image: '/images/home/villa-rentals-compound-clean.webp',
    },
  ];

  const villas = initialVillas && initialVillas.length > 0 ? initialVillas : defaultVillas;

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
    <div className="home-villas-hscroll-section">
      <div className="home-villas-hscroll-wrap">
        {/* Centered Top Header: Title and Subtitle Only */}
        <div className="home-villas-header-center">
          <h2 className="home-villas-intro-title">OUR VILLAS</h2>
          <p className="home-villas-intro-tag">
            A CURATED COLLECTION OF WELL-MANAGED VILLAS
          </p>
        </div>

        {/* Full-Width Horizontal Scroll Track of Reference Cards */}
        <div className="home-villas-track-container">
          <div
            ref={trackRef}
            onScroll={updateScrollState}
            className="home-villas-h-track"
          >
            {villas.map((villa) => (
              <div key={villa.slug} className="home-ref-card-wrap">
                <div className="home-ref-card">
                  {/* Top Image with Capsule Carousel Dots Indicator */}
                  <Link
                    href={`/our-villas/${villa.slug}`}
                    className="home-ref-card-img-link"
                    aria-label={`View ${villa.title}`}
                  >
                    <OptimizedImage
                      src={getListingHeroSrc(villa)}
                      alt={villa.title}
                      width={560}
                      height={380}
                      sizes="(max-width: 640px) 90vw, 400px"
                      className="home-ref-card-img"
                    />
                    {/* Reference Dots Badge */}
                    <div className="home-ref-dots-capsule" aria-hidden="true">
                      <span className="ref-dot-pill" />
                      <span className="ref-dot-circle" />
                      <span className="ref-dot-circle" />
                    </div>

                    {/* Floating Quick View & Like Actions on Image */}
                    <div className="ref-card-floating-actions" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                      <div className="ref-card-action-circle">
                        <LikeButton slug={villa.slug} compact={true} />
                      </div>
                    </div>
                  </Link>

                  {/* Card Body */}
                  <div className="home-ref-card-body">
                    {/* Row 1: Title on Left + Price on Right (Matching Reference) */}
                    <div className="ref-card-header-row">
                      <h3 className="home-ref-card-title">
                        <Link href={`/our-villas/${villa.slug}`}>
                          {villa.title.toUpperCase()}
                        </Link>
                      </h3>

                      <div className="ref-card-price-block">
                        <strong className="home-ref-price-amount">{villa.price}</strong>
                        <span className="home-ref-price-unit">/{villa.unit || 'month'}</span>
                      </div>
                    </div>

                    {/* Row 2: Subtitle / Tagline */}
                    <p className="home-ref-card-subtitle">
                      {villa.tagline}
                    </p>

                    {/* Row 3: Specs on Left + Circular Arrow Button on Right */}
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

                      {/* Signature Circular Black Arrow Button (↗) */}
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

        {/* Bottom Controls: Explore All + Carousel Arrows */}
        <div className="home-villas-intro-footer">
          <Magnetic strength={0.25}>
            <Link href="/our-villas" className="home-villas-explore-pill">
              <span>Explore All</span>
              <ArrowRight size={14} />
            </Link>
          </Magnetic>

          <div className="home-villas-arrows-group">
            <Magnetic strength={0.35}>
              <button
                type="button"
                onClick={() => scrollBy(-384)}
                disabled={!canScrollLeft}
                className="home-villas-arrow-circle"
                aria-label="Previous villas"
              >
                <ArrowLeft size={16} />
              </button>
            </Magnetic>
            <Magnetic strength={0.35}>
              <button
                type="button"
                onClick={() => scrollBy(384)}
                disabled={!canScrollRight}
                className="home-villas-arrow-circle"
                aria-label="Next villas"
              >
                <ArrowRight size={16} />
              </button>
            </Magnetic>
          </div>
        </div>
      </div>
    </div>
  );
}
