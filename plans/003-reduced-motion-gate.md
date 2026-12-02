# Plan 003 — Respect `prefers-reduced-motion` on the home page

- Severity: MEDIUM (Accessibility)
- Effort: S
- Commit at planning: 4444e8d
- Status: OPEN
- Dependency: apply **after** plan 001 (selectors below reference the post-001 `.mc-img` transition).

## Problem
The home page has transform-based motion with no accessibility gate: `.media-card .mc-img`
zooms on hover, `.pill` lifts with `translateY(-2px)` and its arrow slides. Users with
`prefers-reduced-motion` set will get all of it. Per the reduced-motion principle: replace
vestibular motion (translate/scale) with static or opacity-only equivalents — keep colour
changes (they aid comprehension), drop transforms.

Note: `fadeIn` / `slideLeft` keyframes (`app/globals.css:860,872`) are used **only** by the admin
drawer, which is not public surface — out of scope here, but the block below leaves room to add
them later in the same media query.

## Current code (verbatim, `app/globals.css:1049-1087`)
```css
.pill {
  ...
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), background 0.3s;
  ...
}
.pill:hover {
  background: #000;
  transform: translateY(-2px);
}
...
.pill .pill-arrow {
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}
.pill:hover .pill-arrow {
  transform: translateX(4px);
}
```
Plus (post plan-001) `.media-card .mc-img` with `transition: transform 0.6s ...` and
`.media-card:hover .mc-img { transform: scale(1.05); }`.

## Fix — append this block at the very end of `app/globals.css`
```css
/* Reduced motion: kill transforms, keep colour feedback */
@media (prefers-reduced-motion: reduce) {
  .media-card .mc-img {
    transition: none;
  }
  .media-card:hover .mc-img {
    transform: none;
  }
  .pill {
    transition: background 0.3s;
  }
  .pill:hover,
  .pill.light:hover {
    transform: none;
  }
  .pill .pill-arrow {
    transition: none;
  }
  .pill:hover .pill-arrow {
    transform: none;
  }
}
```
Exact intent (do not add anything else):
- transforms disabled for: image zoom, pill lift, arrow slide
- **kept**: pill hover background change (`background 0.3s`) and LikeButton colour transitions —
  colour/opacity changes are not vestibular and stay.
- Do not add a `prefers-reduced-transparency` block now (there is no public translucent chrome on
  the home page; the header is a solid ivory bar). Leave that for future work.

## Scope boundary
Only an appended media query in `app/globals.css`. Do not modify `components/LikeButton.jsx`
(its transitions are colour-only and safe under reduced motion) or any JS.

## Verification (feel-check)
1. DevTools → Rendering (or ⋮ → Emulate CSS media feature) → `prefers-reduced-motion: reduce`.
2. Hover a villa card: image does **not** zoom; card is fully static.
3. Hover a `.pill`: background still darkens (comprehension preserved); no lift, no arrow slide.
4. Toggle the emulation off: all motion returns (zoom, lift, arrow).
5. Repeat on a real device with OS-level "reduce motion" enabled (macOS: System Settings →
   Accessibility → Motion → Reduce Motion) to confirm the browser honours it.
