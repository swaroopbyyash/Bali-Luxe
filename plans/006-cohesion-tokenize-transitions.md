# Plan 006 — Motion cohesion: kill `transition: all` + standardize easing/duration to tokens

- Severity: HIGH (perf/feel) + MED (cohesion). This is the "clean feel" fix — makes every
  micro-interaction move on the SAME curve and duration, and stops `transition: all` from
  interpolating layout-heavy properties.
- Effort: M (mechanical, 25 sites + a consolidation pass)
- Commit at planning: 4444e8d
- Status: OPEN
- Dependency: none. Independent of plan 005. Do this BEFORE adding new micro-interactions so the
  baseline is coherent.

## Tokens already in `app/globals.css` (lines 47–52) — extend these, do not invent new ones
```
--ease-spring:  cubic-bezier(0.16, 1, 0.3, 1);   /* the site's slow-out curve — use for ALL UI motion */
--ease-smooth:  cubic-bezier(0.25, 0.1, 0.25, 1);
--ease-out-quad: cubic-bezier(0.22, 1, 0.36, 1);
--dur-fast:  0.2s;   /* micro: hover, focus, press */
--dur-slow:  0.45s;  /* macro: card lifts, list reveals */
--dur-image: 0.75s;  /* image zoom / ken-burns */
```
**Rules:**
- Every UI interaction (hover/press/focus on buttons, pills, cards, links, inputs) →
  `var(--dur-fast) var(--ease-spring)`.
- Larger card lifts / image reveals → `var(--dur-slow)` (or `var(--dur-image)` for images) with
  `var(--ease-spring)`.
- **Never use the generic `ease` keyword** — it reads as "sluggish default." Always `var(--ease-spring)`.
- **Never write `transition: all`.** Name the properties (below).

## Part A — Replace all 25 `transition: all` sites with an explicit property list

