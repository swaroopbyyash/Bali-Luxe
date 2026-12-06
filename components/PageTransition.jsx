'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export default function PageTransition({ children }) {
  const pathname = usePathname();
  const prevPathname = useRef(pathname);
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    if (prevPathname.current !== pathname) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      prevPathname.current = pathname;
      setIsNavigating(true);
      const timer = setTimeout(() => setIsNavigating(false), 400);
      return () => clearTimeout(timer);
    }
  }, [pathname]);

  // Keep initial SSR load at opacity: 1 so Chromium records LCP immediately;
  // only play the dissolve animation on client-side route transitions.
  return (
    <div className={`page-blend-wrapper${isNavigating ? ' is-navigating' : ''}`}>
      {children}
    </div>
  );
}
