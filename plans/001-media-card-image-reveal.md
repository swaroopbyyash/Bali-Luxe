# Plan 001 — media-card: reveal the photo, don't squash the frame

- Severity: MEDIUM (Physicality & origin)
- Effort: S
- Commit at planning: 4444e8d
- Status: OPEN

## Problem
`app/globals.css` — the `.media-card` villa/sales card scales the *whole card down* on hover
(`transform: scale(0.985)`). A whole-frame shrink reads as a "press-in" button effect, not a photo
reveal, and it shifts the title/price/like-button positions during the hover (the inner content
moves with the card). The reference direction (Ken-Burns-style image-forward cards) zooms the
*image inside a fixed frame* instead.

## Current code (verbatim, `app/globals.css:980-999`)
```css
.media-card {
  display: block;
  position: relative;
  overflow: hidden;
  border-radius: 18px;
  background: #ebe6dc;
  aspect-ratio: 4 / 5;
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.media-card:hover {
  transform: scale(0.985);
}

.media-card .mc-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
```
(`.media-card` already has `overflow: hidden`, so any image scale will clip correctly.)

## Fix — hold the frame, zoom the inner image
Replace the card-level transform with an inner-image zoom using the site's existing slow-out curve.

Edit `app/globals.css` as follows:

1. In `.media-card`, **remove** the line:
   `  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);`

2. **Delete** the whole `.media-card:hover { transform: scale(0.985); }` block.

3. In `.media-card .mc-img`, add the transition and its hover target. Final `.mc-img` rule:
   ```css
   .media-card .mc-img {
     width: 100%;
     height: 100%;
     object-fit: cover;
     display: block;
     transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
     will-change: transform;
   }
   ```
   Then add, immediately after it:
   ```css
   .media-card:hover .mc-img {
     transform: scale(1.05);
   }
   ```

The `.mc-overlay`, `.mc-badge`, `.mc-like`, `.mc-title`, `.mc-price` rules stay untouched.

Exact target values (do not approximate):
- ease: `cubic-bezier(0.22, 1, 0.36, 1)` (the site's existing slow-out "easeOutExpo"-style curve)
- duration: `0.6s`
- zoom: `1.05` (subtle — it is a photo reveal, not a pan)
- `will-change: transform` is added because this element will now animate continuously on hover.

## Scope boundary
Only `.media-card` / `.mc-img` in `app/globals.css`. Do not touch `.pill`, the About/Founder
image frames (they use inline `borderRadius` wrappers, not `.mc-img`), admin CSS, or any keyframes.

## Verification (feel-check)
1. `npm run dev`, open `/` at desktop width.
2. Hover a villa card: the photo slowly zooms ~5% into a fixed rounded frame; the title, price and
   heart button stay perfectly still (no position shift).
3. Slow-mo (Chrome DevTools → Rendering → 0.5×): the zoom eases out smoothly, no linear snap.
4. Unhover: it eases back to 1.0 over the same 0.6s.
5. Mobile (375px): same behaviour; card still links and the heart still toggles.
