import Link from 'next/link';
import ListingImage from '@/components/ListingImage';

export default function AboutUsSection({ featureImage }) {
  const imgSrc = featureImage || '/assets/media/gallery/luxury-1br-villa/04-DSC02744-scaled.webp';

  const pillars = [
    { num: '01', title: 'Structure', desc: 'Clear systems, defined responsibilities, and consistent standards across every villa.' },
    { num: '02', title: 'Transparency', desc: 'Regular reporting, open communication, and full visibility into operations and performance.' },
    { num: '03', title: 'Experience', desc: 'Years of on-ground operational knowledge guiding decisions, not assumptions.' },
    { num: '04', title: 'Consistency', desc: 'Reliable execution that protects both the guest experience and the owner\'s investment.' },
  ];

  return (
    <section className="section" style={{ background: '#f5f1ea', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }} id="about-us">
      <div className="wrap">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '56px', alignItems: 'center' }}>
          <div>
            <div className="badge badge-gold" style={{ marginBottom: '14px' }}>About Us</div>
            <h2 className="display" style={{ fontSize: 'clamp(32px, 3.8vw, 42px)', marginBottom: '22px', lineHeight: 1.18, color: 'var(--ink)' }}>
              Professional villa management,<br />built on structure and trust.
            </h2>
            <p style={{ color: 'var(--muted)', lineHeight: 1.8, marginBottom: '18px', fontSize: '16px' }}>
              At Bali Luxe Property Management, we provide professional, full-spectrum villa management for owners who value clarity, consistency, and long-term asset care. We manage luxury villas across Bali with a structured approach — combining experienced teams, clear systems, and thoughtful hospitality.
            </p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.8, marginBottom: '28px', fontSize: '16px' }}>
              Our focus is not just on day-to-day operations, but on protecting the value of your property while creating exceptional guest experiences.
            </p>
            <Link href="/about-us" className="btn gold" style={{ padding: '12px 28px' }}>
              More about us
            </Link>
          </div>

          <div
            style={{
              position: 'relative',
              borderRadius: '3px',
              overflow: 'hidden',
              border: '1px solid var(--line)',
              background: '#e8e2d5',
              aspectRatio: '4/3',
              boxShadow: '0 12px 32px rgba(15,20,32,0.06)',
            }}
          >
            <ListingImage
              src={imgSrc}
              alt="Bali Luxe Villa Architecture"
              width={800}
              height={600}
              crop={{ type: 'auto', source: true }}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>

        {/* 4 Pillars */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '24px',
            marginTop: '64px',
          }}
        >
          {pillars.map((pillar) => (
            <div
              key={pillar.num}
              style={{
                padding: '32px 28px',
                background: '#ffffff',
                border: '1px solid var(--line)',
                borderRadius: '2px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontSize: '13px', color: 'var(--accent)', fontWeight: 700, letterSpacing: '2px', marginBottom: '12px' }}>
                  {pillar.num}
                </div>
                <h3 style={{ fontSize: '20px', marginBottom: '10px', color: 'var(--ink)' }}>
                  {pillar.title}
                </h3>
              </div>
              <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.7, margin: 0 }}>
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
