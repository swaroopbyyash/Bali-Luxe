# Property Showcase — HyperFrames System

Replicates the "Bali real estate social clip" motion style: 2×2 image grid, Ken Burns drift,
blur-morph crossfade between two image sets, and a premium text card (location / price / specs)
with accent highlights. 1080×1920 @ 30fps, 16s.

## Layout

```
property-showcase/
├── index.html              root composition (intro host + grid host + progress bar + variables)
├── compositions/
│   ├── intro.html          brand card (frame-0 thumbnail, fades out by 2s)
│   └── grid.html           the main event: grid A → morph → grid B → exit
└── assets/                 8 property images (villa-1…villa-8.webp)
```

## Swapping in a new property

### Text (no code changes needed)
All copy is a composition variable — edit it in the desktop app's **Variables panel**,
or per-render via the host's `data-variable-values`:

```html
data-variable-values='{"location":"Canggu, West Bali","price":"IDR 7.4B","mgl":"CLG092",
"tenure":"Freehold · 25 years","bedrooms":"2 Bedroom","bathrooms":"2 Bathroom","tagline":"Off Plan · Villa"}'
```

| Variable    | Default              |
|-------------|----------------------|
| location    | Pecatu, South Bali   |
| tagline     | Off Plan · Villa     |
| price       | IDR 5.1B             |
| mglCode     | MDL865               |
| bedrooms    | 1 Bedroom            |
| bathrooms   | 1 Bathroom           |
| tenure      | Leasehold · 25 years |
| accentColor | #DFFF4F              |

### Images
Copy 8 images into `assets/` as `villa-1.webp` … `villa-8.webp`
(1–4 = first grid set, 5–8 = second set after the morph). Landscape or portrait
both work (`object-fit: cover`). Swap the `src` paths in `compositions/grid.html`
if you use different filenames.

### Brand
`compositions/intro.html` — the "BALI LUXE" card shown in the first 2 s.
Frame 0 already has the brand on screen (thumbnail rule), it settles instead of entering.

## Motion design (what makes it feel right)

- **Ken Burns**: each cell drifts `scale 1.15 → 1.05 → 1.18` (slow continuous push, `ease: none`),
  staggered 0.12 s apart with alternating `transform-origin` so the grid breathes asymmetrically.
- **Morph** (~5.5 s): grid A fades/zooms out (1.0 s, `power2.inOut`), grid B fades in 0.1 s later
  with its own blur-free zoom; the text card blurs out/in across the seam.
- **Text card**: blur + 25 px rise per line, 0.5 s `power3.out`, staggered 0.08–0.1 s.
- **Exit** (~14.2 s): whole scene fades to black over 0.6 s (matches the reference ending).
- **Progress bar**: 4 px accent line fills across the bottom over 16 s.

## Commands

```bash
hyperframes check                          # lint + runtime + layout + craft gate
hyperframes snapshot --at 3,8,14          # verify frames
hyperframes render --output out/out.mp4    # final render
hyperframes preview                        # edit in the desktop app (Framey)
```

## Adding music
The film is currently silent. For delivery, add a `<audio>` clip in `index.html`
(royalty-free, ~16 s, bed under the text card) — see `references/sound.md` in the
hyperframes skill. A soft ambient/lounge bed suits this property style.