For EACH line below, open the rule, find its `:hover` / `:focus` / `:active` sibling block, and
transition **only the properties that actually change there** (transform, background-color, color,
border-color, box-shadow, opacity are the usual set; drop any that don't change). Also normalize the
duration/easing to the token pair above.

| Line | Current | Replace with (property list + tokens; narrow to this rule's animating props) |
|------|---------|----------------------------------------|
| 388 | `transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);` | `transition: color, background-color, border-color, transform var(--dur-fast) var(--ease-spring);` |
| 2953 | `transition: all 0.2s ease;` | `transition: transform, background-color, color, border-color, box-shadow var(--dur-fast) var(--ease-spring);` |
| 4546 | `transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);` | same set, `var(--dur-fast) var(--ease-spring)` |
| 4584 | `transition: all 0.25s ease;` | `transition: transform, box-shadow, border-color, background-color var(--dur-fast) var(--ease-spring);` |
| 5149 | `transition: all 0.28s cubic-bezier(0.16, 1, 0.3, 1);` | `transition: transform, background-color, color, border-color, box-shadow var(--dur-fast) var(--ease-spring);` |
| 5318 | `transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);` | same set, `var(--dur-fast) var(--ease-spring)` |
| 5345 | `transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);` | same set, `var(--dur-fast) var(--ease-spring)` |
| 5511 | `transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);` | same set, `var(--dur-fast) var(--ease-spring)` |
| 7144 | `transition: all var(--dur-fast) var(--ease-spring);` | keep tokens; drop `all` → name the animating props, e.g. `transform, background-color, color var(--dur-fast) var(--ease-spring)` |
| 7226 | `transition: all var(--dur-slow) var(--ease-spring);` | keep `--dur-slow`; drop `all` → name props, e.g. `transform, box-shadow, border-color var(--dur-slow) var(--ease-spring)` |
| 7788 | `transition: all 0.28s cubic-bezier(0.16, 1, 0.3, 1);` | `transition: transform, background-color, color, border-color, box-shadow var(--dur-fast) var(--ease-spring);` |
| 8039 | `transition: all 0.25s ease;` | `transition: transform, background-color, color, box-shadow var(--dur-fast) var(--ease-spring);` |
| 8188 | `transition: all 0.2s ease;` | `transition: transform, background-color, color, border-color, box-shadow var(--dur-fast) var(--ease-spring);` |
| 8220 | `transition: all 0.25s ease;` | same set, `var(--dur-fast) var(--ease-spring)` |
| 8353 | `transition: all 0.25s ease;` | same set, `var(--dur-fast) var(--ease-spring)` |
| 9464 | `transition: all 0.2s ease;` | `transition: transform, background-color, color, border-color, box-shadow var(--dur-fast) var(--ease-spring);` |
| 9556 | `transition: all 0.2s ease;` | same set, `var(--dur-fast) var(--ease-spring)` |
| 9859 | `transition: all 0.2s ease;` | same set, `var(--dur-fast) var(--ease-spring)` |
| 10317 | `transition: all 0.2s ease;` | same set, `var(--dur-fast) var(--ease-spring)` |
| 10487 | `transition: all 0.2s ease;` | same set, `var(--dur-fast) var(--ease-spring)` |
| 10696 | `transition: all 0.2s ease;` | same set, `var(--dur-fast) var(--ease-spring)` |
| 10858 | `transition: all 0.2s ease;` | same set, `var(--dur-fast) var(--ease-spring)` |
| 11067 | `transition: all 0.2s ease;` | same set, `var(--dur-fast) var(--ease-spring)` |
| 11265 | `transition: all 0.2s ease;` | same set, `var(--dur-fast) var(--ease-spring)` |
| 11312 | `transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);` | `transition: transform, background-color, color, border-color, box-shadow var(--dur-fast) var(--ease-spring);` |

**Narrowing rule (important):** the set in the table is a SUPERSET. After naming properties, open
each rule's `:hover`/`:focus`/`:active` and REMOVE any listed property that does not actually
change in that state. E.g. if a rule only changes `transform` on hover, its transition is just
`transform var(--dur-fast) var(--ease-spring)`. Never transition a property that stays constant —
that's the whole point of killing `all`.

## Part B — Cohesion sweep (so similar elements move identically)

After Part A, run a sweep so motion is consistent *across* element types:
1. Grep `grep -nE "transition: .*(ease| 0\.[0-9]+s)" app/globals.css` to find any remaining
   hardcoded `ease` or raw `0.2x s` durations (the generic `ease` keyword, or numbers not matching
   a token). Convert each to the matching token pair (`--dur-fast`/`--dur-slow` + `--ease-spring`).
2. **Audit the card family** — `.home-ref-card`, `.villas-new-card`, `.sales-new-card`,
   `.catalogue-card`, `.ref-listing-card`, `.google-review-card`, `.about-bento-*`,
   `.services-bento-*` should ALL use the SAME hover motion: lift `transform: translateY(-4px)`
   (or the existing `scale(1.01)` — pick ONE and apply it everywhere) at `var(--dur-slow)`
   `var(--ease-spring)` + a `box-shadow` deepen. If some cards lift and others scale, unify them.
3. **Audit the pill/button family** — `.btn`, `.pill`, `.header-cta-pill`, `.home-hero-pill-btn`,
   `.home-pillar-cta-btn`, `.villas-capsule-btn`, all `*-submit-btn`: same press behavior
   (existing grouped block at ~line 11520 already standardizes the *animation*; verify they share
   the same duration/curve).
4. **Audit hover-vs-press timing** — hover uses `--dur-fast`, the grouped `:active` press block
   (around lines 11564+) uses a slightly different curve; keep that distinction intentional but
   confirm it's on all pills.

## Scope boundary
Only `app/globals.css`. Part A touches the 25 listed lines; Part B touches any remaining
hardcoded `ease`/duration + the card/pill family rules named above. Do NOT touch `:hover`
*values* (the lift amount, colors) beyond unifying them where they differ — only their
*transition timing properties*. Do not touch admin-page CSS (`.admin-*`), keyframes, or the
reveal tokens.

## Verification (feel-check — timing feel can't be judged from code alone)
1. `npm run dev`, hard reload `/` and 2 other pages.
2. Hover the same card on home vs. villas vs. services — they should now move on the IDENTICAL
   curve and duration (the "clean" feel). If one lags or bounces differently, that rule's
   duration/curve is still non-token.
3. Chrome Rendering → 0.5× slow-mo: card lifts and pill hovers should all read as one
   choreographed family.
4. Perf: open DevTools → Performance, hover a card; confirm no layout/paint spike from animating
   `width`/`height`/`margin` (there shouldn't be — only `transform`/`box-shadow`/colors).
5. `grep -c "transition: all" app/globals.css` must return **0**.
6. `grep -nE "transition: [^;]*ease\b" app/globals.css` (generic `ease`) must return 0 remaining
   hardcoded `ease` (tokens `var(--ease-*)` are fine).
7. DevTools emulate `prefers-reduced-motion: reduce`: interactions still work (transitions are
   short; acceptable). No broken states.
8. Real device: hovers feel snappy (0.2s fast) — not sluggish.

## Notes
This is a pure *timing* standardization pass — it does not add new interactions (that would be a
separate, additive plan). The goal state: every micro-interaction on the site resolves to
`--dur-fast` / `--dur-slow` + `--ease-spring` and names its properties explicitly. That is what
makes the site feel "clean."
