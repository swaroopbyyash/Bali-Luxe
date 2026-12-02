import Breadcrumbs from '@/components/Breadcrumbs';

// Real, Bali-Luxe-specific policy — replaces the ThemeREX boilerplate per REDEV-MASTER-SPEC §E.
// Covers the data this site actually collects: enquiry/WhatsApp forms, newsletter, property images,
// and analytics. No purchase-code / Ticksy references.
const sections = [
  {
    h: '1. Who We Are',
    p: [
      'Bali Luxe Management operates villas and manages real estate in Canggu, Uluwatu and Ubud, Bali, Indonesia. This policy explains what we collect, why, and how you can reach us about it.',
      'We act as a data controller for the information collected on this website. Questions: Info@baliluxemanagement.com.',
    ],
  },
  {
    h: '2. What We Collect',
    p: [
      'When you send an enquiry or book a tour, we receive the details you provide: your name, email, phone / WhatsApp number, and any notes about your villa, stay dates or investment goals.',
      'When you join the newsletter, we receive your email address.',
      'When you view a property, we may store property images and media delivered to your browser (served via our CDN, Cloudinary) to show you the galleries.',
    ],
  },
  {
    h: '3. How We Use It',
    p: [
      'Enquiry details are used only to respond to you, arrange viewings and manage bookings. We do not sell personal data.',
      'Newsletter emails are used to send you new property and market notes. You can unsubscribe at any time.',
      'Analytics (basic, aggregate) help us understand which properties and pages are most useful, so we can improve the site.',
    ],
  },
  {
    h: '4. WhatsApp',
    p: [
      'If you choose to start a conversation on WhatsApp, that chat is handled by our team and stored in line with our standard communication practices. WhatsApp itself operates its own privacy policy for your use of the WhatsApp app.',
    ],
  },
  {
    h: '5. Cookies',
    p: [
      'We use a minimal set of cookies and similar technologies strictly to run the site and remember your session. No advertising or cross-site tracking cookies are set on this site.',
    ],
  },
  {
    h: '6. Where We Store Data',
    p: [
      'Enquiry and newsletter data is stored in our database. Property images are stored with and delivered by our cloud hosting partners. Data is not sold or shared with marketing parties.',
    ],
  },
  {
    h: '7. Your Rights',
    p: [
      'You may request a copy of the data we hold about you, ask us to correct it, or ask us to delete it. To do so, email Info@baliluxemanagement.com with the subject “Data request” and we will respond within a reasonable time.',
    ],
  },
  {
    h: '8. Changes to This Policy',
    p: [
      'We may update this policy as services evolve. The date below reflects the last meaningful change.',
    ],
  },
];

export const metadata = {
  title: 'Privacy Policy — Bali Luxe Management',
  description: 'Learn how Bali Luxe Property Management collects, stores, and protects your personal information across inquiries and villa bookings.',
  alternates: { canonical: '/privacy-policy' },
  openGraph: {
    title: 'Privacy Policy — Bali Luxe Management',
    description: 'How Bali Luxe Property Management protects your privacy and personal data.',
    url: '/privacy-policy',
    images: [{ url: '/assets/media/images/2025_12_3625236915-2-scaled.webp', width: 1200, height: 630, alt: 'Bali Luxe Privacy Policy' }],
  },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="section">
      <div className="wrap" style={{ maxWidth: '820px' }}>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]} />
        <div className="badge badge-gold" style={{ marginBottom: '10px' }}>Legal</div>
        <h1 className="display" style={{ marginBottom: '12px' }}>Privacy Policy</h1>
        <p style={{ color: 'var(--muted)', marginBottom: '36px' }}>Last updated: 2026</p>

        {sections.map((s) => (
          <div key={s.h} style={{ marginBottom: '28px' }}>
            <h2 className="display" style={{ marginBottom: '10px' }}>{s.h}</h2>
            {s.p.map((para, i) => (
              <p key={i} style={{ fontSize: '16px', lineHeight: '1.75', marginBottom: '10px', color: 'var(--ink)' }}>
                {para}
              </p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
