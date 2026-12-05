'use client';

import { useEffect } from 'react';
import Image from '@/components/OptimizedImage';
import Link from 'next/link';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

export function AboutVillasSlider({ villas = [] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' }, [
    Autoplay({ delay: 5000, stopOnInteraction: true }),
  ]);

  useEffect(() => {
    if (!emblaApi) return;
    const select = () => {
      const selected = emblaApi.selectedScrollSnap();
      emblaApi.slideNodes().forEach((el, i) => {
        if (el) el.classList.toggle('active', i === selected);
      });
    };
    select();
    emblaApi.on('reInit', select);
    emblaApi.on('select', select);
    return () => {
      emblaApi.off('reInit', select);
      emblaApi.off('select', select);
    };
  }, [emblaApi]);

  // If villas empty, provide fallback curated cards
  const displayVillas = villas.length > 0 ? villas : [
    {
      slug: 'luxury-1br-villa',
      title: 'LUXURY 1BR VILLA',
      image: '/images/home/villa-1br.webp',
      beds: '1 BED',
      baths: 'EN-SUITE',
      feature: 'PRIVATE POOL',
      href: '/our-villas/luxury-1br-villa',
    },
    {
      slug: 'palazzo-estate',
      title: 'PALAZZO ESTATE',
      image: '/images/home/villa-palazzo.webp',
      beds: '3 BED',
      baths: 'EN-SUITE',
      feature: '14 SQ METERS',
      href: '/our-villas/palazzo-estate',
    },
    {
      slug: '2-bed-villa-rooftop-ocean-view-for-sale',
      title: '2-BED ROOFTOP VILLA',
      image: '/images/home/villa-rooftop.webp',
      beds: '2 BED',
      baths: 'EN-SUITE',
      feature: 'OCEAN VIEW',
      href: '/our-villas/2-bed-villa-rooftop-ocean-view-for-sale',
    },
  ];

  return (
    <div className="about-villas-slider-wrap">
      <div className="about-villas-slider-controls">
        <button
          type="button"
          onClick={() => emblaApi && emblaApi.prev()}
          aria-label="Previous villa"
          className="about-slider-nav-btn"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          onClick={() => emblaApi && emblaApi.next()}
          aria-label="Next villa"
          className="about-slider-nav-btn"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="about-villas-cards-row" ref={emblaRef}>
        <div className="about-villa-carousel__viewport">
          <div className="about-villa-carousel__container">
            {displayVillas.map((villa, idx) => (
              <div
                key={villa.slug || idx}
                className="about-villa-slide-card"
              >
                <div className="about-villa-slide-img-box">
                  <Image
                    src={villa.image}
                    alt={villa.title}
                    width={360}
                    height={260}
                    className="about-villa-slide-img"
                  />
                </div>
                <div className="about-villa-slide-content">
                  <h4 className="about-villa-slide-title">{villa.title}</h4>
                  <div className="about-villa-slide-specs">
                    <span>{villa.beds}</span>
                    <span>•</span>
                    <span>{villa.baths}</span>
                    <span>•</span>
                    <span>{villa.feature}</span>
                  </div>
                  <Link href={villa.href || `/our-villas/${villa.slug}`} className="about-villa-slide-btn">
                    <span>VIEW NOW</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
