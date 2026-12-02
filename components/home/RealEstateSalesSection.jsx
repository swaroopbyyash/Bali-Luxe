import Link from 'next/link';
import ListingCard from '@/components/ListingCard';

export default function RealEstateSalesSection({ forSaleListings = [] }) {
  return (
    <section className="section" id="sales" style={{ padding: '96px 0 84px' }}>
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
            <div className="badge badge-gold" style={{ marginBottom: '10px' }}>Real Estate</div>
            <h2 className="display" style={{ fontSize: 'clamp(32px, 4vw, 44px)', lineHeight: 1.15 }}>
              Villas for Sale
            </h2>
            <p style={{ color: 'var(--muted)', marginTop: '10px', fontSize: '16px', lineHeight: 1.6 }}>
              Freehold and leasehold luxury properties, cliff-front villas, and investment parcels across Uluwatu's most coveted destinations.
            </p>
          </div>
          <Link
            href="/villas-for-sale"
            style={{
              color: 'var(--accent)',
              fontSize: '13px',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            Explore all properties &rarr;
          </Link>
        </div>

        <div className="grid g3">
          {forSaleListings.map((listing) => (
            <ListingCard key={listing.slug} listing={listing} />
          ))}
        </div>
      </div>
    </section>
  );
}
