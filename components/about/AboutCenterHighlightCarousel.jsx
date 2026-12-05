'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from '@/components/OptimizedImage';
import Link from 'next/link';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { ChevronLeft, ChevronRight, ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import Magnetic from '@/components/motion/Magnetic';

const CURATED_VILLAS = [
  {
    slug: 'luxury-1br-villa',
    title: 'Luxury 1 Bedroom Villa',
    location: 'Uluwatu, Bali',
    price: 'IDR 25M /mo',
    tagline: 'Private pool villa with ocean views and tropical gardens',
    tags: ['Private Pool', 'Ocean View', '1 Bed'],
    image: '/images/home/villa-1br.webp',
    href: '/our-villas/luxury-1br-villa',
  },
  {
    slug: 'palazzo-estate',
    title: 'Palazzo Estate',
    location: 'Canggu, Bali',
    price: 'IDR 32M /mo',
    tagline: 'Family compound estate with private lush garden oasis',
    tags: ['Compound', 'Private Garden', '5 Beds'],
    image: '/images/home/villa-palazzo.webp',
    href: '/our-villas/palazzo-estate',
  },
  {
    slug: 'cliffside-sanctuary',
    title: 'The Cliffside Sanctuary',
    location: 'Uluwatu Cliffs, Bali',
    price: 'IDR 45M /mo',
    tagline: 'Front-row panoramic sunset retreat with cliff edge infinity pool',
    tags: ['Infinity Pool', 'Sunset Views', 'Staffed'],
    image: '/images/home/villa-management-pool-clean.webp',
    href: '/our-villas/luxury-1br-villa',
  },
  {
    slug: '2-bed-rooftop-villa',
    title: '2-Bed Rooftop Ocean Villa',
    location: 'Bingin, Bali',
    price: 'IDR 28M /mo',
    tagline: 'Modern cliff architecture with private panoramic rooftop lounge',
    tags: ['Rooftop Terrace', 'Sunset Lounge', '2 Beds'],
    image: '/images/home/villa-rooftop.webp',
    href: '/villas-for-sale/2-bed-villa-rooftop-ocean-view-for-sale',
  },
  {
    slug: 'tropical-garden-estate',
    title: 'Tropical Garden Estate',
    location: 'Ubud, Bali',
    price: 'IDR 38M /mo',
    tagline: 'Disciplined sanctuary designed for mindful living and tranquility',
    tags: ['Valley View', 'Private Spa', '4 Beds'],
    image: '/images/home/villa-rentals-compound-clean.webp',
    href: '/our-villas/palazzo-estate',
  },
];

export default function AboutCenterHighlightCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'start',
      skipSnaps: false,
    },
    [
      Autoplay({ delay: 4500, stopOnInteraction: false, stopOnMouseEnter: true }),
    ]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.prev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.next();
  }, [emblaApi]);

  return (
    <div className="about-dark-carousel-card">
      {/* Top Header Row with Title on Left & Navigation Arrows on Right (Reference: Image 2 & Image 3) */}
      <div className="about-dark-carousel-top-row">
        <div className="about-dark-carousel-heading-wrap">
          <div className="about-pill-badge about-pill-badge-dark">
            <Sparkles size={11} />
            <span>OUR VILLAS</span>
          </div>
          <h2 className="about-dark-carousel-title">
            DISCOVER <span style={{ fontStyle: 'italic', fontWeight: 300 }}>OUR CURATED</span> COLLECTION
          </h2>
          <p className="about-dark-carousel-sub">
            A CURATED COLLECTION OF WELL-MANAGED VILLAS ACROSS BALI&apos;S MOST SOUGHT-AFTER LOCATIONS
          </p>
        </div>

        <div className="about-dark-carousel-nav-arrows">
          <button
            type="button"
            onClick={scrollPrev}
            aria-label="Previous villa"
            className="about-dark-nav-arrow-btn"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={scrollNext}
            aria-label="Next villa"
            className="about-dark-nav-arrow-btn"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Embla Track Viewport */}
      <div className="about-dark-carousel-viewport" ref={emblaRef}>
        <div className="about-dark-carousel-container">
          {CURATED_VILLAS.map((villa, idx) => {
            const isActive = idx === selectedIndex;
            return (
              <div
                key={villa.slug}
                className={`about-dark-carousel-slide ${isActive ? 'is-active' : ''}`}
              >
                <div className="about-dark-slide-card">
                  {/* Photo */}
                  <Image
                    src={villa.image}
                    alt={villa.title}
                    fill
                    sizes="(max-width: 768px) 85vw, 340px"
                    className="about-dark-slide-img"
                    priority={idx === 0}
                  />

                  {/* Gradient Shadow Overlay */}
                  <div className="about-dark-slide-overlay" />

                  {/* Top Location & Price Chips */}
                  <div className="about-dark-slide-top-chips">
                    <span className="about-dark-chip location">{villa.location}</span>
                    <span className="about-dark-chip price">{villa.price}</span>
                  </div>

                  {/* Bottom Information Block */}
                  <div className="about-dark-slide-info">
                    <h3 className="about-dark-slide-title">{villa.title}</h3>
                    <p className="about-dark-slide-tagline">{villa.tagline}</p>

                    <div className="about-dark-slide-tags">
                      {villa.tags.map((tag) => (
                        <span key={tag} className="about-dark-tag-item">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={villa.href}
                      className="about-dark-slide-explore-btn"
                      aria-label={`Explore ${villa.title}`}
                    >
                      <span>Explore</span>
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Action Footer */}
      <div className="about-dark-carousel-footer">
        <Link href="/our-villas" className="about-dark-footer-view-all">
          <span>EXPLORE ALL CURATED VILLAS</span>
          <span className="about-dark-circle-arrow">
            <ArrowRight size={13} />
          </span>
        </Link>
      </div>
    </div>
  );
}
