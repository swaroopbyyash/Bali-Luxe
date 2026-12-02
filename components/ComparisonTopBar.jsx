'use client';

import Link from 'next/link';
import { ArrowLeftRight, Sparkles } from 'lucide-react';

export default function ComparisonTopBar({
  currentLabel = 'New Design (2026)',
  altLabel = 'Current Classic Page',
  altHref = '/about-us',
  isNew = true,
}) {
  return (
    <aside
      className="comparison-floating-pill"
      aria-label="Design comparison toggle"
      style={{
        position: 'fixed',
        bottom: '24px',
        left: '24px',
        zIndex: 90,
        background: '#0f1218',
        color: '#ffffff',
        padding: '8px 14px',
        borderRadius: '100px',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '10px',
        fontSize: '11px',
        backdropFilter: 'blur(10px)',
      }}
    >
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '4px',
          background: isNew ? 'rgba(74, 222, 128, 0.2)' : 'rgba(255, 255, 255, 0.15)',
          color: isNew ? '#86efac' : '#ffffff',
          padding: '2px 8px',
          borderRadius: '100px',
          fontWeight: 600,
          fontSize: '9px',
          letterSpacing: '0.8px',
          textTransform: 'uppercase',
        }}
      >
        {isNew ? <Sparkles size={10} /> : null}
        {isNew ? 'New' : 'Classic'}
      </span>

      <span style={{ opacity: 0.85, whiteSpace: 'nowrap' }}>
        {currentLabel}
      </span>

      <Link
        href={altHref}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '5px',
          color: '#ffffff',
          textDecoration: 'none',
          background: 'rgba(255, 255, 255, 0.18)',
          padding: '4px 10px',
          borderRadius: '100px',
          fontSize: '10px',
          fontWeight: 600,
          letterSpacing: '0.5px',
          transition: 'background 0.2s ease',
          whiteSpace: 'nowrap',
        }}
      >
        <ArrowLeftRight size={11} />
        <span>{altLabel}</span>
      </Link>
    </aside>
  );
}
