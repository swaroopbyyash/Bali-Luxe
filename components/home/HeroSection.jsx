import Link from 'next/link';
import ListingImage from '@/components/ListingImage';

export default function HeroSection({ heroListing }) {
  const heroImg = heroListing?.cloudinaryHero?.publicId || heroListing?.hero || 'cld-sample-5';

  return (
    <section style={{ position: 'relative', minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', overflow: 'hidden' }}>
      {/* Background Image */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
        <ListingImage
          src={heroImg}
          alt="Bali Luxe Uluwatu Estate"
          width={1920}
          height={1080}
          priority
          crop={{ type: 'auto', source: true }}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Cinematic Gradient Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(15,20,32,0.3) 0%, rgba(15,20,32,0.65) 50%, rgba(15,20,32,0.92) 100%)',
          zIndex: 2,
        }}
      />

      {/* Hero Content */}
      <div style={{ position: 'relative', zIndex: 3, width: '100%', padding: '120px 24px 60px' }}>
        <div className="wrap" style={{ color: '#fff' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <span className="badge badge-gold" style={{ letterSpacing: '2px', textTransform: 'uppercase', fontSize: '11px', padding: '5px 12px' }}>
              Bali Luxe — Uluwatu
            </span>
            <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)', letterSpacing: '0.5px' }}>
              A reputation built on trust, not promises.
            </span>
          </div>

          <h1
            style={{
              fontSize: 'clamp(40px, 6vw, 76px)',
              marginBottom: '20px',
              color: '#fff',
              lineHeight: 1.06,
              fontWeight: 400,
              maxWidth: '920px',
            }}
          >
            Signature villa &amp; land,<br />
            <span style={{ fontStyle: 'italic', color: 'var(--accent-light)' }}>curated</span> for the way you live.
          </h1>

          <p
            style={{
              maxWidth: '620px',
              fontSize: '18px',
              color: 'rgba(255,255,255,0.88)',
              marginBottom: '32px',
              lineHeight: 1.65,
            }}
          >
            Rent by the month or own a view that never repeats — directly from the Bali Luxe management team, on the cliffs of Uluwatu.
          </p>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '48px' }}>
            <Link href="/our-villas" className="btn gold" style={{ padding: '14px 32px', fontSize: '14px' }}>
              Explore Rentals
            </Link>
            <Link
              href="/villas-for-sale"
              className="btn"
              style={{
                padding: '14px 32px',
                fontSize: '14px',
                background: 'rgba(255,255,255,0.12)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                borderColor: 'rgba(255,255,255,0.3)',
                color: '#fff',
              }}
            >
              Villas for Sale
            </Link>
          </div>

          {/* Trust Highlights Strip */}
          <div
            style={{
              borderTop: '1px solid rgba(255,255,255,0.15)',
              paddingTop: '24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '20px',
              fontSize: '13px',
              color: 'rgba(255,255,255,0.75)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ color: '#d4af37', letterSpacing: '2px', fontSize: '15px' }}>★★★★★</span>
              <span>Trusted by Discerning Owners &amp; Long-Stay Guests</span>
            </div>
            <div style={{ display: 'flex', gap: '24px', letterSpacing: '1px', textTransform: 'uppercase', fontSize: '11px', color: 'rgba(255,255,255,0.6)' }}>
              <span>Canggu</span>
              <span>•</span>
              <span>Uluwatu</span>
              <span>•</span>
              <span>Ubud</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
