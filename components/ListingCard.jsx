'use client';

import Link from 'next/link';
import { Bed, Bath, Maximize2, Compass, ShieldCheck, ArrowUpRight } from 'lucide-react';
import ListingImage from './ListingImage';
import LikeButton from './LikeButton';
import { getListingHeroSrc } from '@/lib/media';

export default function ListingCard({ listing }) {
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
    hero,
  } = listing;

  const imageSrc = getListingHeroSrc(listing, 'cld-sample-5');
  const detailUrl = status === 'for-sale' ? `/villas-for-sale/${slug}` : `/our-villas/${slug}`;

  // Parse price into amount & period/type to match "$3,095 /month" or "IDR 25M/month"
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
  } else if (rawPrice && !rawPrice.includes('/')) {
    pricePeriod = '/month';
  }

  // Address line matching reference
  const addressLine = tagline || 'Private pool villa with ocean views, Uluwatu';

  return (
    <div className="ref-listing-card-wrap">
      <div className="ref-listing-card">
        {/* Top Image */}
        <Link href={detailUrl} className="ref-card-im-wrap" aria-label={`View ${title}`}>
          <ListingImage
            src={imageSrc}
            alt={title}
            width={720}
            height={480}
            crop={{ type: 'auto', source: true }}
            className="ref-card-img"
          />

          {/* Capsule Carousel Dots Indicator (Reference Matched) */}
          <div className="home-ref-dots-capsule" aria-hidden="true">
            <span className="ref-dot-pill" />
            <span className="ref-dot-circle" />
            <span className="ref-dot-circle" />
          </div>

          {/* Floating Like Button on Image Top-Right */}
          <div className="ref-card-floating-like" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
            <LikeButton slug={slug} compact={true} />
          </div>
        </Link>

        {/* Card Content Body */}
        <div className="ref-card-body">
          {/* Row 1: Title on Left + Price on Right (Exact Match to Reference Card) */}
          <div className="ref-card-header-row">
            <h3 className="ref-card-title">
              <Link href={detailUrl}>
                {title.toUpperCase()}
              </Link>
            </h3>

            <div className="ref-card-price-block">
              <span className="ref-price-amount">{priceAmount}</span>
              {pricePeriod && <span className="ref-price-period">{pricePeriod}</span>}
            </div>
          </div>

          {/* Row 2: Subtitle / Location */}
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
      </div>
    </div>
  );
}
