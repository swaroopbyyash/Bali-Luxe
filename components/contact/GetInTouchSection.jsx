'use client';

import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

function InstagramIcon({ size = 14 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ size = 14 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  );
}

export default function GetInTouchSection({ className = '' }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email) return;

    setStatus('sending');
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'contact',
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className={`get-in-touch-section ${className}`}>
      <div className="get-in-touch-card">
        {/* Left Column: Contact Info & Socials */}
        <div className="git-info-col">
          <h2 className="git-title">Get in touch</h2>

          <div className="git-details-list">
            <div className="git-detail-item">
              <span className="git-detail-label">Email:</span>
              <a href="mailto:management@baliluxe.com" className="git-detail-value">
                management@baliluxe.com
              </a>
            </div>

            <div className="git-detail-item">
              <span className="git-detail-label">Phone:</span>
              <a href="tel:+6281234567890" className="git-detail-value">
                +62 812 3456 7890
              </a>
            </div>

            <div className="git-detail-item">
              <span className="git-detail-label">Address:</span>
              <div className="git-detail-value address">
                Jl. Melasti No. 88, Banjar Kelod<br />
                Ungasan, Uluwatu, Bali 80364<br />
                Indonesia
              </div>
            </div>

            <div className="git-socials-block">
              <span className="git-detail-label">Follow us</span>
              <div className="git-social-icons">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="git-social-btn"
                  aria-label="Instagram"
                >
                  <InstagramIcon size={14} />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="git-social-btn"
                  aria-label="Facebook"
                >
                  <FacebookIcon size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="git-form-col">
          {status === 'success' ? (
            <div className="git-success-box">
              <CheckCircle2 size={36} color="#0f1218" />
              <h3>Message Sent Successfully</h3>
              <p>Thank you for reaching out. Our private concierge team will get back to you shortly.</p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="git-reset-btn"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="git-form">
              {/* Row 1: Your Name & Email address */}
              <div className="git-fields-row">
                <div className="git-field-group">
                  <label htmlFor="git-name" className="git-field-label">
                    Your Name
                  </label>
                  <input
                    id="git-name"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="git-input"
                  />
                </div>

                <div className="git-field-group">
                  <label htmlFor="git-email" className="git-field-label">
                    Email address
                  </label>
                  <input
                    id="git-email"
                    type="email"
                    required
                    placeholder="Your email address"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="git-input"
                  />
                </div>
              </div>

              {/* Row 2: Message Textarea */}
              <div className="git-field-group" style={{ marginTop: '18px' }}>
                <label htmlFor="git-message" className="git-field-label">
                  Message
                </label>
                <textarea
                  id="git-message"
                  required
                  rows={5}
                  placeholder="Write something...."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="git-textarea"
                />
              </div>

              {/* Row 3: Submit Button */}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="git-submit-btn"
              >
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
