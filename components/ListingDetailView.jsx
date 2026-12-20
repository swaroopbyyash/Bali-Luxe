'use client';
import { useState, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import {
  Bed,
  Bath,
  Maximize2,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  Mail,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Coffee,
  Waves,
  Wifi,
  Car,
  UserCheck,
  Share2,
  Download,
  Images,
  X,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileText,
  Home,
  LayoutGrid,
  Calendar,
  Users,
  Tv,
  Zap,
  Sparkles,
  Wind,
  Dumbbell,
} from 'lucide-react';
import OptimizedImage from '@/components/OptimizedImage';
import ListingImage from './ListingImage';
import { getListingGallerySrcs, getListingHeroSrc } from '@/lib/media';
import LikeButton from './LikeButton';
import WhatsAppIcon from '@/components/icons/WhatsAppIcon';
import PropertyWhatsAppNotification from '@/components/villas/PropertyWhatsAppNotification';
import BookingCalendar, { rangeHasBlockedDate } from '@/components/BookingCalendar';

export default function ListingDetailView({ listing, relatedListings = [], breadcrumbs = [] }) {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guestCount, setGuestCount] = useState(2);
  const [maxGuestsCap, setMaxGuestsCap] = useState(null);
  const [inquiryType, setInquiryType] = useState('Private Viewing');
  const [blockedDates, setBlockedDates] = useState([]);
  const [openCalendar, setOpenCalendar] = useState(null); // null | 'checkin' | 'checkout'
  const [dateError, setDateError] = useState('');
  const recTrackRef = useRef(null);

  useEffect(() => {
    if (!listing?.slug) return;
    let active = true;
    fetch(`/api/availability?slug=${encodeURIComponent(listing.slug)}`, { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        if (Array.isArray(data.blockedDates)) {
          setBlockedDates(data.blockedDates);
        }
        if (Number.isFinite(Number(data.maxGuests)) && Number(data.maxGuests) >= 1) {
          const cap = Number(data.maxGuests);
          setMaxGuestsCap(cap);
          setGuestCount((prev) => Math.min(prev, cap));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [listing?.slug]);

  const blockedSet = useMemo(() => new Set(blockedDates), [blockedDates]);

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

  const formattedPrice = useMemo(() => {
    if (!price) return 'Price on request';
    if (typeof price === 'string') return price;
    if (typeof price === 'object') {
      if (price.value !== undefined) {
        if (price.unit && price.unit.includes('million IDR')) {
          return `IDR ${price.value}M / month`;
        }
        if (price.unit && price.unit.includes('USD')) {
          return `USD $${price.value.toLocaleString()}`;
        }
        return `${price.value} ${price.unit || ''}`.trim();
      }
    }
    return 'Price on request';
  }, [price]);

  // Aggregate all valid photos (prioritize Cloudinary photos; exclude unservable assets/ paths)
  const allPhotos = getListingGallerySrcs(listing, '/images/home/villa-1br.webp');

  const totalPhotos = allPhotos.length;
  const prevPhotoIdx = (activePhotoIdx - 1 + totalPhotos) % totalPhotos;
  const nextPhotoIdx = (activePhotoIdx + 1) % totalPhotos;

  const isSale = status === 'for-sale';
  const parentUrl = isSale ? '/villas-for-sale' : '/our-villas';
  const parentLabel = isSale ? 'Villas for Sale' : 'Rental Sanctuaries';
  const valLabel = isSale ? 'Acquisition Price' : 'Monthly Lease';

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') setActivePhotoIdx((p) => (p + 1) % totalPhotos);
      if (e.key === 'ArrowLeft') setActivePhotoIdx((p) => (p - 1 + totalPhotos) % totalPhotos);
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxOpen, totalPhotos]);

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleDownloadPDF = () => {
    if (typeof window !== 'undefined') {
      // Set document title temporarily for suggested PDF file name
      const originalTitle = document.title;
      document.title = `Bali-Luxe-${slug}-Dossier`;
      window.print();
      document.title = originalTitle;
    }
  };

  const effectiveMaxGuests = maxGuestsCap || Math.max(2, (Number(beds) || 1) * 2);
  const clampedGuestCount = Math.min(Math.max(1, guestCount), effectiveMaxGuests);
  const guestsLabel = `${clampedGuestCount} ${clampedGuestCount === 1 ? 'Guest' : 'Guests'}`;

  const whatsappMessage = encodeURIComponent(
    isSale
      ? `Hello Bali Luxe, I am inquiring about "${title}" (${formattedPrice}) — ${inquiryType}${checkIn ? ` on ${checkIn}` : ''}. Could you share the private dossier?`
      : `Hello Bali Luxe, I am inquiring about "${title}" (${formattedPrice}) for ${guestsLabel}${checkIn ? ` from ${checkIn}` : ''}${checkOut ? ` to ${checkOut}` : ''}. Could you confirm availability?`
  );

  const secondPhoto = allPhotos.length > 1 ? allPhotos[1] : allPhotos[0];
  const locationLabel = listing.location || 'Uluwatu, Bali';
  const isLandListing = Boolean(listing.isLand || listing.category === 'land' || listing.kind === 'land');
  const typeLabel = listing.classification || (isLandListing ? 'Freehold Land' : isSale ? 'Freehold Villa' : 'Private Villa');
  const tenureLabel = listing.tenure || (isSale ? 'Freehold / Clean Deed' : 'Verified Sanctuary');

  const formatAreaValue = (val) => {
    if (val === null || val === undefined || val === '') return '';
    const str = String(val).trim();
    return /(?:m²|m2|sqm|sqft|are|ha|lot)/i.test(str) ? str : `${str} m²`;
  };

  const renderAmenityIcon = (label) => {
    const q = String(label || '').toLowerCase();
    if (q.includes('bed')) return <Bed size={16} />;
    if (q.includes('bath') || q.includes('shower') || q.includes('tub')) return <Bath size={16} />;
    if (q.includes('wifi') || q.includes('wi-fi') || q.includes('internet')) return <Wifi size={16} />;
    if (q.includes('power') || q.includes('generator') || q.includes('solar') || q.includes('electric')) return <Zap size={16} />;
    if (q.includes('security') || q.includes('guard') || q.includes('cctv') || q.includes('safe')) return <ShieldCheck size={16} />;
    if (q.includes('tv') || q.includes('cinema') || q.includes('sound') || q.includes('audio')) return <Tv size={16} />;
    if (q.includes('pool') || q.includes('ocean') || q.includes('sea') || q.includes('beach') || q.includes('plunge')) return <Waves size={16} />;
    if (q.includes('housekeeping') || q.includes('clean') || q.includes('concierge') || q.includes('staff') || q.includes('chef')) return <Sparkles size={16} />;
    if (q.includes('park') || q.includes('car') || q.includes('garage') || q.includes('airport') || q.includes('transfer')) return <Car size={16} />;
    if (q.includes('kitchen') || q.includes('coffee') || q.includes('dining') || q.includes('bar')) return <Coffee size={16} />;
    if (q.includes('ac') || q.includes('air cond') || q.includes('cooling') || q.includes('breeze')) return <Wind size={16} />;
    if (q.includes('gym') || q.includes('fitness') || q.includes('yoga') || q.includes('wellness')) return <Dumbbell size={16} />;
    if (q.includes('view') || q.includes('rooftop') || q.includes('terrace') || q.includes('garden') || q.includes('sunset')) return <Compass size={16} />;
    return <CheckCircle2 size={16} />;
  };

  const configuredAmenities = Array.isArray(listing.amenities)
    ? listing.amenities.map((a) => String(a || '').trim()).filter(Boolean)
    : [];

  const displayAmenities = configuredAmenities.length > 0
    ? configuredAmenities
    : [
        beds ? `${beds} Bedroom` : '1 Bedroom',
        baths ? `${baths} Bathroom` : '1 Bathroom',
        'Free WiFi',
        'Power Backup',
        '24/7 Security',
        'Smart TV',
        'Private Pool',
        'Daily Housekeeping',
      ];

  const configuredMeasurements = Array.isArray(listing.measurements)
    ? listing.measurements.filter((row) => row && row.label?.trim() && row.value?.trim())
    : [];

  const measurementRows = [
    { l: 'Property Reference', v: listing.propertyRef?.trim() || `BL-${slug.toUpperCase()}` },
    { l: 'Classification', v: typeLabel },
    ...(!isLandListing || beds || baths
      ? [{ l: 'Bedrooms & Baths', v: `${beds || 1} Beds · ${baths || 1} Baths` }]
      : []),
    { l: isLandListing ? 'Plot Area' : 'Living Space Area', v: formatAreaValue(area) || '200 m²' },
    ...(listing.landArea?.trim() ? [{ l: 'Land Size', v: formatAreaValue(listing.landArea) }] : []),
    ...(listing.buildArea?.trim() ? [{ l: 'Building Size', v: formatAreaValue(listing.buildArea) }] : []),
    ...(listing.tenure?.trim() ? [{ l: 'Title / Ownership', v: listing.tenure.trim() }] : []),
    ...configuredMeasurements.map((row) => ({ l: row.label.trim(), v: row.value.trim() })),
    { l: 'Location', v: locationLabel },
    { l: 'Management Standard', v: listing.managementStandard?.trim() || 'Managed by Bali Luxe Management HQ' },
  ];

  const configuredLocationCards = Array.isArray(listing.locationHighlights)
    ? listing.locationHighlights.filter((c) => c && (c.title?.trim() || c.subtitle?.trim()))
    : [];

  const locationCards = configuredLocationCards.length > 0
    ? configuredLocationCards
    : [
        { title: 'Prime Coastal Access', subtitle: '5–10 minutes to beach clubs & surf breaks' },
        { title: 'Ngurah Rai Airport (DPS)', subtitle: '35–40 minutes via private chauffeur transfer' },
      ];

  return (
    <div className="listing-ref-page">
      {/* Hidden print header for PDF download */}
      <div className="print-header-brand" style={{ display: 'none' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div style={{ fontSize: '18pt', fontWeight: 'bold', letterSpacing: '2px' }}>BALI LUXE MANAGEMENT</div>
            <div style={{ fontSize: '10pt', color: '#666' }}>Uluwatu Clifftop Sanctuaries • Bali, Indonesia</div>
          </div>
          <div style={{ textAlign: 'right', fontSize: '9pt', color: '#555' }}>
            <div>WhatsApp: +62 822 3088 7516</div>
            <div>info@baliluxemanagement.com</div>
          </div>
        </div>

      </div>

      <div className="listing-ref-wrap">
        {breadcrumbs?.length > 0 && (
          <Breadcrumbs items={breadcrumbs} className="listing-ref-breadcrumbs" />
        )}
        {/* Top Row: Property Title on Left | Circular Actions on Right */}
        <div className="listing-ref-topbar">
          <h1 className="listing-v2-title" style={{ margin: 0 }}>{title}</h1>

          <div className="listing-ref-actions">
            <div className="listing-ref-icon-btn-wrap" title="Save to Favorites">
              <LikeButton slug={slug} compact={true} />
            </div>
            <button
              type="button"
              onClick={handleCopyLink}
              className="listing-ref-icon-btn"
              title="Share Property Link"
              aria-label="Share Property Link"
            >
              <Share2 size={16} />
            </button>
            <button
              type="button"
              onClick={handleDownloadPDF}
              className="listing-ref-icon-btn"
              title="Download PDF Dossier"
              aria-label="Download PDF Dossier"
            >
              <Download size={16} />
            </button>
          </div>
        </div>

        {/* ============================================================
            1. 2-PANEL SIDE-BY-SIDE PHOTO GALLERY (Reference Matched)
            ============================================================ */}
        <div className="listing-v2-gallery">
          <div
            className="listing-v2-main-photo"
            onClick={() => {
              setActivePhotoIdx(0);
              setLightboxOpen(true);
            }}
          >
            <ListingImage
              src={allPhotos[0]}
              alt={title}
              width={1200}
              height={800}
              priority
              crop={{ type: 'auto', source: true }}
              className="listing-ref-photo-img"
            />
            <div className="listing-v2-photo-pills">
              <button
                type="button"
                className="listing-v2-overlay-pill"
                onClick={(e) => {
                  e.stopPropagation();
                  setActivePhotoIdx(0);
                  setLightboxOpen(true);
                }}
              >
                <LayoutGrid size={14} />
                <span>Show all photos</span>
              </button>
            </div>
          </div>

          <div
            className="listing-v2-side-photo"
            onClick={() => {
              setActivePhotoIdx(allPhotos.length > 1 ? 1 : 0);
              setLightboxOpen(true);
            }}
          >
            <ListingImage
              src={secondPhoto}
              alt={`${title} interior view`}
              width={800}
              height={800}
              crop={{ type: 'auto', source: true }}
              className="listing-ref-photo-img"
            />
          </div>
        </div>

        {/* ============================================================
            2. TWO-COLUMN SPLIT: DETAILS (LEFT) + BOOKING & HOST CARDS (RIGHT)
            ============================================================ */}
        <div className="listing-ref-split">
          {/* Left Column */}
          <div>
            {/* Managed By Row */}
            <div className="listing-v2-host-inline" style={{ marginTop: 0 }}>
              <OptimizedImage
                src="/images/home/avatars/avatar-1.webp"
                alt="Bali Luxe Management"
                width={26}
                height={26}
                className="listing-v2-host-avatar-sm"
              />
              <span>Managed by</span>
              <strong>Bali Luxe Management</strong>
              {copied && (
                <span style={{ marginLeft: '10px', color: '#17484a', fontWeight: 600 }}>
                  • Link Copied!
                </span>
              )}
            </div>

            {/* Guest Favourite / Review Tag (Managed in Dashboard) */}
            {listing.isGuestFavorite !== false && (
              <div className="listing-review-tag-card">
                <div className="listing-review-laurel-group">
                  <svg viewBox="0 0 24 44" width="22" height="38" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                    <path d="M16 40C9 35 6 28 6 20c0-7 3-13 9-16" strokeLinecap="round" />
                    <path d="M10 12c-2 0-4-1-5-3M8 19c-2 0-4-1-5-3M9 26c-2 0-4-1-5-3M12 33c-2 0-4-1-5-3" strokeLinecap="round" />
                  </svg>
                  <span className="listing-review-fav-label">
                    Guest<br />favourite
                  </span>
                  <svg viewBox="0 0 24 44" width="22" height="38" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" style={{ transform: 'scaleX(-1)' }}>
                    <path d="M16 40C9 35 6 28 6 20c0-7 3-13 9-16" strokeLinecap="round" />
                    <path d="M10 12c-2 0-4-1-5-3M8 19c-2 0-4-1-5-3M9 26c-2 0-4-1-5-3M12 33c-2 0-4-1-5-3" strokeLinecap="round" />
                  </svg>
                </div>
                <p className="listing-review-fav-note">
                  {listing.reviewNote || (isSale
                    ? 'One of our most sought-after investment estates in Bali.'
                    : 'One of our most loved villas in Bali, according to guests.')}
                </p>
                <div className="listing-review-metrics">
                  <div className="listing-review-score-col">
                    <span className="listing-review-score">{listing.rating || '4.92'}</span>
                    <span className="listing-review-stars" aria-label="5 out of 5 stars">★★★★★</span>
                  </div>
                  <div className="listing-review-divider" aria-hidden="true" />
                  <div className="listing-review-count-col">
                    <span className="listing-review-count">{listing.reviewCount || '131'}</span>
                    <span className="listing-review-count-lbl">Reviews</span>
                  </div>
                </div>
              </div>
            )}

            {/* Inline Spec Badges */}
            <div className="listing-v2-inline-specs">
              <span className="listing-v2-inline-spec">
                <Bed size={15} />
                <span>{beds ? `${beds} Bedroom` : isLandListing ? 'Land Plot' : 'Private Suite'}</span>
              </span>
              <span className="listing-v2-inline-spec">
                <MapPin size={15} />
                <span>{locationLabel}</span>
              </span>
              <span className="listing-v2-inline-spec">
                <ShieldCheck size={15} />
                <span>{tenureLabel}</span>
              </span>
            </div>

            {/* Description */}
            <div className="listing-v2-desc-block">
              <p className="listing-ref-desc-lead">
                {tagline ||
                  listing.description ||
                  'Experience unmatched tropical luxury on the oceanfront cliffs of Uluwatu. Thoughtfully curated to provide an extraordinary sanctuary with panoramic ocean vistas, private infinity pool, and tailored management services.'}
              </p>
              <p className="listing-ref-desc-body">
                {(tagline && listing.description)
                  ? listing.description
                  : "Designed to harmonize indoor refinement with the raw natural beauty of Bali's southern coastline. High-ceilinged pavilions, hand-cut stone masonry, and unobstructed views establish this estate as one of the island's most distinguished addresses."}
              </p>
            </div>

            {/* Quick Section Jump Links (All sections visible one below another) */}
            <div className="listing-v2-tabs" aria-label="Property sections">
              <a href="#section-amenities" className="listing-v2-tab-btn active">
                Amenities
              </a>
              <a href="#section-measurement" className="listing-v2-tab-btn">
                Measurement
              </a>
              <a href="#section-location" className="listing-v2-tab-btn">
                Location
              </a>
            </div>

            {/* Stacked Sections One Below Another */}
            <div className="listing-v2-stacked-sections">
              {/* Section 1: Amenities */}
              <section id="section-amenities" className="listing-v2-section-block">
                <h2 className="listing-v2-section-heading">Amenities</h2>
                <div className="listing-v2-amenities-grid">
                  {displayAmenities.map((amenity, idx) => (
                    <div key={`${amenity}-${idx}`} className="listing-v2-amenity-item">
                      {renderAmenityIcon(amenity)}
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 2: Measurement */}
              <section id="section-measurement" className="listing-v2-section-block">
                <h2 className="listing-v2-section-heading">Measurement</h2>
                <div className="listing-v2-specs-table">
                  {measurementRows.map((row, i) => (
                    <div
                      key={`${row.l}-${i}`}
                      className={`listing-v2-spec-row ${i % 2 === 1 ? 'alt' : ''}`}
                    >
                      <span className="listing-v2-spec-lbl">{row.l}</span>
                      <strong className="listing-v2-spec-val">{row.v}</strong>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 3: Location */}
              <section id="section-location" className="listing-v2-section-block">
                <h2 className="listing-v2-section-heading">Location</h2>
                <p style={{ fontSize: '14.5px', color: 'var(--muted)', lineHeight: 1.7, marginBottom: '16px' }}>
                  {listing.locationDescription?.trim() ||
                    `Situated in ${locationLabel} — close to beaches, dining, and private beach clubs with direct Bali Luxe on-island concierge support.`}
                </p>
                <div className="listing-v2-location-cards">
                  {locationCards.map((card, idx) => (
                    <div key={`${card.title || 'loc'}-${idx}`} className="listing-v2-loc-card">
                      <div className="listing-v2-loc-title">{card.title}</div>
                      <div className="listing-v2-loc-sub">{card.subtitle}</div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 4: Synced Availability Calendar */}
              <section id="section-calendar" className="listing-v2-section-block">
                <h2 className="listing-v2-section-heading">
                  {isSale ? 'Schedule a Private Viewing' : `Availability in ${locationLabel}`}
                </h2>
                <p style={{ fontSize: '14.5px', color: 'var(--muted)', lineHeight: 1.6, marginBottom: '16px' }}>
                  {checkIn && checkOut
                    ? `${checkIn} — ${checkOut}`
                    : checkIn
                    ? `Selected: ${checkIn}`
                    : 'Live synced availability — select your preferred dates.'}
                </p>
                <div className="listing-inline-calendar-wrap">
                  <BookingCalendar
                    mode="select"
                    months={2}
                    blockedDates={blockedDates}
                    rangeStart={checkIn}
                    rangeEnd={checkOut}
                    onSelectDate={(iso) => {
                      setDateError('');
                      if (isSale || !checkIn || (checkIn && checkOut)) {
                        setCheckIn(iso);
                        setCheckOut('');
                        return;
                      }
                      if (iso <= checkIn) {
                        setCheckIn(iso);
                        setCheckOut('');
                        return;
                      }
                      if (rangeHasBlockedDate(checkIn, iso, blockedSet)) {
                        setDateError('Selected range includes unavailable dates.');
                        return;
                      }
                      setCheckOut(iso);
                    }}
                    onClearDates={() => {
                      setCheckIn('');
                      setCheckOut('');
                      setDateError('');
                    }}
                  />
                </div>
              </section>
            </div>
          </div>

          {/* Right Column: Clean White Booking Card + Separate Manager Card */}
          <div className="listing-v2-right-col">
            <div className="listing-v2-card">
              {/* Price Header */}
              <div className="listing-ref-price-row">
                <span className="listing-ref-price-main">{formattedPrice}</span>
                <span className="listing-ref-price-sub">
                  {isSale ? 'Freehold Asset' : '/ month'}
                </span>
              </div>

              {/* Interactive Dates / Viewing & Guests Box */}
              <div style={{ position: 'relative' }}>
                <div className="listing-ref-inputs-box">
                  <div className="listing-ref-inputs-top">
                    <button
                      type="button"
                      className="listing-ref-input-cell listing-ref-date-trigger"
                      onClick={() => {
                        setDateError('');
                        setOpenCalendar((prev) => (prev === 'checkin' ? null : 'checkin'));
                      }}
                    >
                      <span className="listing-ref-input-lbl">
                        <Calendar size={12} />
                        <span>{isSale ? 'Viewing Date' : 'Check In'}</span>
                      </span>
                      <span className="listing-ref-date-val">
                        {checkIn || 'Select date'}
                      </span>
                    </button>

                    {isSale ? (
                      <div className="listing-ref-input-cell">
                        <span className="listing-ref-input-lbl">
                          <ShieldCheck size={12} />
                          <span>Title</span>
                        </span>
                        <div className="listing-ref-static-val">{listing.tenure?.trim() || 'Freehold'}</div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="listing-ref-input-cell listing-ref-date-trigger"
                        onClick={() => {
                          setDateError('');
                          setOpenCalendar((prev) => (prev === 'checkout' ? null : 'checkout'));
                        }}
                      >
                        <span className="listing-ref-input-lbl">
                          <Calendar size={12} />
                          <span>Check Out</span>
                        </span>
                        <span className="listing-ref-date-val">
                          {checkOut || 'Select date'}
                        </span>
                      </button>
                    )}
                  </div>

                  {dateError && (
                    <div className="listing-v2-date-error">{dateError}</div>
                  )}

                  <div className="listing-ref-input-bottom">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                      <span className="listing-ref-input-lbl">
                        <Users size={12} />
                        <span>{isSale ? 'Inquiry Type' : 'Guests'}</span>
                      </span>
                      {!isSale && (
                        <span className="listing-v2-max-cap-badge">
                          Max {effectiveMaxGuests} {effectiveMaxGuests === 1 ? 'guest' : 'guests'}
                        </span>
                      )}
                    </div>
                    {isSale ? (
                      <select
                        value={inquiryType}
                        onChange={(e) => setInquiryType(e.target.value)}
                        className="listing-ref-select-input"
                      >
                        <option value="Private Viewing">Private Viewing</option>
                        <option value="Request Floorplans & ROI">Request Floorplans &amp; ROI</option>
                        <option value="Make an Offer">Make an Offer</option>
                      </select>
                    ) : (
                      <div className="listing-v2-guest-stepper">
                        <span className="listing-v2-guest-count-text">{guestsLabel}</span>
                        <div className="listing-v2-stepper-btns">
                          <button
                            type="button"
                            className="listing-v2-step-btn"
                            disabled={clampedGuestCount <= 1}
                            onClick={() => setGuestCount((c) => Math.max(1, c - 1))}
                            aria-label="Decrease guests"
                          >
                            −
                          </button>
                          <button
                            type="button"
                            className="listing-v2-step-btn"
                            disabled={clampedGuestCount >= effectiveMaxGuests}
                            onClick={() => setGuestCount((c) => Math.min(effectiveMaxGuests, c + 1))}
                            aria-label="Increase guests"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {openCalendar && (
                  <div className="listing-v2-cal-popover">
                    <BookingCalendar
                      mode="select"
                      blockedDates={blockedDates}
                      selectedDate={openCalendar === 'checkin' ? checkIn : checkOut}
                      rangeStart={checkIn}
                      rangeEnd={checkOut}
                      minDate={openCalendar === 'checkout' && checkIn ? checkIn : ''}
                      onSelectDate={(iso) => {
                        setDateError('');
                        if (openCalendar === 'checkin') {
                          setCheckIn(iso);
                          if (checkOut && (checkOut <= iso || rangeHasBlockedDate(iso, checkOut, blockedSet))) {
                            setCheckOut('');
                          }
                          setOpenCalendar(isSale ? null : 'checkout');
                        } else {
                          if (checkIn && rangeHasBlockedDate(checkIn, iso, blockedSet)) {
                            setDateError('Selected range includes booked dates.');
                            return;
                          }
                          setCheckOut(iso);
                          setOpenCalendar(null);
                        }
                      }}
                    />
                  </div>
                )}
              </div>

              {/* 2-Button Action Row (Save + Primary CTA) */}
              <div className="listing-v2-cta-row">
                <button
                  type="button"
                  onClick={handleDownloadPDF}
                  className="listing-v2-btn-outline"
                  title="Download PDF Dossier"
                >
                  <Download size={14} />
                  <span>PDF Dossier</span>
                </button>
                <a
                  href={`https://wa.me/6282230887516?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="listing-v2-btn-primary"
                >
                  <span>{isSale ? 'Inquire Villa' : 'Book Villa'}</span>
                </a>
              </div>

              {/* Inner Inclusions / Summary Box */}
              <div className="listing-v2-summary-box">
                <div className="listing-v2-summary-title">Inclusions</div>
                <div className="listing-v2-summary-row">
                  <span>Villa Stewardship</span>
                  <strong>Included</strong>
                </div>
                <div className="listing-v2-summary-row">
                  <span>Housekeeping &amp; Butler</span>
                  <strong>Daily Service</strong>
                </div>
                <div className="listing-v2-summary-row">
                  <span>High-Speed Starlink</span>
                  <strong>Included</strong>
                </div>
                <div className="listing-v2-summary-total">
                  <span>Direct Management</span>
                  <strong>Zero Platform Fees</strong>
                </div>
              </div>
            </div>

            {/* Separate Concierge / Manager Card Below */}
            <div className="listing-v2-manager-card">
              <div className="listing-v2-manager-left">
                <OptimizedImage
                  src="/images/home/avatars/avatar-1.webp"
                  alt="Bali Luxe Concierge"
                  width={42}
                  height={42}
                  className="listing-v2-manager-avatar"
                />
                <div>
                  <div className="listing-v2-manager-name">Bali Luxe Concierge</div>
                  <div className="listing-v2-manager-role">Private Villa Manager</div>
                </div>
              </div>

              <div className="listing-v2-manager-actions">
                <a
                  href={`mailto:info@baliluxemanagement.com?subject=${encodeURIComponent(`Inquiry regarding ${title}`)}`}
                  className="listing-v2-circle-icon"
                  aria-label="Email Concierge"
                  title="Email Concierge"
                >
                  <Mail size={16} />
                </a>
                <a
                  href={`https://wa.me/6282230887516?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="listing-v2-circle-wa"
                  aria-label="WhatsApp Concierge"
                  title="WhatsApp Concierge"
                >
                  <WhatsAppIcon size={16} color="#16a34a" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================
            3. OTHER RECOMMENDED VILLAS / ESTATES HORIZONTAL CAROUSEL
            ============================================================ */}
        {relatedListings && relatedListings.length > 0 && (
          <section className="listing-rec-section" aria-label="Other Recommended Properties">
            <div className="listing-rec-split">
              <div className="listing-rec-intro">
                <h2 className="listing-rec-heading">
                  {isSale ? 'Explore More' : 'Explore More'}
                </h2>
                <p className="listing-rec-sub">
                  {isSale
                    ? 'A curated selection of prime freehold and investment properties.'
                    : 'A curated collection of well-managed sanctuaries across Bali.'}
                </p>
                <div className="listing-rec-controls">
                  <Link href={parentUrl} className="home-villas-explore-pill">
                    <span>Explore All</span>
                    <ArrowRight size={14} />
                  </Link>
                  <div className="home-villas-arrows-group">
                    <button
                      type="button"
                      className="home-villas-arrow-circle"
                      aria-label="Scroll previous"
                      onClick={() => recTrackRef.current?.scrollBy({ left: -360, behavior: 'smooth' })}
                    >
                      <ArrowLeft size={16} />
                    </button>
                    <button
                      type="button"
                      className="home-villas-arrow-circle"
                      aria-label="Scroll next"
                      onClick={() => recTrackRef.current?.scrollBy({ left: 360, behavior: 'smooth' })}
                    >
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="listing-rec-track" ref={recTrackRef}>
                {relatedListings.map((item) => {
                  const itemHref = isSale ? `/villas-for-sale/${item.slug}` : `/our-villas/${item.slug}`;
                  const itemImg = getListingHeroSrc(item, '/images/home/villa-1br.webp');
                  const itemPrice = typeof item.price === 'string'
                    ? item.price
                    : item.price?.value
                    ? (item.price.unit?.includes('million IDR') ? `IDR ${item.price.value}M` : `USD ${item.price.value.toLocaleString()}`)
                    : 'Price on request';
                  return (
                    <article key={item.slug} className="listing-rec-card">
                      <Link href={itemHref} className="listing-rec-card-img-wrap">
                        <ListingImage
                          src={itemImg}
                          alt={item.title}
                          width={520}
                          height={360}
                          crop={{ type: 'auto', source: true }}
                          className="listing-rec-card-img"
                        />
                        <div className="home-ref-dots-capsule" aria-hidden="true">
                          <span className="ref-dot-pill" />
                          <span className="ref-dot-circle" />
                          <span className="ref-dot-circle" />
                        </div>
                        <div className="ref-card-floating-like" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                          <LikeButton slug={item.slug} compact={true} />
                        </div>
                      </Link>
                      <div className="listing-rec-card-body">
                        <div className="listing-rec-card-top">
                          <h3 className="listing-rec-card-title">
                            <Link href={itemHref}>{item.title}</Link>
                          </h3>
                          <span className="listing-rec-card-price">{itemPrice}</span>
                        </div>
                        <p className="listing-rec-card-desc">
                          {item.tagline || item.location || 'Private sanctuary in Bali'}
                        </p>
                        <div className="listing-rec-card-footer">
                          <div className="listing-rec-card-specs">
                            {item.beds ? <span><Bed size={14} /> {item.beds} {item.beds === 1 ? 'Bed' : 'Beds'}</span> : null}
                            {item.baths ? <span><Bath size={14} /> {item.baths} {item.baths === 1 ? 'Bath' : 'Baths'}</span> : null}
                            {item.area ? <span><Maximize2 size={13} /> {item.area}</span> : null}
                          </div>
                          <Link href={itemHref} className="ref-card-arrow-btn" aria-label={`View ${item.title}`}>
                            <ArrowUpRight size={16} />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Hidden print footer for PDF download */}
      <div className="print-footer-brand" style={{ display: 'none' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>Bali Luxe Property Management • https://baliluxemanagement.com</div>
          <div>Ref: BL-{slug} • Confidential Sanctuary Dossier</div>
        </div>

      </div>

      {/* ============================================================
          FULL-SCREEN LUXURY LIGHTBOX MODAL
          ============================================================ */}
      {lightboxOpen && typeof document !== 'undefined' && createPortal(
        <div
          className="listing-v2-lightbox-backdrop"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            background: 'rgba(10, 12, 16, 0.92)',
            backdropFilter: 'blur(14px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            gap: '16px',
          }}
          onClick={() => setLightboxOpen(false)}
        >
          {/* Minimal Top Bar */}
          <div
            style={{
              width: 'min(980px, 90vw)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              color: '#ffffff',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
              <span style={{ fontFamily: 'var(--font-title)', fontSize: '20px', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                {title}
              </span>
              <span style={{ fontSize: '12.5px', color: 'rgba(255,255,255,0.65)' }}>
                {activePhotoIdx + 1} / {totalPhotos}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close gallery"
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.12)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={18} />
            </button>
          </div>

          {/* Clean 16:9 Image Window with Minimal Swipe Arrows */}
          <div
            className="listing-v2-lightbox-window"
            style={{
              position: 'relative',
              width: 'min(980px, 90vw)',
              aspectRatio: '16 / 9',
              maxHeight: '72vh',
              borderRadius: '16px',
              overflow: 'hidden',
              background: '#0b0d12',
              boxShadow: '0 24px 64px rgba(0,0,0,0.55)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <ListingImage
              src={allPhotos[activePhotoIdx]}
              alt={`${title} - Photo ${activePhotoIdx + 1}`}
              width={1600}
              height={900}
              crop={{ type: 'auto', source: true }}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />

            <button
              type="button"
              onClick={() => setActivePhotoIdx((p) => (p - 1 + totalPhotos) % totalPhotos)}
              aria-label="Previous photo"
              style={{
                position: 'absolute',
                left: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'rgba(15, 18, 24, 0.55)',
                backdropFilter: 'blur(6px)',
                border: '1px solid rgba(255,255,255,0.22)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 2,
              }}
            >
              <ChevronLeft size={18} />
            </button>

            <button
              type="button"
              onClick={() => setActivePhotoIdx((p) => (p + 1) % totalPhotos)}
              aria-label="Next photo"
              style={{
                position: 'absolute',
                right: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'rgba(15, 18, 24, 0.55)',
                backdropFilter: 'blur(6px)',
                border: '1px solid rgba(255,255,255,0.22)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 2,
              }}
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Thumbnail Rail */}
          <div
            style={{ display: 'flex', justifyContent: 'center', gap: '10px', overflowX: 'auto', padding: '4px 0' }}
            onClick={(e) => e.stopPropagation()}
          >
            {allPhotos.map((p, idx) => (
              <button
                key={p + idx}
                onClick={() => setActivePhotoIdx(idx)}
                style={{
                  width: '64px',
                  height: '44px',
                  borderRadius: '6px',
                  overflow: 'hidden',
                  border: idx === activePhotoIdx ? '2px solid #ffffff' : '1px solid rgba(255,255,255,0.2)',
                  opacity: idx === activePhotoIdx ? 1 : 0.5,
                  padding: 0,
                  background: 'none',
                  cursor: 'pointer',
                  flexShrink: 0,
                  transition: 'all 0.2s ease',
                }}
              >
                <ListingImage src={p} alt="" width={70} height={50} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </button>
            ))}
          </div>
        </div>,
        document.body
      )}

      {/* ── Soft Floater WhatsApp Notification (Auto-triggers after 10s) ── */}
      <PropertyWhatsAppNotification title={title} slug={slug} />
    </div>
  );
}
