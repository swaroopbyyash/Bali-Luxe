'use client';

import Image from '@/components/OptimizedImage';
import HorizontalCardSlider from '@/components/HorizontalCardSlider';

export default function AboutApproachSlider({ items = [] }) {
  return (
    <HorizontalCardSlider
      itemCount={items.length}
      prevLabel="Previous approach card"
      nextLabel="Next approach card"
      controlsLabel="Approach slider controls"
      revealGroup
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
    </HorizontalCardSlider>
  );
}
