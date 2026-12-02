'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Eye, Bed, Bath, Maximize2, Compass, ShieldCheck, ArrowUpRight } from 'lucide-react';
import ListingImage from './ListingImage';
import LikeButton from './LikeButton';


export default function CatalogueCard({ listing, onQuickView, folioNumber, viewMode = 'grid-3' }) {
  const [photoIndex, setPhotoIndex] = useState(0);

  if (!listing) return null;

  const {
    slug,
    title,
    status,
    price,
    beds,
    baths,
    area,
    tagline,
    cloudinaryHero,
    cloudinaryPhotos = [],
    hero,
    photos = [],
  } = listing;

  // Aggregate all valid photos
  const allPhotos = [];
  if (cloudinaryHero?.publicId) allPhotos.push(cloudinaryHero.publicId);
  else if (hero) allPhotos.push(hero);

  if (cloudinaryPhotos.length > 0) {
    cloudinaryPhotos.forEach((p) => {
      if (p.publicId && !allPhotos.includes(p.publicId)) {
        allPhotos.push(p.publicId);
      }
    });
  } else if (photos.length > 0) {
    photos.forEach((p) => {
      if (p && !allPhotos.includes(p)) {
        allPhotos.push(p);
      }
    });
  }

  if (allPhotos.length === 0) allPhotos.push('cld-sample-5');

  const currentPhoto = allPhotos[photoIndex] || allPhotos[0];
  const detailUrl = status === 'for-sale' ? `/villas-for-sale/${slug}` : `/our-villas/${slug}`;

  // Parse price into amount & period safely
  let rawPrice = '';
  if (typeof price === 'string') {
    rawPrice = price;
  } else if (price && typeof price === 'object') {
    if (price.value !== undefined) {
      if (price.unit && price.unit.includes('million IDR')) {
        rawPrice = `IDR ${price.value}M /month`;
      } else if (price.unit && price.unit.includes('USD')) {
        rawPrice = `USD $${price.value.toLocaleString()}`;
      } else {
        rawPrice = `${price.value} ${price.unit || ''}`.trim();
      }
    }
  }

  let priceAmount = rawPrice || 'Inquire';
  let pricePeriod = '';

  if (rawPrice && rawPrice.includes('/')) {
    const parts = rawPrice.split('/');
    priceAmount = parts[0].trim();
    pricePeriod = `/${parts[1].trim()}`;
  } else if (status === 'for-sale') {
    pricePeriod = 'Freehold';
  }

  const addressLine = tagline || 'Jl. Melasti No. 8, Uluwatu, Bali 80364';

  const handlePrev = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setPhotoIndex((prev) => (prev === 0 ? allPhotos.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setPhotoIndex((prev) => (prev === allPhotos.length - 1 ? 0 : prev + 1));
  };

  const handleDotClick = (e, idx) => {
    e.preventDefault();
    e.stopPropagation();
    setPhotoIndex(idx);
  };

  const handleQuickViewClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onQuickView) onQuickView(listing);
  };

  return (
    <div className="ref-listing-card-tilt-wrap">
      <article className="ref-listing-card">
      {/* Top Image Slider */}
      <div className="ref-card-im-wrap">
        <Link href={detailUrl} style={{ display: 'block', width: '100%', height: '100%' }}>
          <ListingImage
            src={currentPhoto}
            alt={title}
            width={720}
            height={480}
            crop={{ type: 'auto', source: true }}
            className="ref-card-img"
          />
        </Link>

        {/* In-Card Chevrons & Dots */}
        {allPhotos.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="slider-nav-arrow prev"
              aria-label="Previous photo"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={handleNext}
              className="slider-nav-arrow next"
              aria-label="Next photo"
            >
              <ChevronRight size={16} />
            </button>

            <div className="slider-dot-rail">
              {allPhotos.slice(0, 5).map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => handleDotClick(e, i)}
                  className={`slider-dot ${i === photoIndex ? 'active' : ''}`}
                  aria-label={`View photo ${i + 1}`}
                />
              ))}
              {allPhotos.length > 5 && (
                <span style={{ fontSize: '9px', color: '#fff', marginLeft: '2px', fontWeight: 600 }}>
                  +{allPhotos.length - 5}
                </span>
              )}
            </div>
          </>
        )}

        {/* Floating Quick View & Like Actions on Image */}
        <div className="ref-card-floating-actions">
          <button
            onClick={handleQuickViewClick}
            className="ref-card-action-circle"
            title="Quick Inspect Dossier"
            aria-label="Quick Inspect Dossier"
          >
            <Eye size={14} />
          </button>
          <div className="ref-card-action-circle">
            <LikeButton slug={slug} compact={true} />
          </div>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="ref-card-body">
        {/* Row 1: Title on Left + Price on Right */}
        <div className="ref-card-header-row">
          <h3 className="ref-card-title">
            <Link href={detailUrl} style={{ textDecoration: 'none' }}>
              {title.toUpperCase()}
            </Link>
          </h3>

          <div className="ref-card-price-block">
            <span className="ref-price-amount">{priceAmount}</span>
            {pricePeriod && <span className="ref-price-period">{pricePeriod}</span>}
          </div>
        </div>

        {/* Row 2: Address / Location */}
        <p className="ref-card-address">{addressLine}</p>

        {/* Row 3: Specs on Left + Circular Arrow Button on Right */}
        <div className="ref-card-specs-row">
          <div className="ref-card-specs-left">
            {beds ? (
              <span className="ref-spec-item">
                <Bed size={15} className="ref-spec-icon" />
                <span>{beds} {Number(beds) === 1 ? 'Bed' : 'Beds'}</span>
              </span>
            ) : (
              <span className="ref-spec-item">
                <Compass size={15} className="ref-spec-icon" />
                <span>Prime Lot</span>
              </span>
            )}

            {baths ? (
              <span className="ref-spec-item">
                <Bath size={15} className="ref-spec-icon" />
                <span>{baths} {Number(baths) === 1 ? 'Bathroom' : 'Bathrooms'}</span>
              </span>
            ) : (
              <span className="ref-spec-item">
                <ShieldCheck size={15} className="ref-spec-icon" />
                <span>Hak Milik</span>
              </span>
            )}

            <span className="ref-spec-item">
              <Maximize2 size={14} className="ref-spec-icon" />
              <span>{area || '200 m²'}</span>
            </span>
          </div>

          {/* Signature Circular Black Arrow Button (↗) */}
          <Link
            href={detailUrl}
            className="ref-card-arrow-btn"
            aria-label={`View dossier for ${title}`}
          >
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  </div>
  );
}
