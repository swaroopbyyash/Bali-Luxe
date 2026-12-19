import ContactForm from '@/components/ContactForm';
import WhatsAppIcon from '@/components/icons/WhatsAppIcon';

export default function QuickContactSection() {
  return (
    <section className="section" style={{ background: '#f5f1ea', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', padding: '96px 0' }} id="contact">
      <div className="wrap">
        <div style={{ maxWidth: '820px', margin: '0 auto', textAlign: 'center' }}>
          <div className="badge badge-gold" style={{ marginBottom: '14px' }}>Quick Contact</div>
          <h2 className="display" style={{ fontSize: 'clamp(32px, 4vw, 44px)', marginBottom: '18px', color: 'var(--ink)' }}>
            Let&rsquo;s start a conversation.
          </h2>
          <p style={{ color: 'var(--muted)', lineHeight: 1.75, marginBottom: '36px', fontSize: '16px' }}>
            Whether you&rsquo;re an owner exploring professional management or a guest planning a stay, our team will respond with clarity and care. Your enquiry is handled personally and with complete discretion.
          </p>

          {/* Quick Direct Action Buttons */}
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '40px' }}>
            <a
              href="https://wa.me/6282230887516?text=Hello%20Bali%20Luxe"
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
              style={{
                background: '#25D366',
                borderColor: '#25D366',
                color: '#ffffff',
                padding: '14px 28px',
                fontSize: '14px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontWeight: 600,
              }}
            >
              <WhatsAppIcon size={18} color="#ffffff" />
              Chat on WhatsApp
            </a>
            <a
              href="mailto:info@baliluxemanagement.com"
              className="btn gold"
              style={{ padding: '14px 28px', fontSize: '14px' }}
            >
              ✉&nbsp; Email Our Team
            </a>
          </div>

          {/* Direct Details Ribbon */}
          <div
            style={{
              padding: '20px 24px',
              background: '#ffffff',
              border: '1px solid var(--line)',
              borderRadius: '3px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '32px',
              flexWrap: 'wrap',
              fontSize: '14px',
              color: 'var(--muted)',
              marginBottom: '48px',
            }}
          >
            <div>
              <strong style={{ color: 'var(--ink)' }}>Email:</strong>{' '}
              <a href="mailto:info@baliluxemanagement.com" style={{ color: 'var(--accent)' }}>
                info@baliluxemanagement.com
              </a>
            </div>
            <div>
              <strong style={{ color: 'var(--ink)' }}>Phone:</strong>{' '}
              <a href="tel:+6282230887516" style={{ color: 'inherit' }}>
                +62 822 3088 7516
              </a>
            </div>
            <div>
              <strong style={{ color: 'var(--ink)' }}>Office:</strong> Uluwatu, Bali, Indonesia
            </div>
          </div>

          {/* Integrated Inquiry Form Card */}
          <div
            style={{
              background: '#ffffff',
              border: '1px solid var(--line)',
              padding: '40px',
              borderRadius: '4px',
              textAlign: 'left',
              boxShadow: '0 8px 24px rgba(15,20,32,0.04)',
            }}
          >
            <div style={{ marginBottom: '20px', borderBottom: '1px solid var(--line)', paddingBottom: '16px' }}>
              <h3 style={{ fontSize: '20px', color: 'var(--ink)', marginBottom: '6px' }}>Send an Inquiry</h3>
              <p style={{ fontSize: '14px', color: 'var(--muted)', margin: 0 }}>
                Tell us about your villa or stay requirements. We will review and respond promptly.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
