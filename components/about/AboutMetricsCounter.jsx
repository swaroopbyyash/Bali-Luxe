'use client';

import { useState, useEffect, useRef } from 'react';

const METRICS = [
  {
    id: 'yield',
    prefix: 'IDR ',
    target: 30,
    suffix: 'M+',
    label: 'AVERAGE MONTHLY YIELD',
  },
  {
    id: 'integrity',
    prefix: '',
    target: 100,
    suffix: '%',
    label: 'OPERATIONAL TRANSPARENCY',
  },
  {
    id: 'hospitality',
    prefix: '',
    target: 24,
    suffix: '/7',
    label: 'DEDICATED CONCIERGE',
  },
];

export default function AboutMetricsCounter() {
  const rootRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState(METRICS.map((m) => m.target));

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 1100;
          const start = performance.now();

          const tick = (now) => {
            const elapsed = Math.min(1, (now - start) / duration);
            // Smooth cubic ease-out
            const eased = 1 - Math.pow(1 - elapsed, 3);
            setCounts(METRICS.map((m) => Math.round(m.target * eased)));
            if (elapsed < 1) {
              requestAnimationFrame(tick);
            }
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <div ref={rootRef} className="about-open-metrics-grid">
      {METRICS.map((item, idx) => (
        <div key={item.id} className="about-open-metric-item">
          <div className="about-open-metric-val-wrap">
            <span className="about-open-metric-num">
              {item.prefix}
              {counts[idx]}
              {item.suffix}
            </span>
          </div>
          <div className="about-open-metric-label">{item.label}</div>
        </div>
      ))}
    </div>
  );
}
