'use client';

import { useEffect, useRef } from 'react';
import OptimizedImage from '@/components/OptimizedImage';
import VantaBackground from '@/components/motion/VantaBackground';

export default function HomeHeroCrossfade() {
  const nightRef = useRef(null);

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const y = window.scrollY || window.pageYOffset || 0;
          // Smooth blend from day to night over the first gentle scroll (~140px)
          const rawProgress = Math.min(1, Math.max(0, y / 140));
          // Smooth cubic hermite easing (smoothstep) for a fluid cinematic blend
          const eased = rawProgress * rawProgress * (3 - 2 * rawProgress);

          if (nightRef.current) {
            nightRef.current.style.opacity = eased.toFixed(3);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="home-hero-bg-wrap" aria-hidden="true">
      {/* Day / Sunset Beach Image */}
      <OptimizedImage
        src="/images/home/hero-sunset-beach.webp"
        alt="Bali luxury ocean beach at sunset"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="home-hero-bg-img"
      />

      {/* Interactive 3D Vanta WebGL Ocean Waves Layer */}
      <VantaBackground
        effect="waves"
        color={0x06211d}
        shininess={42}
        waveHeight={13}
        waveSpeed={0.65}
        zoom={0.92}
        opacity={0.38}
        interactive={true}
        style={{
          mixBlendMode: 'screen',
          zIndex: 1,
        }}
      />

      {/* Night Beach Image (Cross-fades smoothly on scroll) */}
      <div
        ref={nightRef}
        className="home-hero-bg-night-layer"
        style={{
          opacity: 0,
          willChange: 'opacity',
          zIndex: 2,
        }}
      >
        <OptimizedImage
          src="/images/home/hero-night-beach.webp"
          alt="Bali luxury ocean beach at night"
          fill
          loading="lazy"
          sizes="100vw"
          className="home-hero-bg-img"
        />
      </div>
    </div>
  );
}
