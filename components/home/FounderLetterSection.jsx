import Link from 'next/link';
import OptimizedImage from '@/components/OptimizedImage';

export default function FounderLetterSection() {
  return (
    <section className="section" style={{ background: '#f5f1ea', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', padding: '96px 0' }} id="founder">
      <div className="wrap">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '64px', alignItems: 'center' }}>
          {/* Founder Portrait */}
          <div
            style={{
              position: 'relative',
              borderRadius: '3px',
              overflow: 'hidden',
              border: '1px solid var(--line)',
              background: '#e8e2d5',
              aspectRatio: '3/4',
              maxWidth: '480px',
              margin: '0 auto',
              width: '100%',
              boxShadow: '0 16px 36px rgba(15,20,32,0.08)',
            }}
          >
            <OptimizedImage
              src="/assets/media/images/2025_12_a1-scaled.webp"
              alt="Bali Luxe Founder"
              fill
              sizes="(max-width: 768px) 100vw, 480px"
              style={{
                objectFit: 'cover',
                display: 'block',
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: '24px',
                background: 'linear-gradient(180deg, transparent 0%, rgba(15,20,32,0.85) 100%)',
                color: '#fff',
              }}
            >
              <div style={{ fontSize: '15px', fontWeight: 600, letterSpacing: '0.5px' }}>Klaudia R.</div>
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', letterSpacing: '1px', textTransform: 'uppercase' }}>
                Founder &amp; Managing Director
              </div>
            </div>
          </div>

          {/* Letter Content */}
          <div>
            <div className="badge badge-gold" style={{ marginBottom: '14px' }}>Letter from the Founder</div>
            <h2 className="display" style={{ fontSize: 'clamp(30px, 3.8vw, 42px)', marginBottom: '22px', lineHeight: 1.18, color: 'var(--ink)' }}>
              To us, true luxury lives in connection.
            </h2>
            <blockquote
              style={{
                borderLeft: '2px solid var(--accent)',
                paddingLeft: '20px',
                margin: '0 0 24px 0',
                color: 'var(--ink)',
                fontSize: '17px',
                lineHeight: 1.65,
                fontStyle: 'italic',
                fontFamily: 'Georgia, serif',
              }}
            >
              &ldquo;Each celebration, stay, or voyage we create is rooted in authenticity and detail — designed not to impress, but to move.&rdquo;
            </blockquote>
            <p style={{ color: 'var(--muted)', lineHeight: 1.8, marginBottom: '16px', fontSize: '15.5px' }}>
              We are a Bali-based villa management company working with private owners, developers, and investors across Canggu, Uluwatu, and Ubud. Our team brings together local operational expertise and international hospitality standards, ensuring every villa is managed with precision, accountability, and care.
            </p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.8, marginBottom: '28px', fontSize: '15.5px' }}>
              Rather than chasing scale, we focus on well-managed portfolios, strong internal processes, and genuine long-term partnerships.
            </p>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
              <Link href="/about-us" className="btn gold" style={{ padding: '12px 28px' }}>
                Read our story
              </Link>
              <Link href="/contact" className="btn" style={{ background: 'transparent', borderColor: 'var(--ink)', color: 'var(--ink)', padding: '12px 28px' }}>
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
