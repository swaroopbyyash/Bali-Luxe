import NewsletterForm from '@/components/NewsletterForm';

export default function SubscribeSection() {
  return (
    <section className="section" id="subscribe" style={{ padding: '96px 0 108px', background: '#ffffff' }}>
      <div className="wrap">
        <div
          style={{
            maxWidth: '640px',
            margin: '0 auto',
            textAlign: 'center',
            padding: '48px 36px',
            border: '1px solid var(--line)',
            borderRadius: '4px',
            background: '#faf8f5',
            boxShadow: '0 8px 24px rgba(15,20,32,0.03)',
          }}
        >
          <div className="badge badge-gold" style={{ marginBottom: '14px' }}>Stay Connected</div>
          <h2 className="display" style={{ fontSize: 'clamp(28px, 3.5vw, 38px)', marginBottom: '14px', color: 'var(--ink)' }}>
            Subscribe
          </h2>
          <p style={{ color: 'var(--muted)', lineHeight: 1.75, marginBottom: '28px', fontSize: '15px' }}>
            Receive curated updates on new rental listings, off-market villa investments, and Bali real estate insights — straight to your inbox.
          </p>

          <div style={{ maxWidth: '480px', margin: '0 auto' }}>
            <NewsletterForm />
          </div>

          <div style={{ marginTop: '20px', fontSize: '12px', color: 'var(--muted)' }}>
            No spam. Unsubscribe at any time with one click.
          </div>
        </div>
      </div>
    </section>
  );
}
