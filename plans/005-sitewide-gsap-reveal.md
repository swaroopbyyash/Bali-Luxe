# Plan 005 — Sitewide scroll-reveal: extend the GSAP Reveal system to the 6 non-home pages

- Severity: MEDIUM (Missed opportunity M1 — the single highest-leverage motion addition; makes the whole site feel like one product)
- Effort: M
- Commit at planning: 4444e8d
- Status: OPEN
- Dependency: none. Works with or without plan 006. Uses the ALREADY-EXISTING `components/motion/Reveal.jsx`
  (GSAP + ScrollTrigger) — do NOT introduce a new reveal mechanism.

## Problem
Only the home page (`app/page.jsx:40`) mounts `<Reveal>`. The six marketing pages below render
their sections statically — they "pop" in with no entrance movement, so the scroll-reveal language
the home page established is absent everywhere else. `data-reveal`, `data-reveal-group`,
`data-parallax`, and `data-counter` are all supported by the existing `Reveal.jsx`; none of these
pages use them.

## Conventions (read before editing — the executor has zero taste, follow these exactly)
- The reveal primitive is `components/motion/Reveal.jsx`. Wrap a page's content in
  `<Reveal className="...">` (as `app/page.jsx:40` does) — the component scans its subtree for
  `data-reveal` / `data-reveal-group` / `data-parallax` / `data-counter` and drives them with
  GSAP ScrollTrigger. It is already `prefers-reduced-motion`-gated (line 28) and Lenis-synced, so
  no new gating is needed.
- `data-reveal` values (from `Reveal.jsx`): `fade-up` (default, `y:28`), `fade-down` (`y:-28`),
  `fade-left` (`x:-36`), `fade-right` (`x:36`), `scale` (`scale:0.94`), `blur` (`blur(12px)`,`y:16`).
- **For section blocks use `data-reveal="fade-up"` (omit the value → defaults to fade-up).**
- For a set of sibling cards/headers that should cascade together, put `data-reveal-group` on the
  container and `data-reveal` on each child. Optional `data-stagger="0.1"` (seconds) on the group
  controls the step; default is `0.12`.
- **Do NOT reveal the above-the-fold hero copy** (it delays first paint). Reveal everything from
  the second section onward. On the hero, keep it static so it is visible immediately.
- **Do NOT add `data-parallax` in this plan** — parallax was not selected; keep scope tight.
- `Reveal` is a client component. Pages that currently have NO `Reveal` import must add
  `import Reveal from '@/components/motion/Reveal';` and wrap the page root.

## Pages & exact anchors

### 1. `app/about-us/page.jsx` (297 lines)
- Root wrapper `<div className="about-new-page page-white">` (line 24). Wrap the inner content in
  `<Reveal className="about-new-page page-white">` (move the class onto `<Reveal>`; drop it from the
  inner div) — mirror the home page pattern.
- Add `data-reveal` to:
  - `.about-new-center-header` (line 125) — the "About" center header block.
  - `.about-values-beige-grid` (line 132) — make it `data-reveal-group` and put `data-reveal` on
    each `.about-value-beige-num`/`.about-value-beige-icon-wrap` value cell so the numbers cascade.
  - `.services-who-wrap` (line 228) and the `.services-who-grid` (line 232, `data-reveal-group`).
  - `.about-approach-content` (line 275).
- Leave `.about-split-hero-*` (hero) static.

### 2. `app/services/page.jsx` (330 lines)
- Root `<div className="services-new-page page-white">` (line 41) → wrap in `<Reveal>`.
- Add `data-reveal` to the two/three `.about-new-center-header` blocks (lines 124, 181).
- `.services-process-grid` (line 131) → `data-reveal-group`; put `data-reveal` on each
  `.services-process-card`.
- `.services-bento-grid` (line 192) → `data-reveal-group`; put `data-reveal` on each
  `.services-bento-text-tile` and `.services-bento-photo-tile` child.
