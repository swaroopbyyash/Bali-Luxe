'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { favoritesStore } from '@/lib/favorites-store';

export default function SavedCounter({ isTransparent = false }) {
  const [count, setCount] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setCount(favoritesStore.getAll().length);
    setMounted(true);
    const unsub = favoritesStore.subscribe((list) => setCount(list.length));
    const onStorage = (e) => {
      if (e.key === 'bl_favorites') {
        try {
          const list = JSON.parse(e.newValue || '[]');
          setCount(list.length);
        } catch {}
      }
    };
    window.addEventListener('storage', onStorage);
    return () => {
      unsub();
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  if (!mounted || count === 0) return null;

  return (
    <Link
      href="/our-villas?saved=1"
      className="saved-pill"
      title="View your saved properties"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        background: isTransparent ? 'rgba(255, 255, 255, 0.16)' : 'rgba(15, 18, 24, 0.08)',
        color: isTransparent ? '#ffffff' : '#0f1218',
        border: isTransparent ? '1px solid rgba(255, 255, 255, 0.28)' : '1px solid rgba(15, 18, 24, 0.15)',
        padding: '5px 12px',
        borderRadius: '100px',
        fontSize: '11px',
        fontWeight: 500,
        letterSpacing: '0.5px',
        transition: 'all 0.3s ease',
        textDecoration: 'none',
      }}
    >
      <Heart
        size={12}
        fill={isTransparent ? '#ffffff' : '#0f1218'}
        color={isTransparent ? '#ffffff' : '#0f1218'}
      />
      <span>Saved ({count})</span>
    </Link>
  );
}
