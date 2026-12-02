'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Reveal — scroll-driven entrance, stagger reveals, parallax, and animated counters
 * across sections.
 *
 * Markup conventions:
 *   - `data-reveal`: Fades & slides in ('fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'scale' | 'blur')
 *   - `data-reveal-group`: Container whose `[data-reveal]` children stagger together
 *   - `data-parallax="0.15"`: Subtle parallax scroll offset via ScrollTrigger scrub
 *   - `data-counter="100"`: Animates number counting up from 0 to target value on scroll into view
 */
export default function Reveal({ children, ...rest }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const scope = rootRef.current;
    if (!scope) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // 1. Standalone reveals: animate each on its own scroll position
      const standaloneItems = scope.querySelectorAll('[data-reveal]');
      gsap.utils.toArray(standaloneItems).forEach((el) => {
        if (el.closest('[data-reveal-group]')) return; // handled by group stagger

        const type = el.getAttribute('data-reveal') || 'fade-up';
        let initialVars = { opacity: 0, duration: 0.85, ease: 'power3.out' };

        switch (type) {
          case 'fade-down':
            initialVars.y = -28;
            break;
          case 'fade-left':
            initialVars.x = -36;
            break;
          case 'fade-right':
            initialVars.x = 36;
            break;
          case 'scale':
            initialVars.scale = 0.94;
            break;
          case 'blur':
            initialVars.filter = 'blur(12px)';
            initialVars.y = 16;
            break;
          case 'fade-up':
          default:
            initialVars.y = 28;
            break;
        }

        gsap.from(el, {
          ...initialVars,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        });
      });

      // 2. Grouped reveals: stagger children when their container enters
      const groups = scope.querySelectorAll('[data-reveal-group]');
      gsap.utils.toArray(groups).forEach((group) => {
        const items = group.querySelectorAll('[data-reveal]');
        if (!items.length) return;

        const staggerTime = parseFloat(group.getAttribute('data-stagger') || '0.12');

        gsap.from(items, {
          opacity: 0,
          y: 26,
          scale: 0.98,
          duration: 0.8,
          ease: 'power3.out',
          stagger: staggerTime,
          scrollTrigger: {
            trigger: group,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        });
      });

      // 3. Parallax elements: scrubbed scroll movement
      const parallaxItems = scope.querySelectorAll('[data-parallax]');
      gsap.utils.toArray(parallaxItems).forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-parallax') || '0.15');
        const yOffset = speed * 120;

        gsap.fromTo(
          el,
          { y: -yOffset },
          {
            y: yOffset,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      });

      // 4. Animated counters: smoothly count up numbers from 0
      const counterItems = scope.querySelectorAll('[data-counter]');
      gsap.utils.toArray(counterItems).forEach((el) => {
        const targetValue = parseFloat(el.getAttribute('data-counter') || '0');
        const suffix = el.getAttribute('data-counter-suffix') || '';
        const prefix = el.getAttribute('data-counter-prefix') || '';
        const decimals = parseInt(el.getAttribute('data-counter-decimals') || '0', 10);

        const counterObj = { val: 0 };

        gsap.to(counterObj, {
          val: targetValue,
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
          onUpdate: () => {
            el.textContent = `${prefix}${counterObj.val.toFixed(decimals)}${suffix}`;
          },
        });
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef} {...rest}>
      {children}
    </div>
  );
}
