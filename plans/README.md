# Home page — animation plans

Audit scope: home page only (`app/page.jsx` + global CSS it consumes). No motion library in this
repo; all motion is CSS `transition`/`animation` + a new `IntersectionObserver` component.

| # | Title | Severity | Effort | Status |
|---|-------|----------|--------|--------|
| 001 | media-card: reveal the photo, don't squash the frame | MEDIUM | S | OPEN |
| 002 | LikeButton: stop `transition: all`, name the properties | MEDIUM | S | OPEN |
| 003 | Respect `prefers-reduced-motion` on the home page | MEDIUM | S | OPEN |
| 004 | Home page: gentle staggered scroll-reveal (no new deps) | MEDIUM | M | OPEN |
| 005 | Sitewide scroll-reveal: extend GSAP Reveal to the 6 non-home pages | MEDIUM | M | OPEN |
| 006 | Motion cohesion: kill `transition: all` + tokenize easing/duration | HIGH | M | OPEN |

Recommended execution order (full set): **001 → 002 → 003 → 004 → 006 → 005**
- 006 (cohesion) before 005 (sitewide reveal): standardize the timing baseline first so the new
  reveals and existing hovers read as one family.
- 005 is independent of 006 but benefits from it.
- 001 and 002 are independent of each other but 003's CSS block references post-001 selectors, so
  run 003 after 001.
- 004's reduced-motion gate (plan 003) and its own `@media (prefers-reduced-motion:
  no-preference)` block must coexist — run 004 last.
