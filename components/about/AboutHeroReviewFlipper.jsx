'use client';

import { useState, useEffect } from 'react';
import Image from '@/components/OptimizedImage';

const HERO_REVIEWS = [
  {
    id: 'r1',
    name: 'Jasper Harrison',
    time: '2 days ago',
    avatar: '/images/home/avatars/avatar-1.webp',
    text: 'Bali Luxe has completely transformed our villa management. Occupancy rates are consistently high, preventative maintenance is flawless, and monthly statements are crystal clear.',
  },
  {
    id: 'r2',
    name: 'Maurice Lurray',
    time: '2 days ago',
    initials: 'ML',
    initialsBg: '#e9d5ff',
    initialsColor: '#581c87',
    text: 'Exceptional service and communication. As an overseas owner, having a trusted on-ground hospitality team in Uluwatu gives us total peace of mind. Truly 5 stars.',
  },
  {
    id: 'r3',
    name: 'Sarah Smith',
    time: '5 days ago',
    avatar: '/images/home/avatars/avatar-2.webp',
    text: 'Our monthly stay at Palazzo Estate exceeded every expectation. Spotless arrival preparation, dedicated concierge support, and ultra-fast Starlink throughout.',
  },
  {
    id: 'r4',
    name: 'Marcus Vance',
    time: '1 week ago',
    avatar: '/images/home/avatars/avatar-3.webp',
    text: 'From marketing our villa to handling high-profile guests, their attention to detail is world-class. Our net rental yields have increased by 30% in just six months.',
  },
];

function GoogleIcon({ size = 18 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} style={{ display: 'inline-block', flexShrink: 0 }} aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
    </svg>
  );
}

function TrustpilotStarIcon({ size = 18 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} style={{ display: 'inline-block', flexShrink: 0 }} aria-hidden="true">
      <path fill="#00B67A" d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
    </svg>
  );
}

export default function AboutHeroReviewFlipper() {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_REVIEWS.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [isPaused]);

  const active = HERO_REVIEWS[index];

  return (
    <div
      className="about-hero-review-wrap"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="about-hero-flip-stage">
        <div key={active.id} className="about-hero-review-card">
          <div className="google-review-stars" style={{ marginBottom: '10px' }} aria-label="5 out of 5 stars">
            {[0, 1, 2, 3, 4].map((i) => (
              <svg key={i} viewBox="0 0 24 24" width={15} height={15} fill="#F59E0B" aria-hidden="true">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
            ))}
          </div>

          <p className="about-hero-review-text">{active.text}</p>

          <div className="google-review-footer" style={{ marginTop: '12px' }}>
            <div className="google-review-author-wrap">
              {active.avatar ? (
                <Image
                  src={active.avatar}
                  alt={active.name}
                  width={36}
                  height={36}
                  className="google-review-avatar-img"
                  style={{ width: '36px', height: '36px' }}
                />
              ) : (
                <div
                  className="google-review-initials-badge"
                  style={{
                    width: '36px',
                    height: '36px',
                    fontSize: '12px',
                    backgroundColor: active.initialsBg,
                    color: active.initialsColor,
                  }}
                >
                  {active.initials}
                </div>
              )}

              <div className="google-review-author-meta">
                <div className="google-review-author-name" style={{ fontSize: '13.5px' }}>{active.name}</div>
                <div className="google-review-author-date" style={{ fontSize: '11.5px' }}>{active.time}</div>
              </div>
            </div>

            <div className="google-review-g-badge">
              <GoogleIcon size={18} />
            </div>
          </div>
        </div>
      </div>

      {/* Google + Trustpilot Summary Line */}
      <div className="about-hero-review-summary">
        <span className="reviews-summary-item">
          <GoogleIcon size={17} />
          <span className="google-reviews-summary-text" style={{ fontSize: '13px' }}>
            <strong className="google-score">4.8</strong> From over <strong>50 Reviews</strong>
          </span>
        </span>
        <span className="reviews-summary-divider" aria-hidden="true" />
        <span className="reviews-summary-item trustpilot-summary-item">
          <span className="trustpilot-score-text" style={{ fontSize: '13px' }}>4.2/5</span>
          <TrustpilotStarIcon size={17} />
          <span className="trustpilot-brand-text" style={{ fontSize: '13px' }}>Trustpilot</span>
        </span>
      </div>
    </div>
  );
}
