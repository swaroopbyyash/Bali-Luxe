import Link from 'next/link';

export default function WhyChooseUsSection() {
  const pillars = [
    {
      title: 'Operational Excellence',
      desc: 'From daily operations to maintenance, staffing, and guest coordination, every detail is managed with discipline and clarity — quietly, behind the scenes.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      ),
    },
    {
      title: 'Owner-Aligned Approach',
      desc: 'We work as long-term partners to villa owners and developers, prioritizing asset care, transparency, and sustainable performance over uncalibrated scale.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
    {
      title: 'Considered Guest Experience',
      desc: 'Luxury, to us, is ease. Seamless arrivals, attentive service, and villas that feel private, calm, and genuinely well managed from check-in to farewell.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ),
    },
    {
      title: 'Trusted Local Teams',
      desc: 'Our on-ground teams bring local knowledge, consistency, and genuine care — ensuring high standards are delivered every day on property, not just promised.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
    },
  ];

  return (
    <section className="section" style={{ background: '#f5f1ea', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', padding: '96px 0' }} id="why-us">
      <div className="wrap">
        <div style={{ textAlign: 'center', marginBottom: '56px', maxWidth: '680px', margin: '0 auto 56px' }}>
          <div className="badge badge-gold" style={{ marginBottom: '12px' }}>Why Bali Luxe</div>
          <h2 className="display" style={{ fontSize: 'clamp(32px, 4vw, 44px)', marginBottom: '16px' }}>
            Why Choose Bali Luxe Management
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '16px', lineHeight: 1.6 }}>
            Professional Villa Management, Without the Noise.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
          {pillars.map((item) => (
            <div
              key={item.title}
              style={{
                padding: '36px 28px',
                background: '#ffffff',
                border: '1px solid var(--line)',
                borderRadius: '3px',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '2px',
                    background: '#f8f6f0',
                    color: 'var(--accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '20px',
                    border: '1px solid var(--line)',
                  }}
                >
                  {item.icon}
                </div>
                <h3 style={{ fontSize: '18px', marginBottom: '12px', color: 'var(--ink)' }}>
                  {item.title}
                </h3>
              </div>
              <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.7, margin: 0 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <Link href="/about-us" className="btn gold" style={{ padding: '12px 32px' }}>
            Learn more about our standards &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
