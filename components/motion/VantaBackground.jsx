'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * VantaBackground
 *
 * Renders an interactive 3D WebGL ambient background using Vanta.js & Three.js.
 * Supports:
 * - 'waves' (Ocean wave mesh with specular lighting and mouse wave perturbation)
 * - 'fog' (Atmospheric volumetric mist with luxury teal/emerald/gold light)
 * - 'net' (Constellation / network nodes with connecting beams)
 *
 * Gracefully respects prefers-reduced-motion and lack of WebGL support.
 */
export default function VantaBackground({
  effect = 'waves', // 'waves' | 'fog' | 'net'
  color = 0x082420, // Deep Bali Luxe ocean teal
  shininess = 35,
  waveHeight = 14,
  waveSpeed = 0.65,
  zoom = 0.95,
  highlightColor = 0x4a5568, // Luxury charcoal slate highlight
  midtoneColor = 0x242a35,   // Deep charcoal mist
  lowlightColor = 0x151820,  // Charcoal shadow
  baseColor = 0x0f1218,      // Obsidian dark charcoal base
  blurFactor = 0.65,
  speed = 1.0,
  className = '',
  style = {},
  interactive = true,
  opacity = 0.85,
  children,
}) {
  const containerRef = useRef(null);
  const vantaEffectRef = useRef(null);
  const [isSupported, setIsSupported] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    // Skip heavy Three.js/WebGL on reduced motion, small mobile screens, or data-saver mode
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobileViewport = window.innerWidth < 768;
    const saveData = Boolean(navigator.connection?.saveData);
    if (prefersReducedMotion || isMobileViewport || saveData) {
      setIsSupported(false);
      return;
    }

    let isMounted = true;
    let idleTimer = null;

    async function initVanta() {
      try {
        const THREE = await import('three');

        if (!containerRef.current || !isMounted) return;

        // Destroy any existing instance before initializing
        if (vantaEffectRef.current) {
          vantaEffectRef.current.destroy();
          vantaEffectRef.current = null;
        }

        if (effect === 'waves') {
          const mod = await import('vanta/dist/vanta.waves.min.js');
          const WAVES = mod.default?.default || mod.default;

          if (typeof WAVES === 'function' && containerRef.current && isMounted) {
            vantaEffectRef.current = WAVES({
              el: containerRef.current,
              THREE,
              mouseControls: interactive,
              touchControls: interactive,
              gyroControls: false,
              minHeight: 200.0,
              minWidth: 200.0,
              scale: 1.0,
              scaleMobile: 1.0,
              color,
              shininess,
              waveHeight,
              waveSpeed,
              zoom,
            });
          }
        } else if (effect === 'fog') {
          const mod = await import('vanta/dist/vanta.fog.min.js');
          const FOG = mod.default?.default || mod.default;

          if (typeof FOG === 'function' && containerRef.current && isMounted) {
            vantaEffectRef.current = FOG({
              el: containerRef.current,
              THREE,
              mouseControls: interactive,
              touchControls: interactive,
              gyroControls: false,
              minHeight: 200.0,
              minWidth: 200.0,
              highlightColor,
              midtoneColor,
              lowlightColor,
              baseColor,
              blurFactor,
              speed,
              zoom,
            });
          }
        } else if (effect === 'net') {
          const mod = await import('vanta/dist/vanta.net.min.js');
          const NET = mod.default?.default || mod.default;

          if (typeof NET === 'function' && containerRef.current && isMounted) {
            vantaEffectRef.current = NET({
              el: containerRef.current,
              THREE,
              mouseControls: interactive,
              touchControls: interactive,
              gyroControls: false,
              minHeight: 200.0,
              minWidth: 200.0,
              scale: 1.0,
              scaleMobile: 1.0,
              color: 0x2bb69a,
              backgroundColor: baseColor,
              points: 9.0,
              maxDistance: 22.0,
              spacing: 18.0,
            });
          }
        }
      } catch (err) {
        console.warn('Vanta initialization error (falling back gracefully):', err);
        if (isMounted) setIsSupported(false);
      }
    }

    initVanta();

    // Resize handler to ensure canvas stays in sync
    const handleResize = () => {
      if (vantaEffectRef.current && typeof vantaEffectRef.current.resize === 'function') {
        vantaEffectRef.current.resize();
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      isMounted = false;
      window.removeEventListener('resize', handleResize);
      if (vantaEffectRef.current && typeof vantaEffectRef.current.destroy === 'function') {
        try {
          vantaEffectRef.current.destroy();
        } catch {
          // ignore cleanup errors on fast unmount
        }
        vantaEffectRef.current = null;
      }
    };
  }, [effect, color, shininess, waveHeight, waveSpeed, zoom, highlightColor, midtoneColor, lowlightColor, baseColor, interactive]);

  return (
    <div
      ref={containerRef}
      className={`vanta-bg-container ${className}`}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        pointerEvents: interactive ? 'auto' : 'none',
        opacity,
        zIndex: 0,
        ...style,
      }}
      aria-hidden="true"
    >
      {children}
    </div>
  );
}
