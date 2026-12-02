import Link from 'next/link';

export default function VillaManagementSection() {
  const services = [
    {
      title: 'Property Management',
      desc: 'Full operational care for your villa — ensuring it remains well-maintained, compliant, and guest-ready at all times. Staffing, routine inspections, and preventative maintenance handled seamlessly.',
    },
    {
      title: 'Rental & Revenue Management',
      desc: 'Structured revenue management focused on sustainable long-term income and quality guests, not short-term occupancy spikes. Dynamic pricing, distribution, and monthly financial reporting.',
    },
    {
      title: 'Premium Guest Services',
      desc: 'Thoughtful hospitality that elevates every stay — bespoke arrival preparation, on-demand concierge, responsiveness, and exacting attention to detail that earns 5-star reviews.',
    },
    {
      title: 'Owner Services',
      desc: 'Support designed around you. We work with owners as trusted long-term partners, making luxury property ownership completely transparent, passive, and stress-free.',
    },
  ];

  return (
    <section className="section" id="services" style={{ padding: '96px 0' }}>
      <div className="wrap">
        <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 56px' }}>
          <div className="badge badge-gold" style={{ marginBottom: '12px' }}>
            Villa Management &amp; Rentals
          </div>
          <h2 className="display" style={{ fontSize: 'clamp(32px, 4vw, 44px)', marginBottom: '18px', lineHeight: 1.16 }}>
            Managing Villas with Precision,<br />Care &amp; Clarity.
          </h2>
          <p style={{ color: 'var(--muted)', lineHeight: 1.7, fontSize: '16px' }}>
            Complete villa management designed to protect your asset, simplify ownership, and ensure your property operates at an uncompromisingly high standard.
          </p>
        </div>

        {/* 4 Service Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '28px' }}>
          {services.map((svc) => (
            <div
              key={svc.title}
              style={{
                padding: '36px 32px',
                background: '#ffffff',
                border: '1px solid var(--line)',
                borderRadius: '3px',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              }}
            >
              <div style={{ width: '36px', height: '2px', background: 'var(--accent)', marginBottom: '20px' }} />
              <h3 style={{ fontSize: '20px', marginBottom: '12px', color: 'var(--ink)' }}>{svc.title}</h3>
              <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.75, margin: 0 }}>{svc.desc}</p>
            </div>
          ))}
        </div>

        {/* Home Staging & Interior Styling Banner */}
        <div
          style={{
            marginTop: '56px',
            padding: '48px 40px',
            background: 'var(--ink)',
            color: '#ffffff',
            borderRadius: '4px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '36px',
            flexWrap: 'wrap',
            boxShadow: '0 20px 40px rgba(15,20,32,0.12)',
            borderLeft: '4px solid var(--accent)',
          }}
        >
          <div style={{ maxWidth: '680px' }}>
            <div
              style={{
                fontSize: '11px',
                color: 'var(--accent)',
                letterSpacing: '2.5px',
                textTransform: 'uppercase',
                fontWeight: 700,
                marginBottom: '10px',
              }}
            >
              Home Staging &amp; Interior Styling
            </div>
            <h3 style={{ fontSize: '24px', color: '#fff', marginBottom: '12px', fontWeight: 400 }}>
              Thoughtful design and refined detail.
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.78)', lineHeight: 1.7, fontSize: '14.5px', margin: 0 }}>
              A curated styling service designed to elevate your property's visual appeal, command higher nightly rates, and maximize booking potential. Available as a standalone service or as part of complete villa setup.
            </p>
          </div>
          <a
            href="https://wa.me/6282230887516?text=Hello%20Bali%20Luxe%20Concierge"
            target="_blank"
            rel="noopener noreferrer"
            className="btn gold"
            style={{ padding: '14px 32px', fontSize: '14px', whiteSpace: 'nowrap' }}
          >
            Inquire Now
          </a>
        </div>
      </div>
    </section>
  );
}
