'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function HorizontalCardSlider({
  children,
  itemCount = 0,
  prevLabel = 'Previous card',
  nextLabel = 'Next card',
  controlsLabel = 'Horizontal card slider controls',
  revealGroup = false,
}) {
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
  }, [itemCount]);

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
        {...(revealGroup ? { 'data-reveal-group': true, 'data-stagger': '0.08' } : {})}
      >
        {children}
      </div>

      {isScrollable && (
        <div className="about-approach-slider-nav" aria-label={controlsLabel}>
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!canScrollLeft}
            className="services-villas-nav-circle"
            aria-label={prevLabel}
          >
            <ArrowLeft size={15} />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!canScrollRight}
            className="services-villas-nav-circle"
            aria-label={nextLabel}
          >
            <ArrowRight size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
