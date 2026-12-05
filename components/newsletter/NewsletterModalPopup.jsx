'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Image from '@/components/OptimizedImage';
import WhatsAppIcon from '@/components/icons/WhatsAppIcon';

function InstagramIcon({ size = 15 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ size = 15 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export default function NewsletterModalPopup() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  // Auto trigger after exactly 10s on the website
  useEffect(() => {
    // Avoid displaying on admin dashboards, property detail pages, or if previously dismissed
    if (typeof window === 'undefined') return;
    if (pathname && pathname.startsWith('/admin')) return;

    // On property detail pages, prioritize the property-specific WhatsApp inquiry floater
    const isPropertyDetailPage =
      pathname &&
      (pathname.startsWith('/our-villas/') ||
        pathname.startsWith('/villas-for-sale/') ||
        pathname.startsWith('/our-villas/') ||
        pathname.startsWith('/villas-for-sale/'));
    if (isPropertyDetailPage) return;

    try {
      const dismissed = sessionStorage.getItem('bl_popup_dismissed');
      if (dismissed === 'true') return;
    } catch (e) {
      // Ignore storage access errors
    }

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 10000); // 10 seconds

    return () => clearTimeout(timer);
  }, [pathname]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleDismiss();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleDismiss = () => {
    setIsOpen(false);
    try {
      sessionStorage.setItem('bl_popup_dismissed', 'true');
    } catch (e) {}
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Guest List Subscriber',
          email: email.trim(),
          kind: 'newsletter',
          source: '10s_auto_popup',
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to subscribe. Please try again.');
      }

      setStatus('success');
      try {
        sessionStorage.setItem('bl_popup_dismissed', 'true');
      } catch (e) {}

      // Keep success message visible briefly, then dismiss
      setTimeout(() => {
        setIsOpen(false);
      }, 3500);
    } catch (err) {
      setStatus('error');
      setErrorMessage(err.message || 'Something went wrong. Please try again.');
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="bl-modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleDismiss();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="bl-popup-heading"
    >
      <div className="bl-modal-card">
        {/* Close Button */}
        <button
          type="button"
          className="bl-modal-close-btn"
          onClick={handleDismiss}
          aria-label="Close popup"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Left Side: Luxury Editorial Image */}
        <div className="bl-modal-media-col">
          <Image
            src="/images/home/popup-luxury-pool.webp"
            alt="Bali Luxe Poolside Living"
            fill
            sizes="(max-width: 768px) 100vw, 420px"
            className="bl-modal-media-img"
            priority
          />
        </div>

        {/* Right Side: Content & Action */}
        <div className="bl-modal-content-col">
          {/* Brand Logo - Official Logo Image */}
          <div className="bl-modal-brand-wrap">
            <Image
              src="/images/logo-dark.png"
              alt="Bali Luxe Management"
              width={145}
              height={44}
              className="bl-modal-logo-img"
              priority
            />
          </div>

          {status === 'success' ? (
            <div className="bl-modal-success-state">
              <div className="bl-modal-success-badge">✓</div>
              <h3 className="bl-modal-title">Welcome to Bali Luxe</h3>
              <p className="bl-modal-desc">
                You have joined our private guest list. We look forward to sharing exclusive retreats, private listings &amp; seasonal privileges with you.
              </p>
            </div>
          ) : (
            <>
              {/* Exclusive Guest List Lead Text */}
              <p id="bl-popup-heading" className="bl-modal-exclusive-lead">
                Join Our Private list
              </p>

              <form onSubmit={handleSubmit} className="bl-modal-form" noValidate>
                <div className="bl-modal-input-field">
                  <label htmlFor="bl-popup-email" className="bl-modal-label">
                    Enter Email
                  </label>
                  <input
                    id="bl-popup-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your.email@example.com"
                    className="bl-modal-input"
                    disabled={status === 'submitting'}
                    required
                    autoFocus
                  />
                </div>

                {status === 'error' && errorMessage && (
                  <p className="bl-modal-error-msg">{errorMessage}</p>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="bl-modal-submit-btn"
                >
                  {status === 'submitting' ? 'Submitting...' : 'Continue'}
                </button>
              </form>

              {/* Social Handles: WhatsApp, Instagram, Facebook */}
              <div className="bl-modal-social-wrap">
                <span className="bl-modal-social-label">Connect &amp; Follow Us</span>
                <div className="bl-modal-social-icons">
                  {/* WhatsApp */}
                  <a
                    href="https://wa.me/6282230887516?text=Hello%20Bali%20Luxe%20Concierge"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bl-modal-social-btn bl-modal-whatsapp-btn"
                    aria-label="Chat on WhatsApp"
                    title="Chat on WhatsApp (+62 822-3088-7516)"
                  >
                    <WhatsAppIcon size={14} />
                    <span className="bl-modal-wa-text">WhatsApp</span>
                  </a>

                  {/* Instagram */}
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bl-modal-social-btn"
                    aria-label="Instagram"
                    title="Instagram"
                  >
                    <InstagramIcon size={14} />
                  </a>

                  {/* Facebook */}
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bl-modal-social-btn"
                    aria-label="Facebook"
                    title="Facebook"
                  >
                    <FacebookIcon size={13} />
                  </a>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
