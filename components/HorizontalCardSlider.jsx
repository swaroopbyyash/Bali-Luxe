'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function HorizontalCardSlider({
  children,
  itemCount = 0,
  trackClassName = '',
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
    const el = trackRef.current;
    const ro = typeof ResizeObserver !== 'undefined' && el
      ? new ResizeObserver(updateScrollState)
      : null;
    if (ro && el) ro.observe(el);
    window.addEventListener('resize', updateScrollState);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', updateScrollState);
    };
  }, [itemCount]);

  const scrollByCard = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild;
    const gap = parseFloat(window.getComputedStyle(el).columnGap || window.getComputedStyle(el).gap || '18') || 0;
    const step = firstCard ? firstCard.getBoundingClientRect().width + gap : 300;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <div
      className="about-approach-slider-wrap"
      {...(revealGroup ? { 'data-reveal': 'fade-up' } : {})}
    >
      <div
        ref={trackRef}
        onScroll={updateScrollState}
        className={`about-approach-slider-track ${trackClassName}`.trim()}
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
