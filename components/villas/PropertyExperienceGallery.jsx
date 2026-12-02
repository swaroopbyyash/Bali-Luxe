'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import ListingImage from '@/components/ListingImage';

export default function PropertyExperienceGallery({
  photos = [],
  title = 'Bali Luxe Villa',
  onOpenLightbox,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartXRef = useRef(0);
  const touchEndXRef = useRef(0);

  const total = photos.length;

  const handlePrev = useCallback(() => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePrev, handleNext]);

  // Touch Swipe Handlers for mobile/tablet
  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const deltaX = touchStartXRef.current - touchEndXRef.current;
    if (Math.abs(deltaX) > 45) {
      if (deltaX > 0) handleNext();
      else handlePrev();
    }
  };

  if (!photos || photos.length === 0) return null;

  const prevIndex = (currentIndex - 1 + total) % total;
  const nextIndex = (currentIndex + 1) % total;

  return (
    <section className="experience-gallery-section" aria-label="Property Experience Gallery">
      {/* Centered Experience Header */}
      <div className="experience-gallery-header">
        <h2 className="experience-gallery-title">THE EXPERIENCE</h2>
        <p className="experience-gallery-subtitle">
          DESIGNED FOR THOSE WHO SEEK MORE THAN A STAY.
        </p>
      </div>

      {/* 3-Panel Panoramic Gallery Stage */}
      <div
        className="experience-gallery-stage"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Left Chevron Button */}
        {total > 1 && (
          <button
            type="button"
            className="experience-chevron-btn experience-chevron-left"
            onClick={handlePrev}
            aria-label="Previous photo"
            title="Previous Photo"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
        )}

        {/* The 3 Panoramic Panels */}
        <div className="experience-panels-track">
          {/* Left Slice: Previous Photo */}
          <div
            className="experience-panel experience-panel-left"
            onClick={handlePrev}
            title="Click to view previous photo"
          >
            <ListingImage
              src={photos[prevIndex]}
              alt={`${title} - Previous Photo Preview`}
              width={900}
              height={600}
              crop={{ type: 'auto', source: true }}
              className="experience-panel-img"
            />
            <div className="experience-panel-overlay" />
          </div>

          {/* Center Main Panoramic Photo */}
          <div
            className="experience-panel experience-panel-center"
            onClick={() => onOpenLightbox && onOpenLightbox(currentIndex)}
            title="Click to expand fullscreen gallery"
          >
            <ListingImage
              src={photos[currentIndex]}
              alt={`${title} - Photo ${currentIndex + 1} of ${total}`}
              width={1600}
              height={1000}
              priority
              crop={{ type: 'auto', source: true }}
              className="experience-panel-img"
            />

            {/* Photo Counter Badge */}
            <div
              className="experience-counter-badge"
              onClick={(e) => {
                e.stopPropagation();
                onOpenLightbox && onOpenLightbox(currentIndex);
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
              <span>{currentIndex + 1} / {total}</span>
            </div>
          </div>

          {/* Right Slice: Next Photo */}
          <div
            className="experience-panel experience-panel-right"
            onClick={handleNext}
            title="Click to view next photo"
          >
            <ListingImage
              src={photos[nextIndex]}
              alt={`${title} - Next Photo Preview`}
              width={900}
              height={600}
              crop={{ type: 'auto', source: true }}
              className="experience-panel-img"
            />
            <div className="experience-panel-overlay" />
          </div>
        </div>

        {/* Right Chevron Button */}
        {total > 1 && (
          <button
            type="button"
            className="experience-chevron-btn experience-chevron-right"
            onClick={handleNext}
            aria-label="Next photo"
            title="Next Photo"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        )}
      </div>

      {/* Pagination Dots Track */}
      {total > 1 && (
        <div className="experience-dots-track" role="tablist" aria-label="Photo pagination dots">
          {photos.map((_, idx) => (
            <button
              key={idx}
              type="button"
              className={`experience-dot ${idx === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to photo ${idx + 1}`}
              title={`Photo ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
