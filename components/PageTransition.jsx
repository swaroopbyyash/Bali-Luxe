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

  return (
    <div key={pathname} className="page-blend-wrapper">
      {children}
    </div>
  );
}
