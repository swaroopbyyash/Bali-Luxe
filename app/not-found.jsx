import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Page Not Found — Bali Luxe Management',
  description: 'The page you are looking for could not be found. Explore our curated Bali villas, management services, and real estate.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="page-white">
      <section
        className="home-section-sand"
        style={{
          minHeight: '72vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: '140px',
          paddingBottom: '96px',
        }}
      >
        <div className="home-wrap" style={{ textAlign: 'center', maxWidth: '640px' }}>
          <div className="home-believe-eyebrow" style={{ color: '#8c8273', marginBottom: '14px' }}>
            ERROR 404
          </div>
          <h1 className="about-new-teal-heading" style={{ marginBottom: '16px' }}>
            PAGE NOT FOUND
          </h1>
          <p className="home-sales-p" style={{ marginBottom: '28px' }}>
            The sanctuary or page you are looking for may have moved or is no longer available. Explore our curated Bali villas or return home.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/" className="home-pillar-cta-btn" style={{ marginTop: 0 }}>
              <span>RETURN HOME</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/our-villas"
              className="home-pillar-cta-btn"
              style={{ marginTop: 0, background: 'transparent', color: '#17484a', border: '1px solid rgba(23, 72, 74, 0.25)' }}
            >
              <span>EXPLORE VILLAS</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
