'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import VantaBackground from '@/components/motion/VantaBackground';
import Magnetic from '@/components/motion/Magnetic';

export default function NewsletterBanner({ className = '' }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    setStatus('sending');
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'newsletter',
          email,
        }),
      });

      if (res.ok) {
        setStatus('success');
        setEmail('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className={`newsletter-banner-section ${className}`}>
      <div className="home-wrap">
        <div className="newsletter-banner-card" style={{ position: 'relative', overflow: 'hidden' }}>
          {/* Ambient WebGL Fluid Charcoal Fog Effect */}
          <VantaBackground
            effect="fog"
            highlightColor={0x64748b}
            midtoneColor={0x333c4d}
            lowlightColor={0x171b24}
            baseColor={0x0f1218}
            blurFactor={0.55}
            zoom={1.15}
            opacity={0.45}
            speed={1.35}
            interactive={false}
            style={{ borderRadius: 'inherit' }}
          />
          {/* Left Column: Heading & Description */}
          <div className="nl-left-col">
            <h2 className="nl-heading">
              Subscribe our<br />newsletter
            </h2>
            <p className="nl-desc">
              Subscribe to our newsletter and be the first to receive insights, updates, and expert tips on optimizing your financial management.
            </p>
          </div>

          {/* Right Column: Form */}
          <div className="nl-right-col">
            <div className="nl-label">Stay up to date</div>

            {status === 'success' ? (
              <div className="nl-success-pill">
                <CheckCircle2 size={18} color="#f5f2eb" />
                <span>Thank you! You&apos;re now subscribed to our newsletter.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="nl-form">
                <div className="nl-input-row">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="nl-input"
                    aria-label="Email address for newsletter"
                  />
                  <Magnetic strength={0.25}>
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="nl-submit-btn"
                    >
                      {status === 'sending' ? 'Subscribing...' : 'Subscribe'}
                    </button>
                  </Magnetic>
                </div>

                <div className="nl-privacy-note">
                  By subscribing you agree to our{' '}
                  <Link href="/privacy" className="nl-privacy-link">
                    Privacy Policy
                  </Link>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
