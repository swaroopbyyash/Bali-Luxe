'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { X, Bed, Bath, Maximize2, ArrowRight, Share2, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import ListingImage from './ListingImage';
import LikeButton from './LikeButton';
import WhatsAppIcon from '@/components/icons/WhatsAppIcon';

export default function QuickViewDrawer({ listing, onClose }) {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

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

  // Aggregate all photos
  const allPhotoIds = [];
  if (cloudinaryHero?.publicId) allPhotoIds.push(cloudinaryHero.publicId);
  else if (hero) allPhotoIds.push(hero);

  if (cloudinaryPhotos.length > 0) {
    cloudinaryPhotos.forEach((p) => {
      if (p.publicId && !allPhotoIds.includes(p.publicId)) {
        allPhotoIds.push(p.publicId);
      }
    });
  } else if (photos.length > 0) {
    photos.forEach((p) => {
      if (p && !allPhotoIds.includes(p)) {
        allPhotoIds.push(p);
      }
    });
  }

  const currentPhoto = allPhotoIds[activePhotoIdx] || 'cld-sample-5';
  const detailUrl = status === 'for-sale' ? `/villas-for-sale/${slug}` : `/our-villas/${slug}`;
  const isSale = status === 'for-sale';
  const statusLabel = isSale ? 'Exclusive For Sale' : 'Monthly Rental Sanctuary';

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      const url = `${window.location.origin}${detailUrl}`;
      navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Bali Luxe Concierge, I am inquiring about "${title}" (${price || 'Inquiry'}). Could you provide the full private dossier and availability?`
  );

  return (
    <div className="dossier-backdrop" onClick={onClose}>
      <div className="dossier-drawer" onClick={(e) => e.stopPropagation()}>
        {/* Drawer Header */}
        <div className="dossier-drawer-header">
          <div>
            <div style={{ fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--bronze)', fontWeight: 700, fontFamily: 'var(--font-body)' }}>
              ✦ Quick Dossier Preview
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-title)',
                textTransform: 'uppercase',
                fontSize: '22px',
                letterSpacing: '0.04em',
                fontWeight: 400,
                color: 'var(--ink)',
                marginTop: '4px',
              }}
            >
              {title}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close dossier"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'var(--ivory)',
              border: '1px solid var(--line)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--ink)',
              transition: 'background 0.2s ease',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="dossier-drawer-body">
          {/* Main Photo Plate */}
          <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 10', borderRadius: '16px', overflow: 'hidden', background: '#14171f', marginBottom: '16px' }}>
            <ListingImage
              src={currentPhoto}
              alt={title}
              width={800}
              height={500}
              priority
              crop={{ type: 'auto', source: true }}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div
              style={{
                position: 'absolute',
                top: '14px',
                left: '14px',
                zIndex: 3,
                fontSize: '10.5px',
                letterSpacing: '1.2px',
                textTransform: 'uppercase',
                fontWeight: 700,
                padding: '6px 14px',
                borderRadius: '999px',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                background: 'rgba(15, 18, 24, 0.75)',
                color: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--bronze)' }} />
              {statusLabel}
            </div>

            <div style={{ position: 'absolute', top: '14px', right: '14px', zIndex: 3, display: 'flex', gap: '8px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'rgba(15, 18, 24, 0.65)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <LikeButton slug={slug} compact={true} />
              </div>
            </div>

            <div
              style={{
                position: 'absolute',
                bottom: '12px',
                right: '12px',
                background: 'rgba(15, 18, 24, 0.7)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                color: '#fff',
                fontSize: '11px',
                fontWeight: 600,
                padding: '4px 10px',
                borderRadius: '999px',
              }}
            >
              {activePhotoIdx + 1} / {allPhotoIds.length || 1}
            </div>
          </div>

          {/* Thumbnail Rail */}
          {allPhotoIds.length > 1 && (
            <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '12px', marginBottom: '22px' }}>
              {allPhotoIds.map((p, idx) => (
                <button
                  key={p + idx}
                  onClick={() => setActivePhotoIdx(idx)}
                  style={{
                    width: '68px',
                    height: '48px',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    border: idx === activePhotoIdx ? '2px solid var(--ink)' : '1px solid var(--line)',
                    padding: 0,
                    background: 'none',
                    cursor: 'pointer',
                    flexShrink: 0,
                    opacity: idx === activePhotoIdx ? 1 : 0.65,
                    transition: 'all 0.2s ease',
                  }}
                >
                  <ListingImage src={p} alt="" width={80} height={60} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          )}

          {/* Price & Tagline */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ fontSize: '26px', fontWeight: 700, color: 'var(--ink)', fontFamily: 'var(--font-body)', letterSpacing: '-0.02em', marginBottom: '6px' }}>
              {price || 'Price upon request'}
            </div>
            {tagline && (
              <p style={{ color: 'var(--muted)', fontSize: '15px', lineHeight: 1.6, fontFamily: 'var(--font-body)' }}>
                {tagline}
              </p>
            )}
          </div>

          {/* Specifications Matrix */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', padding: '18px', background: 'var(--ivory)', borderRadius: '14px', border: '1px solid var(--line)', marginBottom: '24px' }}>
            <div>
              <div style={{ fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '4px' }}>Bedrooms</div>
              <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--ink)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Bed size={16} style={{ color: 'var(--bronze)' }} />
                <span>{beds ? `${beds} Suites` : '1 Suite'}</span>
              </div>
            </div>

            <div>
              <div style={{ fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '4px' }}>Bathrooms</div>
              <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--ink)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Bath size={16} style={{ color: 'var(--bronze)' }} />
                <span>{baths ? `${baths} Baths` : '1 Bath'}</span>
              </div>
            </div>

            <div>
              <div style={{ fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '4px' }}>Living Area</div>
              <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--ink)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Maximize2 size={16} style={{ color: 'var(--bronze)' }} />
                <span>{area || '200 m²'}</span>
              </div>
            </div>
          </div>

          {/* Highlights */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ fontSize: '12px', letterSpacing: '1.5px', textTransform: 'uppercase', fontWeight: 700, color: 'var(--ink)', marginBottom: '14px' }}>
              Curated Inclusions
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {['Private Clifftop Setting', 'Daily Villa Butler', 'Infinity Plunge Pool', 'High-Speed Starlink WiFi', 'Private Security 24/7', 'Sunset Ocean View'].map((item) => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--ink-soft)' }}>
                  <CheckCircle2 size={14} style={{ color: 'var(--bronze)', flexShrink: 0 }} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Drawer Footer Actions */}
        <div className="dossier-drawer-footer">
          <a
            href={`https://wa.me/6282230887516?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="pill"
            style={{ flex: 1, justifyContent: 'center' }}
          >
            <WhatsAppIcon size={16} color="currentColor" /> Inquire WhatsApp
          </a>

          <Link
            href={detailUrl}
            onClick={onClose}
            className="pill light"
            style={{ flex: 1, justifyContent: 'center' }}
          >
            Full Dossier <ArrowRight size={15} className="pill-arrow" />
          </Link>

          <button
            onClick={handleCopyLink}
            title="Share Dossier Link"
            style={{
              padding: '12px 14px',
              borderRadius: '999px',
              border: '1px solid var(--line)',
              background: '#ffffff',
              color: 'var(--ink)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '12px',
              fontWeight: 600,
              gap: '6px',
            }}
          >
            <Share2 size={14} />
            {copied ? 'Copied!' : ''}
          </button>
        </div>
      </div>
    </div>
  );
}
