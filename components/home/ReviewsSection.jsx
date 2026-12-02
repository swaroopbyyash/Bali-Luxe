export default function ReviewsSection() {
  const reviews = [
    {
      quote:
        'Their management approach is transparent and efficient. I\'ve seen consistent occupancy and better revenue without daily involvement. It\'s truly a hassle-free partnership.',
      name: 'Ayu P.',
      role: 'Villa Owner',
      location: 'Uluwatu, Bali',
    },
    {
      quote:
        'Partnering with this team has been a great decision for my villa business. They handle operations professionally and ensure high guest satisfaction. My bookings and reviews have improved significantly.',
      name: 'Thomas H.',
      role: 'Villa Owner & Developer',
      location: 'Canggu, Bali',
    },
    {
      quote:
        'Staying with Bali Luxe was completely effortless. From private check-in to immaculate villa maintenance, everything exceeded our expectations. The attention to detail is unmatched.',
      name: 'Elena R.',
      role: 'Long-Stay Guest',
      location: 'Luxury 1BR Villa',
    },
  ];

  return (
    <section className="section" id="reviews" style={{ padding: '96px 0' }}>
      <div className="wrap">
        <div style={{ textAlign: 'center', marginBottom: '56px', maxWidth: '640px', margin: '0 auto 56px' }}>
          <div className="badge badge-gold" style={{ marginBottom: '12px' }}>Guest &amp; Owner Impressions</div>
          <h2 className="display" style={{ fontSize: 'clamp(32px, 4vw, 44px)', marginBottom: '16px' }}>
            Reviews
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '16px', lineHeight: 1.6 }}>
            What villa owners and discerning guests say about our management standard and guest care.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px' }}>
          {reviews.map((rev) => (
            <div
              key={rev.name}
              style={{
                padding: '40px 32px',
                background: '#ffffff',
                border: '1px solid var(--line)',
                borderRadius: '3px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
              }}
            >
              <div>
                <div style={{ color: 'var(--accent)', fontSize: '15px', letterSpacing: '3px', marginBottom: '18px' }}>
                  ★★★★★
                </div>
                <blockquote
                  style={{
                    fontSize: '15.5px',
                    color: 'var(--ink)',
                    lineHeight: 1.75,
                    fontStyle: 'italic',
                    fontFamily: 'Georgia, serif',
                    marginBottom: '24px',
                  }}
                >
                  &ldquo;{rev.quote}&rdquo;
                </blockquote>
              </div>

              <div style={{ borderTop: '1px solid var(--line)', paddingTop: '18px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                  <div style={{ fontSize: '14.5px', fontWeight: 600, color: 'var(--ink)' }}>{rev.name}</div>
                  <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '2px' }}>{rev.role}</div>
                </div>
                <div style={{ fontSize: '11px', color: 'var(--accent)', letterSpacing: '1px', textTransform: 'uppercase', fontWeight: 600 }}>
                  {rev.location}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
