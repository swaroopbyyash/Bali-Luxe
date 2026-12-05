'use client';

import Link from 'next/link';
import OptimizedImage from '@/components/OptimizedImage';
import { getListingHeroSrc } from '@/lib/media';
import { Bed, Bath, Maximize2, ArrowRight, ArrowUpRight } from 'lucide-react';
import LikeButton from '@/components/LikeButton';

const FEATURED_SALES = [
  {
    slug: '3-bedroom-rooftop-ocean-view-villa-for-sale',
    title: '3-Bedroom Rooftop Ocean View Villa',
    tagline: 'Luxury clifftop villa with panoramic sunset rooftop, Melasti',
    price: 'USD $580,000',
    beds: '3 Beds',
    baths: '3 Bathrooms',
    area: '340 m²',
    image: '/images/home/villa-rooftop.webp',
  },
  {
    slug: 'large-3-bedroom-private-pool-villa-for-sale',
    title: 'Large 3-Bedroom Private Pool Villa',
    tagline: 'Expansive private estate with 14m pool & tropical garden, Padang Padang',
    price: 'USD $695,000',
    beds: '3 Beds',
    baths: '4 Bathrooms',
    area: '420 m²',
    image: '/images/home/villa-palazzo.webp',
  },
  {
    slug: '2-bed-villa-rooftop-ocean-view-for-sale',
    title: '2-Bed Villa Rooftop Ocean View',
    tagline: 'Contemporary ocean-facing turnkey villa with high yield, Melasti',
    price: 'USD $420,000',
    beds: '2 Beds',
    baths: '2 Bathrooms',
    area: '210 m²',
    image: '/images/home/villa-1br.webp',
  },
];

export default function HomeSalesShowcase() {
  return (
    <section className="home-section-white">
      <div className="home-wrap">
        <div className="home-sales-showcase-header" data-reveal>
          <div className="home-sales-showcase-copy">
            <div className="home-sales-subtitle">PROPERTIES FOR SALE · FIND YOUR DREAM HOME IN BALI</div>
            <h2 className="home-sales-title">REAL ESTATE SALES</h2>
            <p className="home-sales-p" style={{ marginBottom: '10px' }}>
              Explore a carefully curated collection of villas, residences, and investment opportunities across Bali&apos;s most sought-after locations — guided with transparent advice and end-to-end support.
            </p>
            <div className="home-sales-categories" style={{ marginBottom: 0 }}>
              Villas · Commercial Spaces · Land · Resale Properties
            </div>
          </div>

          <div className="home-sales-showcase-cta">
            <Link href="/villas-for-sale" className="home-pillar-cta-btn">
              <span>EXPLORE PROPERTIES</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        <div className="home-sales-cards-grid" data-reveal>
          {FEATURED_SALES.map((property) => (
            <div key={property.slug} className="home-ref-card">
              <Link
                href={`/villas-for-sale/${property.slug}`}
                className="home-ref-card-img-link"
                aria-label={`View ${property.title}`}
              >
                <OptimizedImage
                  src={getListingHeroSrc(property, '/images/home/villa-rooftop.webp')}
                  alt={property.title}
                  width={560}
                  height={380}
                  sizes="(max-width: 640px) 90vw, 33vw"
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
                    <LikeButton slug={property.slug} compact={true} />
                  </div>
                </div>
              </Link>

              <div className="home-ref-card-body">
                <div className="ref-card-header-row">
                  <h3 className="home-ref-card-title">
                    <Link href={`/villas-for-sale/${property.slug}`}>
                      {property.title.toUpperCase()}
                    </Link>
                  </h3>

                  <div className="ref-card-price-block">
                    <strong className="home-ref-price-amount">{property.price}</strong>
                  </div>
                </div>

                <p className="home-ref-card-subtitle">{property.tagline}</p>

                <div className="home-ref-card-specs-row">
                  <div className="home-ref-specs-left">
                    <span className="home-ref-spec-item">
                      <Bed size={15} className="home-ref-spec-icon" />
                      <span>{property.beds}</span>
                    </span>
                    <span className="home-ref-spec-item">
                      <Bath size={15} className="home-ref-spec-icon" />
                      <span>{property.baths}</span>
                    </span>
                    <span className="home-ref-spec-item">
                      <Maximize2 size={14} className="home-ref-spec-icon" />
                      <span>{property.area}</span>
                    </span>
                  </div>

                  <Link
                    href={`/villas-for-sale/${property.slug}`}
                    className="ref-card-arrow-btn"
                    aria-label={`View dossier for ${property.title}`}
                  >
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
