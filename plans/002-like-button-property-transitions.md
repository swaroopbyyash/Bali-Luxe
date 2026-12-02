# Plan 002 — LikeButton: stop `transition: all`, name the properties

- Severity: MEDIUM (Easing & duration / Performance)
- Effort: S
- Commit at planning: 4444e8d
- Status: OPEN

## Problem
`components/LikeButton.jsx` uses `transition: 'all .2s ease'` in two places (the button wrapper and
the heart icon). `transition: all` interpolates every animatable property the element can have —
including `backdrop-filter: blur(4px)` on the button (a per-frame filter interpolation, one of the
more expensive things to animate) and unspecified props. It also fires on unrelated property changes
(when `compact`/size changes, when `liked` flips the width the icon reserves, etc.). This is a
high-frequency, click-triggered control, so it should animate only what actually changes: the
border/background fill on toggle, and the heart's `color`/`fill`.

## Current code (verbatim, `components/LikeButton.jsx:47-64`)
```jsx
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
        transition: 'all .2s ease',
        boxShadow: compact ? '0 2px 8px rgba(0,0,0,.25)' : 'none',
        backdropFilter: 'blur(4px)',
      }}
    >
      <Heart size={size} style={{ color: liked ? 'var(--accent)' : 'var(--muted)', fill: liked ? 'var(--accent)' : 'none', transition: 'all .2s ease' }} />
```
(There is a matching `all .2s ease` on the reserved-space placeholder `span` at line 31 **only if**
it carries a transition — it does not; do not add one there.)

## Fix — name the exact properties
In `components/LikeButton.jsx`:

1. **Button wrapper** (line 58): replace
   `transition: 'all .2s ease',`
   with
   ```jsx
   transition: 'border-color .2s ease, background-color .2s ease',
   ```
   (Only `border-color` and `background-color` change on toggle. `box-shadow` is static per the
   `compact` flag, so it does not need to animate — keep it out of the transition list.)

2. **Heart icon** (line 63): replace
   `transition: 'all .2s ease'`
   with
   ```jsx
   transition: 'color .2s ease, fill .2s ease'
   ```

Do **not** add `backdrop-filter` or `transform` to any transition list.

Exact target values (do not approximate):
- properties: `border-color`, `background-color` (button) and `color`, `fill` (heart)
- duration: `0.2s`
- ease: `ease` (a quick UI toggle — keep it snappy; no slow-out curve needed here)

## Scope boundary
Only `components/LikeButton.jsx`. Do not touch `SavedCounter.jsx`, `LikeButton` usage in
`MediaCard`, or any CSS file.

## Verification (feel-check)
1. `npm run dev`, open `/`, find a villa card.
2. Click the heart: the ring border + soft fill + heart colour animate smoothly over 0.2s; the
   backdrop blur does **not** visibly "swim" during the toggle (it was being interpolated before).
3. Open DevTools → check the computed `transition` on the button reads `border-color, background-color`
   only (no `all`).
4. Resize the viewport so `compact` flips (card list ↔ detail): no unintended 0.2s morph of the
   un-animating properties (they should just appear at their new size, no tween).
5. Reduced-motion users: this toggle is a short colour change, safe to leave; no action needed
   here (see plan 003 for the global reduced-motion gate).
