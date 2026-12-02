import Link from 'next/link';
import ListingCard from '@/components/ListingCard';

export default function OurVillasSection({ rentals = [] }) {
  return (
    <section className="section" id="our-villas" style={{ padding: '96px 0 80px' }}>
      <div className="wrap">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '40px',
            flexWrap: 'wrap',
            gap: '16px',
            borderBottom: '1px solid var(--line)',
            paddingBottom: '24px',
          }}
        >
          <div style={{ maxWidth: '640px' }}>
            <div className="badge badge-gold" style={{ marginBottom: '10px' }}>The Collection</div>
            <h2 className="display" style={{ fontSize: 'clamp(32px, 4vw, 44px)', lineHeight: 1.15 }}>
              Our Villas
            </h2>
            <p style={{ color: 'var(--muted)', marginTop: '10px', fontSize: '16px', lineHeight: 1.6 }}>
              A curated selection of villas across Bali's most sought-after locations — professionally managed, fully staffed, and guest-ready.
            </p>
          </div>
          <Link
            href="/our-villas"
            style={{
              color: 'var(--accent)',
              fontSize: '13px',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'transform 0.2s ease',
            }}
          >
            Explore all rentals &rarr;
          </Link>
        </div>

        <div className="grid g3">
          {rentals.map((listing) => (
            <ListingCard key={listing.slug} listing={listing} />
          ))}
        </div>
      </div>
    </section>
  );
}
