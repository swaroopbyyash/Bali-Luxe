'use client';

import Image from '@/components/OptimizedImage';
import HorizontalCardSlider from '@/components/HorizontalCardSlider';

const AUDIENCES = [
  {
    id: 1,
    title: 'Private Villa Owners',
    image: '/images/services/who-private-villa-owners.webp',
  },
  {
    id: 2,
    title: 'Hands-Off Villa Owners',
    image: '/images/services/who-hands-off-poolside.webp',
  },
  {
    id: 3,
    title: 'Owners Living Overseas',
    image: '/images/services/who-hands-off-owners.webp',
  },
  {
    id: 4,
    title: 'Long-Term Asset Holders',
    image: '/images/services/who-long-term-holders.webp',
  },
];

export default function ServicesHotspots() {
  return (
    <div className="services-who-wrap">
      <div className="about-new-center-header" style={{ marginBottom: '36px' }}>
        <h2 className="about-new-teal-heading">WHO OUR SERVICES ARE FOR</h2>
      </div>

      <HorizontalCardSlider
        itemCount={AUDIENCES.length}
        prevLabel="Previous audience card"
        nextLabel="Next audience card"
        controlsLabel="Audience slider controls"
      >
        {AUDIENCES.map((item) => (
          <div key={item.id} className="services-who-card about-approach-slide">
            <Image
              src={item.image}
              alt={item.title}
              width={420}
              height={560}
              className="services-who-img"
            />
            <div className="services-who-gradient" aria-hidden="true" />
            <h3 className="services-who-title">{item.title}</h3>
          </div>
        ))}
      </HorizontalCardSlider>
    </div>
  );
}