- Leave the `.services-marquee-*` marquee static (it has its own scroll animation).

### 3. `app/contact/page.jsx` (190 lines)
- Root `<div className="contact-page-wrap">` (line 21) → wrap in `<Reveal>`.
- Add `data-reveal` to `.contact-hero-split` only if it is NOT above the fold; otherwise leave the
  hero static.
- `.contact-channels-grid` (line 84) → `data-reveal-group`; put `data-reveal` on each
  `.contact-channel-card`.
- `data-reveal` on the form / photo-card section block.

### 4. `app/invest-in-bali/page.jsx` (241 lines)
- Root `<div className="invest-new-page">` (line 53) → wrap in `<Reveal>`.
- Add `data-reveal` to `.invest-type-strip` (line 74).
- `.invest-listings-grid` (line 103) → `data-reveal-group` with `data-reveal` on each card child.
- `.invest-why-grid` (line 117) → `data-reveal-group`; put `data-reveal` on `.invest-why-img-col`
  and `.invest-why-text-col`.

### 5. `app/our-villas/page.jsx` (54 lines) + 6. `app/villas-for-sale/page.jsx` (54 lines)
Both render the shared client component `components/villas/VillasNewClient.jsx`
(`<VillasNewClient initialListings={...} />`), so the reveal must be added INSIDE that component:
- In `VillasNewClient.jsx`, wrap the listing area. The grid is `.villas-new-grid-section` (line 312)
  / `.villas-new-grid` (line 325). Put `data-reveal-group` on `.villas-new-grid` and `data-reveal`
  on each `.villas-new-card` (line 329).
- `VillasNewClient` is already a client component, so import `Reveal` and wrap the root
  (`<div className="villas-new-container">`, line 256) in `<Reveal>`. The two pages
  (`our-villas`, `villas-for-sale`) need NO change — the motion lands via the shared component.
- Confirm `data-reveal-group` is not already on that grid (avoid double-stagger).

## Scope boundary
Only: `components/villas/VillasNewClient.jsx`, and the six page files above (about-us, services,
contact, invest-in-bali, our-villas, villas-for-sale). Do not touch `app/page.jsx` (home is already
done), admin pages, `Reveal.jsx` itself, or `globals.css`. If `our-villas`/`villas-for-sale` need
no direct edit, that is correct — they inherit motion through `VillasNewClient`.

## Verification (feel-check — scroll-reveal feel can't be judged from code alone)
1. `npm run dev`. Visit `/about-us`, `/services`, `/contact`, `/invest-in-bali`, `/our-villas`,
   `/villas-for-sale`.
2. Scroll slowly on each page: sections fade up gently as they enter; card grids within a section
   cascade ~120ms apart (watch the values grid on About and the bento grid on Services in slow-mo —
   Chrome Rendering → 0.5×).
3. First-viewport hero content is visible immediately (no hidden hero). No element ever stays
   invisible: fast-scroll to the bottom — everything is in.
4. DevTools emulate `prefers-reduced-motion: reduce`: all sections fully visible, zero motion.
5. Reload each page twice: reveals play once on scroll-in (toggleActions `play none none none`),
   no re-firing that looks glitchy.
6. The two villa pages: confirm the listing cards stagger in via the shared `VillasNewClient`
   change, and that the `initialListings` data flow still works (no regression in how listings
   render).
7. Real device: reveals read calm/luxurious, not bouncy. If a section feels like it moves too far,
   the knob is the `data-reveal` type (`fade-up` default `y:28` is fine; avoid `fade-right`/`blur`
   on big blocks — keep motion restrained).

## Notes on consistency
All new reveals reuse the ONE existing `Reveal.jsx` mechanism and the same default `fade-up`
offset, so the six pages now share the home page's motion language — this is what makes the site
feel clean and coherent. Do not invent per-page offsets or easings.
