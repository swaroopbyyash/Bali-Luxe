import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata = {
  title: 'Terms & Conditions — Bali Luxe Management',
  description:
    'Terms of use, villa inquiry guidelines, property management terms, and legal disclaimers for Bali Luxe Property Management.',
  alternates: { canonical: '/terms' },
  openGraph: {
    title: 'Terms & Conditions — Bali Luxe Management',
    description:
      'Terms of use, villa inquiry guidelines, and legal disclaimers for Bali Luxe Property Management.',
    url: '/terms',
    images: [{ url: '/assets/media/images/2025_12_3625236915-2-scaled.webp', width: 1200, height: 630, alt: 'Bali Luxe Terms & Conditions' }],
  },
};

export default function TermsPage() {
  return (
    <section className="section-lg section-warm" style={{ paddingTop: '128px' }}>
      <div className="wrap" style={{ maxWidth: '820px' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Terms & Conditions', href: '/terms' },
          ]}
        />
        <div className="eyebrow" style={{ marginBottom: '12px' }}>Legal &amp; Governance</div>
        <h1 className="display" style={{ marginBottom: '12px' }}>Terms &amp; Conditions</h1>
        <p style={{ color: 'var(--muted)', fontSize: '14px', marginBottom: '36px' }}>
          Last Updated: November 2026
        </p>

        <div className="rich-text" style={{ fontSize: '15.5px', lineHeight: 1.8 }}>
          <h2>1. Scope of Services</h2>
          <p>
            Bali Luxe Property Management provides curated villa rental coordination, full-spectrum villa management, home staging, and real estate advisory across Bali, Indonesia.
          </p>

          <h2>2. Inquiries &amp; Reservations</h2>
          <p>
            Submitting a booking or property inquiry through this website does not constitute a binding lease or purchase contract. Availability, nightly or monthly rates, security deposits, and house rules are confirmed in writing by our concierge or advisory team.
          </p>

          <h2>3. Property Information &amp; Pricing</h2>
          <p>
            While we maintain accurate, regularly audited villa descriptions, specifications, and pricing in IDR and USD, all figures are subject to confirmation at the time of formal agreement.
          </p>

          <h2>4. Intellectual Property</h2>
          <p>
            All photography, editorial copy, branding, and visual assets on this website remain the property of Bali Luxe Property Management and may not be reproduced without written permission.
          </p>

          <h2>5. Governing Law &amp; Contact</h2>
          <p>
            These terms are governed by the laws of the Republic of Indonesia. Questions may be directed to{' '}
            <a href="mailto:management@baliluxe.com" style={{ color: '#17484a', fontWeight: 600 }}>
              management@baliluxe.com
            </a>{' '}
            or via our <Link href="/contact" style={{ color: '#17484a', fontWeight: 600 }}>Contact page</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}
