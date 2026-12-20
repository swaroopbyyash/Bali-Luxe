'use client';

import { useEffect, useRef, useState } from 'react';
import Image from '@/components/OptimizedImage';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function AboutApproachSlider({ items = [] }) {
  const trackRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [isScrollable, setIsScrollable] = useState(false);

  const updateScrollState = () => {
    const el = trackRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    const overflow = scrollWidth > clientWidth + 8;
    setIsScrollable(overflow);
    setCanScrollLeft(scrollLeft > 8);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 8);
  };

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [items.length]);

  const scrollByCard = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector('.about-approach-slide');
    const step = firstCard ? firstCard.getBoundingClientRect().width + 18 : 300;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <div className="about-approach-slider-wrap">
      <div
        ref={trackRef}
        onScroll={updateScrollState}
        className="about-approach-slider-track"
        data-reveal-group
        data-stagger="0.08"
      >
        {items.map((item) => (
          <div
            key={item.title}
            className="services-who-card about-approach-card about-approach-slide"
            data-reveal
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 640px) 78vw, (max-width: 1024px) 44vw, 25vw"
              className="services-who-img"
            />
            <div className="services-who-gradient" aria-hidden="true" />
            <Image
              src={item.icon}
              alt=""
              width={26}
              height={26}
              aria-hidden="true"
              loading="lazy"
              className="about-approach-subtle-icon"
            />
            <div className="about-approach-content">
              <h3 className="services-who-title">{item.title}</h3>
              <p className="about-approach-desc">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {isScrollable && (
        <div className="about-approach-slider-nav" aria-label="Approach slider controls">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!canScrollLeft}
            className="services-villas-nav-circle"
            aria-label="Previous approach card"
          >
            <ArrowLeft size={15} />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!canScrollRight}
            className="services-villas-nav-circle"
            aria-label="Next approach card"
          >
            <ArrowRight size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
