'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

export default function PageTransition({ children }) {
  const pathname = usePathname();
  const prevPathname = useRef(pathname);

  useEffect(() => {
    if (prevPathname.current !== pathname) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      prevPathname.current = pathname;
    }
  }, [pathname]);

  // Keep a stable wrapper key so React reconciles route segments in place
  // instead of unmounting and remounting the entire <main> tree on navigation.
  return (
    <div className="page-blend-wrapper">
      {children}
    </div>
  );
}
