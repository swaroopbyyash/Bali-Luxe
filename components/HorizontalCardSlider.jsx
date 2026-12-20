'use client';

export default function HorizontalCardSlider({
  children,
  trackClassName = '',
  revealGroup = false,
}) {
  return (
    <div
      className="about-approach-slider-wrap"
      {...(revealGroup ? { 'data-reveal': 'fade-up' } : {})}
    >
      <div className={`about-approach-slider-track ${trackClassName}`.trim()}>
        {children}
      </div>
    </div>
  );
}
