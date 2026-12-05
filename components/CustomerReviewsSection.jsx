'use client';

import { useState, useEffect } from 'react';
import Image from '@/components/OptimizedImage';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

function GoogleIcon({ size = 18 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      style={{ display: 'inline-block', flexShrink: 0 }}
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      />
    </svg>
  );
}

function TrustpilotStarIcon({ size = 20 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      style={{ display: 'inline-block', flexShrink: 0 }}
      aria-hidden="true"
    >
      <path
        fill="#00b67a"
        d="M12 2l2.92 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.08-1.01L12 2z"
      />
    </svg>
  );
}

function StarRating({ count = 5 }) {
  return (
    <div className="google-review-stars" aria-label={`${count} out of 5 stars`}>
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="#f59e0b"
          stroke="#f59e0b"
          strokeWidth="1"
          style={{ marginRight: 2 }}
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export default function CustomerReviewsSection({
  className = '',
  title = 'See why we are top in Bali',
}) {
  const reviews = [
    {
      id: 'r1',
      name: 'Jasper Harrison',
      time: '2 days ago',
      avatar: '/images/home/avatars/avatar-1.webp',
      text: 'Bali Luxe has completely transformed our villa management. Occupancy rates are consistently high, preventative maintenance is flawless, and monthly statements are crystal clear.',
      stars: 5,
    },
    {
      id: 'r2',
      name: 'Maurice Lurray',
      time: '2 days ago',
      initials: 'ML',
      initialsBg: '#e9d5ff',
      initialsColor: '#581c87',
      text: 'Exceptional service and communication. As an overseas owner, having a trusted on-ground hospitality team in Uluwatu gives us total peace of mind. Truly 5 stars.',
      stars: 5,
    },
    {
      id: 'r3',
      name: 'Sarah Smith',
      time: '5 days ago',
      avatar: '/images/home/avatars/avatar-2.webp',
      text: 'Our monthly stay at Palazzo Estate exceeded every expectation. Spotless arrival preparation, dedicated concierge support, and ultra-fast Starlink throughout.',
      stars: 5,
    },
    {
      id: 'r4',
      name: 'Marcus Vance',
      time: '1 week ago',
      avatar: '/images/home/avatars/avatar-3.webp',
      text: 'From marketing our villa to handling high-profile guests, their attention to detail is world-class. Our net rental yields have increased by 30% in just six months.',
      stars: 5,
    },
    {
      id: 'r5',
      name: 'Elena Rostova',
      time: '2 weeks ago',
      initials: 'ER',
      initialsBg: '#ccfbf1',
      initialsColor: '#0f1218',
      text: 'Professional villa management at its finest. The team is proactive, transparent, and always goes the extra mile for both owners and guests in Bali.',
      stars: 5,
    },
    {
      id: 'r6',
      name: 'Ayu Pratama',
      time: '3 weeks ago',
      avatar: '/images/home/ayu-avatar.jpg',
      text: 'Their management approach is transparent and efficient. I have seen consistent occupancy and better revenue without daily involvement. A true partnership.',
      stars: 5,
    },
  ];

  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      align: 'start',
      skipSnaps: false,
    },
    [Autoplay({ delay: 2600, stopOnInteraction: false, stopOnMouseEnter: true })]
  );

  return (
    <section className={`google-reviews-section ${className}`}>
      {title ? (
        <div className="google-reviews-header">
          <h2 className="google-reviews-title">{title}</h2>
        </div>
      ) : null}
      <div className="google-reviews-carousel-outer">
        {/* Embla Viewport */}
        <div className="google-reviews-viewport" ref={emblaRef}>
          <div className="google-reviews-track">
            {reviews.map((r) => (
              <div key={r.id} className="google-review-slide">
                <div className="google-review-card">
                  {/* Top: 5 Stars */}
                  <StarRating count={r.stars} />

                  {/* Middle: Review Quote Text */}
                  <p className="google-review-text">{r.text}</p>

                  {/* Bottom: Author Info on Left, Google G on Right */}
                  <div className="google-review-footer">
                    <div className="google-review-author-wrap">
                      {r.avatar ? (
                        <Image
                          src={r.avatar}
                          alt={r.name}
                          width={42}
                          height={42}
                          className="google-review-avatar-img"
                        />
                      ) : (
                        <div
                          className="google-review-initials-badge"
                          style={{
                            backgroundColor: r.initialsBg || '#e9d5ff',
                            color: r.initialsColor || '#581c87',
                          }}
                        >
                          {r.initials}
                        </div>
                      )}

                      <div className="google-review-author-meta">
                        <div className="google-review-author-name">{r.name}</div>
                        <div className="google-review-author-date">{r.time}</div>
                      </div>
                    </div>

                    <div className="google-review-g-badge">
                      <GoogleIcon size={20} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Center Google + Trustpilot Rating Summary */}
      <div className="google-reviews-summary-badge">
        <span className="reviews-summary-item">
          <GoogleIcon size={20} />
          <span className="google-reviews-summary-text">
            <strong className="google-score">4.8</strong> From over <strong>50 Reviews</strong>
          </span>
        </span>
        <span className="reviews-summary-divider" aria-hidden="true" />
        <span className="reviews-summary-item trustpilot-summary-item">
          <span className="trustpilot-score-text">4.2/5</span>
          <TrustpilotStarIcon size={20} />
          <span className="trustpilot-brand-text">Trustpilot</span>
        </span>
      </div>
    </section>
  );
}
