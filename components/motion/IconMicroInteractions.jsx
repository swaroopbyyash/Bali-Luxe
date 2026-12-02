'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * IconMicroInteractions
 *
 * Applies a brief, natural soft-reveal animation to icons across all pages
 * as they enter the viewport (using IntersectionObserver with a gentle stagger),
 * respecting prefers-reduced-motion.
 */
export default function IconMicroInteractions() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const icons = Array.from(
      document.querySelectorAll('main svg, footer svg, .admin-shell svg, .services-pill-icon, .about-approach-subtle-icon')
    );
    if (!icons.length) return;

    const vh = window.innerHeight || 800;
    const observer = new IntersectionObserver(
      (entries) => {
        let batchIdx = 0;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          if (el.dataset.iconRevealed === '1') {
            observer.unobserve(el);
            return;
          }
          el.dataset.iconRevealed = '1';
          const delay = Math.min(batchIdx * 45, 220);
          batchIdx += 1;

          el.style.transition = `transform 480ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, opacity 420ms ease ${delay}ms`;
          requestAnimationFrame(() => {
            el.classList.add('icon-soft-revealed');
          });
          observer.unobserve(el);
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -24px 0px' }
    );

    icons.forEach((el) => {
      if (el.dataset.iconRevealed === '1') return;
      // Do not hide above-the-fold icons so initial FCP/LCP stays instant
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.9) {
        el.dataset.iconRevealed = '1';
        return;
      }
      el.classList.add('icon-soft-pending');
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
