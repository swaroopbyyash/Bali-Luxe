'use client';

import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import { favoritesStore } from '@/lib/favorites-store';

// Heart toggle. Browser-only (localStorage) — does NOT call any API.
export default function LikeButton({ slug, compact = false }) {
  const [liked, setLiked] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setLiked(favoritesStore.has(slug));
    setMounted(true);
    const unsub = favoritesStore.subscribe((list) => setLiked(list.includes(slug)));
    // Cross-tab sync (localStorage fires 'storage' on other tabs).
    const onStorage = (e) => {
      if (e.key !== 'bl_favorites') return;
      setMounted(true);
      setLiked(JSON.parse(e.newValue || '[]').includes(slug));
    };
    window.addEventListener('storage', onStorage);
    return () => {
      unsub();
      window.removeEventListener('storage', onStorage);
    };
  }, [slug]);

  if (!mounted) {
    // Avoid hydration mismatch — reserve the space, show nothing until client.
    return <span style={{ width: compact ? '32px' : '40px', height: compact ? '32px' : '40px', display: 'inline-block' }} />;
  }

  const size = compact ? 18 : 22;

  return (
    <button
      type="button"
      aria-label={liked ? 'Remove from favourites' : 'Save to favourites'}
      aria-pressed={liked}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setLiked(favoritesStore.toggle(slug).includes(slug));
      }}
      title={liked ? 'Remove from favourites' : 'Save this property'}
      style={{
        width: compact ? 32 : 40,
        height: compact ? 32 : 40,
        borderRadius: '50%',
        border: '1px solid ' + (liked ? 'rgba(217,119,6,.5)' : 'var(--line)'),
        background: liked ? 'rgba(217,119,6,.12)' : 'rgba(255,255,255,.9)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        padding: 0,
        transition: 'border-color .2s ease, background-color .2s ease',
        boxShadow: compact ? '0 2px 8px rgba(0,0,0,.25)' : 'none',
        backdropFilter: 'blur(4px)',
      }}
    >
      <Heart size={size} style={{ color: liked ? 'var(--accent)' : 'var(--muted)', fill: liked ? 'var(--accent)' : 'none', transition: 'color .2s ease, fill .2s ease' }} />
    </button>
  );
}
