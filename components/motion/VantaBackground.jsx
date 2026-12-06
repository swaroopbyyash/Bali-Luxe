'use client';

import { useEffect, useRef, useState } from 'react';

function isSoftwareWebGL() {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (ext) {
      const renderer = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '');
      if (/swiftshader|llvmpipe|software|basic render/i.test(renderer)) {
        return true;
      }
    }
    return false;
  } catch {
    return true;
  }
}

/**
 * VantaBackground
 *
 * Renders an interactive 3D WebGL ambient background using Vanta.js & Three.js.
 * - Skips on reduced-motion, mobile viewports, data-saver, and software WebGL renderers.
 * - Defers Three.js bundle download & WebGL context creation until the user's first
 *   interaction (pointer/wheel/scroll/key) AND until approaching the viewport.
 * - Pauses its RAF loop whenever scrolled off-screen or when the tab is hidden,
 *   and caps render cadence at ~30fps for smooth motion with minimal CPU/GPU draw.
 */
export default function VantaBackground({
  effect = 'waves', // 'waves' | 'fog' | 'net'
  color = 0x082420,
  shininess = 35,
  waveHeight = 14,
  waveSpeed = 0.65,
  zoom = 0.95,
  highlightColor = 0x4a5568,
  midtoneColor = 0x242a35,
  lowlightColor = 0x151820,
  baseColor = 0x0f1218,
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
  const isVisibleRef = useRef(false);
  const isPausedRef = useRef(true);
  const [hasEntered, setHasEntered] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const syncPlayback = () => {
    const instance = vantaEffectRef.current;
    if (!instance) return;
    const shouldPlay = isVisibleRef.current && !document.hidden;

    if (shouldPlay && isPausedRef.current) {
      isPausedRef.current = false;
      if (!instance.req && typeof instance.animationLoop === 'function') {
        instance.req = window.requestAnimationFrame(instance.animationLoop);
      }
    } else if (!shouldPlay && !isPausedRef.current) {
      isPausedRef.current = true;
      if (instance.req) {
        window.cancelAnimationFrame(instance.req);
        instance.req = null;
      }
    }
  };

  // Defer heavy WebGL bundle until first real user interaction
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobileViewport = window.innerWidth < 768;
    const saveData = Boolean(navigator.connection?.saveData);
    if (prefersReducedMotion || isMobileViewport || saveData || isSoftwareWebGL()) return;

    const unlock = () => setHasInteracted(true);
    const events = ['pointerdown', 'pointermove', 'wheel', 'touchstart', 'keydown', 'scroll'];
    events.forEach((ev) => window.addEventListener(ev, unlock, { passive: true, once: true }));

    return () => {
      events.forEach((ev) => window.removeEventListener(ev, unlock));
    };
  }, []);

  // Observe viewport & tab visibility
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobileViewport = window.innerWidth < 768;
    const saveData = Boolean(navigator.connection?.saveData);
    if (prefersReducedMotion || isMobileViewport || saveData) return;

    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          setHasEntered(true);
        }
        syncPlayback();
      },
      { rootMargin: '200px 0px' }
    );

    observer.observe(el);

    const handleVisibilityChange = () => syncPlayback();
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  useEffect(() => {
    if (!hasEntered || !hasInteracted || typeof window === 'undefined') return;

    let isMounted = true;

    async function initVanta() {
      try {
        const THREE = await import('three');
        if (!containerRef.current || !isMounted) return;

        if (vantaEffectRef.current) {
          vantaEffectRef.current.destroy();
          vantaEffectRef.current = null;
        }

        let instance = null;

        if (effect === 'waves') {
          const mod = await import('vanta/dist/vanta.waves.min.js');
          const WAVES = mod.default?.default || mod.default;
          if (typeof WAVES === 'function' && containerRef.current && isMounted) {
            instance = WAVES({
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
            instance = FOG({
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
            instance = NET({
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

        if (instance && isMounted) {
          // Cap render cadence at ~30fps and honor off-screen/hidden pausing
          const originalLoop = instance.animationLoop.bind(instance);
          let lastFrameTime = 0;
          instance.animationLoop = (now = performance.now()) => {
            if (isPausedRef.current) {
              instance.req = null;
              return;
            }
            if (now - lastFrameTime < 32) {
              instance.req = window.requestAnimationFrame(instance.animationLoop);
              return;
            }
            lastFrameTime = now;
            originalLoop();
          };
          vantaEffectRef.current = instance;
          isPausedRef.current = false;
          syncPlayback();
        } else if (instance) {
          instance.destroy();
        }
      } catch (err) {
        console.warn('Vanta initialization error (falling back gracefully):', err);
      }
    }

    initVanta();

    const handleResize = () => {
      if (vantaEffectRef.current && typeof vantaEffectRef.current.resize === 'function') {
        vantaEffectRef.current.resize();
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      isMounted = false;
      isPausedRef.current = true;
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
  }, [hasEntered, hasInteracted, effect, color, shininess, waveHeight, waveSpeed, zoom, highlightColor, midtoneColor, lowlightColor, baseColor, blurFactor, speed, interactive]);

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
