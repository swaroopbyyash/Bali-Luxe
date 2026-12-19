'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function HomeSalesShowcase() {
  return (
    <section className="home-section-white" style={{ paddingBottom: '28px' }}>
      <div className="home-wrap">
        <div className="home-sales-showcase-header" style={{ marginBottom: 0 }} data-reveal>
          <div className="home-sales-showcase-copy">
            <div className="home-sales-subtitle">PROPERTIES FOR SALE · FIND YOUR DREAM HOME IN BALI</div>
            <h2 className="home-sales-title">REAL ESTATE SALES</h2>
            <p className="home-sales-p" style={{ marginBottom: '10px' }}>
              Explore a carefully curated collection of villas, residences, and investment opportunities across Bali&apos;s most sought-after locations — guided with transparent advice and end-to-end support.
            </p>
            <div className="home-sales-categories" style={{ marginBottom: 0 }}>
              Villas · Commercial Spaces · Land · Resale Properties
            </div>
          </div>

          <div className="home-sales-showcase-cta">
            <Link href="/villas-for-sale" className="home-pillar-cta-btn">
              <span>EXPLORE PROPERTIES</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
