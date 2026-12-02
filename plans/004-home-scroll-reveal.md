# Plan 004 — Home page: gentle staggered scroll-reveal (no new deps)

- Severity: MEDIUM (Missed opportunity — highest-delight addition)
- Effort: M
- Commit at planning: 4444e8d
- Status: OPEN
- Dependency: apply **after** plan 003 (003's reduced-motion block must coexist; 004's reveal CSS
  is itself reduced-motion-gated, so order 004 after 003 but keep both blocks).

## Problem
Every home section currently appears statically — the whole page is "on" at once. A restrained
fade-up-on-enter (opacity + small translateY, slow-out, lightly staggered) is the single most
perceptible life-giving addition and matches the calm Apple-style references. No motion library is
available, so use plain CSS transitions + a single `IntersectionObserver`-driven client component.

## Design (read this before editing)
- **Reveal unit:** elements carrying `data-reveal`. Default state (only when the user has NOT opted
  out of motion): `opacity: 0; transform: translateY(20px)`. In state: `.is-in` → `opacity:1;
  transform:none`, transitioned with the site's slow-out curve.
- **Reduced motion is handled purely in CSS** by gating the hidden state behind
  `@media (prefers-reduced-motion: no-preference)`. Users with reduced motion never see a hidden
  state — their content is always visible. No JS branching needed for it.
- **Stagger:** per-element `--reveal-delay` custom property (set inline as
  `style={{ ['--reveal-delay']: '80ms' }}` — React supports CSS vars in `style`). Grid children get
  increasing delays; single blocks get `0`.
- **JS fallback:** if `IntersectionObserver` is missing, immediately mark everything `.is-in`
  (content must never stay hidden).

## Step 1 — new client component `components/ScrollReveal.jsx`
```jsx
'use client';

import { useEffect } from 'react';

// Observes every [data-reveal] element in the document and adds .is-in when it scrolls into
// view. No-op for prefers-reduced-motion users (CSS never hides them) and for missing
// IntersectionObserver (marks everything .is-in so content is never stuck hidden).
export default function ScrollReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!els.length) return;

    if (typeof IntersectionObserver === 'undefined') {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
```

## Step 2 — append to `app/globals.css` (after the reduced-motion block from plan 003)
```css
/* Scroll reveal (home) — hidden state only for users WITHOUT reduced-motion */
@media (prefers-reduced-motion: no-preference) {
  [data-reveal] {
    opacity: 0;
    transform: translateY(20px);
    transition:
      opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1),
      transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
    transition-delay: var(--reveal-delay, 0ms);
  }

  [data-reveal].is-in {
    opacity: 1;
    transform: none;
  }
}
```
Exact target values:
- hidden offset: `translateY(20px)` (subtle, not a big slide)
- duration: `0.7s`
- ease: `cubic-bezier(0.22, 1, 0.36, 1)` (matches the pill/card slow-out)
- stagger step between adjacent grid items: `80ms`

## Step 3 — wire it into `app/page.jsx`
1. Add import: `import ScrollReveal from '@/components/ScrollReveal';`
2. Render `<ScrollReveal />` exactly once, at the top of the returned fragment
   (right after the opening `<div>`).
3. `MediaCard` — add an optional `revealDelay = 0` prop; on the card root `<Link>` add
   `data-reveal` and `style={{ ['--reveal-delay']: `${revealDelay}ms` }}`. Pass
   `revealDelay={i * 80}` from the two grids.
4. Add `data-reveal` to these blocks (each a single `data-reveal`, delay 0 unless noted):
   - **Hero:** the inner `<div style={{ color: '#fff', ... }}>` (the hero copy container).
   - **Our Villas:** the header row `<div ... marginBottom: '44px' ...>` AND the grid `<div ...
     gridTemplateColumns: 'repeat(3,1fr)' ...>` (stagger its 3 cards via `revealDelay`).
   - **About Us:** the left text column and the right image-frame `<div>`.
   - **Management & Rentals:** the centered header div and the 4-item grid (stagger 0/80/160/240).
   - **Founder:** the image-frame div and the text column.
   - **Sales:** the header row and the grid (stagger the cards).
   - **Quick Contact:** the centered block `<div style={{ maxWidth: '560px', ... }}>`.
   - **Reviews:** each `<figure>`.
   - **Why Choose Us:** the header block and the 4-item grid (stagger).
   - **Subscribe:** the centered `<div style={{ maxWidth: '620px', ... }}>`.
   Keep the reveal on the *block* level, not inside cards (the card image already animates on
   hover — don't double-animate).

## Scope boundary
Only `app/page.jsx`, `components/ScrollReveal.jsx` (new), and two CSS additions in
`app/globals.css`. Do not touch the shared layout header, admin pages, or other routes.

## Verification (feel-check — the drift/stagger feel can't be judged from code alone)
1. `npm run dev`, open `/`, hard reload so you start above the fold.
2. Scroll slowly: sections fade up gently as they enter; grid items within a section cascade by
   ~80ms (watch the "Our Villas" and "Why Choose Us" grids in slow-mo — Chrome Rendering → 0.5×).
3. No element ever stays invisible: scroll to the very bottom fast; everything is in.
4. DevTools emulate `prefers-reduced-motion: reduce`: sections are fully visible, no motion, no
   hidden-then-shown flash.
5. DevTools disable JS (Settings → "Disable JavaScript") and reload: content is visible (the
   media query still hides it, but the observer no-op marks all `.is-in` — confirm no blank page).
   If content is hidden with JS off, that is a regression — the fallback must reveal.
6. Real device / tablet: reveal feels calm, not bouncy; timing ~0.7s reads as luxurious, not
   sluggish. If it feels laggy, the knob is duration (drop to 0.5s) — but only after the feel-check.
