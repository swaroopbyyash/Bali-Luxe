'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function BlogsPageRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/admin?tab=blogs');
  }, [router]);

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', color: '#64748b' }}>
      Redirecting to Journal Manager...
    </div>
  );
}
