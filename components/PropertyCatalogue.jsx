'use client';
import { useState, useMemo } from 'react';
import Link from 'next/link';
import { LayoutGrid, Columns2, List, Bed, Bath, Maximize2, ArrowRight, Eye, RotateCcw } from 'lucide-react';
import CatalogueCard from './CatalogueCard';
import QuickViewDrawer from './QuickViewDrawer';
import ListingImage from './ListingImage';
import LikeButton from './LikeButton';
import { getListingHeroSrc } from '@/lib/media';

function getPriceString(price) {
  if (!price) return '';
  if (typeof price === 'string') return price;
  if (typeof price === 'object') {
    if (price.value !== undefined) {
      if (price.unit && price.unit.includes('million IDR')) {
        return `IDR ${price.value}M`;
      }
      if (price.unit && price.unit.includes('USD')) {
        return `USD $${price.value.toLocaleString()}`;
      }
      return `${price.value} ${price.unit || ''}`.trim();
    }
  }
  return String(price);
}

export default function PropertyCatalogue({
  initialListings = [],
  category = 'rentals',
  title = 'Curated Villas for Rent',
  subtitle = 'Exclusive monthly and seasonal villa sanctuaries in Uluwatu, Bali. Managed directly by our bespoke hospitality team with uncompromised privacy.',
  collectionMeta = 'COLLECTION N° 2026 // ULUWATU SANCTUARIES',
}) {
  const [viewMode, setViewMode] = useState('grid-3'); // 'grid-3' | 'spread-2' | 'ledger'
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortBy, setSortBy] = useState('curated');
  const [quickViewListing, setQuickViewListing] = useState(null);

  const filterChips = useMemo(() => {
    if (category === 'sales') {
      return [
        { id: 'all', label: 'All Portfolios' },
        { id: 'land', label: 'Freehold Land' },
        { id: 'villas', label: 'Finished Villas' },
        { id: 'under-5b', label: 'Under IDR 5B' },
        { id: 'ocean-view', label: 'Ocean Views' },
      ];
    }
    return [
      { id: 'all', label: 'All Sanctuaries' },
      { id: '1-2-beds', label: '1–2 Suites' },
      { id: '3-plus-beds', label: '3+ Suites' },
      { id: 'ocean-view', label: 'Ocean Views' },
      { id: 'estate', label: 'Family Estates' },
    ];
  }, [category]);

  // Client-side filtering
  const filteredListings = useMemo(() => {
    let list = [...initialListings];

    if (activeFilter === '1-2-beds') {
      list = list.filter((l) => Number(l.beds) <= 2);
    } else if (activeFilter === '3-plus-beds') {
      list = list.filter((l) => Number(l.beds) >= 3);
    } else if (activeFilter === 'land') {
      list = list.filter((l) => (l.title || '').toLowerCase().includes('land'));
    } else if (activeFilter === 'villas') {
      list = list.filter((l) => !(l.title || '').toLowerCase().includes('land'));
    } else if (activeFilter === 'under-5b') {
      list = list.filter((l) => {
        const p = getPriceString(l.price).toLowerCase();
        return p.includes('4.') || p.includes('3.') || p.includes('2.');
      });
    } else if (activeFilter === 'ocean-view') {
      list = list.filter((l) => {
        const text = `${l.title} ${l.tagline || ''}`.toLowerCase();
        return text.includes('ocean') || text.includes('view') || text.includes('sunset');
      });
    } else if (activeFilter === 'estate') {
      list = list.filter((l) => {
        const text = `${l.title} ${l.tagline || ''}`.toLowerCase();
        return text.includes('estate') || text.includes('compound') || Number(l.beds) >= 4;
      });
    }

    // Sorting
    if (sortBy === 'price-asc') {
      list.sort((a, b) => getPriceString(a.price).localeCompare(getPriceString(b.price), undefined, { numeric: true }));
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => getPriceString(b.price).localeCompare(getPriceString(a.price), undefined, { numeric: true }));
    } else if (sortBy === 'area') {
      list.sort((a, b) => String(b.area || '').localeCompare(String(a.area || ''), undefined, { numeric: true }));
    }

    return list;
  }, [initialListings, activeFilter, sortBy]);

  return (
    <div className="section" style={{ padding: '100px 0 96px' }}>
      <div className="wrap" style={{ maxWidth: 'var(--wrap)' }}>
        {/* Editorial Catalogue Folio Header */}
        <header className="catalogue-folio-header">
          <div className="catalogue-folio-meta">{collectionMeta}</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px' }}>
            <div>
              <h1
                style={{
                  fontSize: 'clamp(38px, 4.8vw, 64px)',
                  marginBottom: '14px',
                  lineHeight: 1.02,
                  fontFamily: 'var(--font-title)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                  fontWeight: 400,
                  color: 'var(--ink)',
                }}
              >
                {title}
              </h1>
              <p style={{ color: 'var(--muted)', maxWidth: '640px', fontSize: '16px', lineHeight: 1.7, fontFamily: 'var(--font-body)' }}>
                {subtitle}
              </p>
            </div>

            <div
              style={{
                fontSize: '11.5px',
                letterSpacing: '1.4px',
                textTransform: 'uppercase',
                fontWeight: 700,
                color: 'var(--ink)',
                background: '#ffffff',
                padding: '9px 20px',
                borderRadius: 'var(--radius-pill)',
                border: '1px solid var(--line)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: 'var(--shadow-subtle)',
              }}
            >
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: 'var(--bronze)',
                  boxShadow: '0 0 8px rgba(184, 149, 88, 0.8)',
                  display: 'inline-block',
                }}
              />
              <span>{initialListings.length} Curated Sanctuaries</span>
            </div>
          </div>
        </header>

        {/* Micro-Interactions Toolbar */}
        <div className="catalogue-toolbar">
          <div className="catalogue-toolbar-left">
            {/* Filter Chips */}
            {filterChips.map((chip) => (
              <button
                key={chip.id}
                onClick={() => setActiveFilter(chip.id)}
                className={`catalogue-chip ${activeFilter === chip.id ? 'active' : ''}`}
              >
                {chip.label}
              </button>
            ))}
          </div>

          <div className="catalogue-toolbar-right">
            {/* Sort Selector */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="catalogue-select"
              aria-label="Sort catalogue"
            >
              <option value="curated">Curated Order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="area">Spacious Area</option>
            </select>

            {/* View Mode Switcher */}
            <div className="view-mode-group" role="group" aria-label="View Mode">
              <button
                onClick={() => setViewMode('grid-3')}
                className={`view-mode-btn ${viewMode === 'grid-3' ? 'active' : ''}`}
                title="3-Column Gallery Grid"
                aria-label="3-Column Gallery Grid"
              >
                <LayoutGrid size={14} />
                <span>Grid</span>
              </button>
              <button
                onClick={() => setViewMode('spread-2')}
                className={`view-mode-btn ${viewMode === 'spread-2' ? 'active' : ''}`}
                title="2-Column Editorial Spread"
                aria-label="2-Column Editorial Spread"
              >
                <Columns2 size={14} />
                <span>Spread</span>
              </button>
              <button
                onClick={() => setViewMode('ledger')}
                className={`view-mode-btn ${viewMode === 'ledger' ? 'active' : ''}`}
                title="Architectural Ledger"
                aria-label="Architectural Ledger"
              >
                <List size={14} />
                <span>Ledger</span>
              </button>
            </div>
          </div>
        </div>

        {/* Filter Status Bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px', fontSize: '12px', color: 'var(--muted)', fontFamily: 'var(--font-body)' }}>
          <div>
            Showing <strong style={{ color: 'var(--ink)' }}>{filteredListings.length}</strong> of {initialListings.length} Sanctuaries
            {activeFilter !== 'all' && (
              <span style={{ marginLeft: '10px', color: 'var(--bronze-deep)', fontWeight: 600 }}>
                • Filtered by &ldquo;{filterChips.find((c) => c.id === activeFilter)?.label}&rdquo;
              </span>
            )}
          </div>
          {activeFilter !== 'all' && (
            <button
              onClick={() => setActiveFilter('all')}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--ink)',
                fontSize: '11.5px',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <RotateCcw size={12} /> Reset Filter
            </button>
          )}
        </div>

        {/* Dynamic Catalogue View Layouts */}
        {filteredListings.length === 0 ? (
          <div style={{ padding: '80px 24px', textAlign: 'center', background: '#ffffff', borderRadius: 'var(--radius-lg)', border: '1px solid var(--line)' }}>
            <h3 style={{ fontSize: '24px', marginBottom: '8px' }}>No sanctuaries match your criteria</h3>
            <p style={{ color: 'var(--muted)', marginBottom: '20px' }}>Try resetting filters to explore the entire Uluwatu collection.</p>
            <button onClick={() => setActiveFilter('all')} className="pill">
              View All Sanctuaries
            </button>
          </div>
        ) : viewMode === 'ledger' ? (
          /* Architectural Ledger View */
          <div className="view-ledger">
            {filteredListings.map((listing, idx) => {
              const { slug, title, status, price, beds, baths, area } = listing;
              const photo = getListingHeroSrc(listing, 'cld-sample-5');
              const detailUrl = status === 'for-sale' ? `/villas-for-sale/${slug}` : `/our-villas/${slug}`;
              const folio = `REF. BL-${String(idx + 1).padStart(2, '0')}`;

              return (
                <div key={slug} className="ledger-row">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '48px', height: '36px', borderRadius: 'var(--radius-sm)', overflow: 'hidden', background: '#14171f', flexShrink: 0 }}>
                      <ListingImage src={photo} alt="" width={60} height={45} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <span style={{ fontSize: '11px', letterSpacing: '1px', color: 'var(--muted)', fontWeight: 600 }}>{folio}</span>
                  </div>

                  <div>
                    <Link href={detailUrl} style={{ textDecoration: 'none' }}>
                      <div
                        style={{
                          fontFamily: 'var(--font-title)',
                          textTransform: 'uppercase',
                          fontSize: '18px',
                          color: 'var(--ink)',
                          letterSpacing: '0.03em',
                        }}
                      >
                        {title}
                      </div>
                    </Link>
                  </div>

                  <div style={{ fontSize: '12.5px', color: 'var(--muted)', display: 'flex', gap: '10px' }}>
                    {beds && <span>{beds} Beds</span>}
                    {baths && <span>• {baths} Baths</span>}
                    {area && <span>• {area}</span>}
                  </div>

                  <div style={{ fontSize: '14.5px', fontWeight: 700, color: 'var(--ink)' }}>
                    {price || 'Inquire'}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '10px' }}>
                    <button
                      onClick={() => setQuickViewListing(listing)}
                      className="card-quick-btn"
                      style={{ width: '32px', height: '32px', background: 'var(--ivory)', color: 'var(--ink)', borderColor: 'var(--line)' }}
                      title="Quick Dossier"
                    >
                      <Eye size={14} />
                    </button>
                    <div style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <LikeButton slug={slug} compact />
                    </div>
                    <Link href={detailUrl} className="pill light" style={{ padding: '8px 16px', fontSize: '11px' }}>
                      Inspect
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Grid & Spread Views */
          <div className={viewMode === 'spread-2' ? 'view-spread-2' : 'view-grid-3'}>
            {filteredListings.map((listing, idx) => (
              <CatalogueCard
                key={listing.slug}
                listing={listing}
                folioNumber={`FOLIO BL-${String(idx + 1).padStart(2, '0')} // ULUWATU`}
                onQuickView={setQuickViewListing}
                viewMode={viewMode}
              />
            ))}
          </div>
        )}

        {/* Quick View Off-Canvas Dossier Drawer */}
        {quickViewListing && (
          <QuickViewDrawer listing={quickViewListing} onClose={() => setQuickViewListing(null)} />
        )}
      </div>
    </div>
  );
}
