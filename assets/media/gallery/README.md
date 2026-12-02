# GALLERIES — per listing (downloaded 10 Nov, display order preserved)

Files are named `NN-originalfilename.ext` where `NN` = position in the live page's image sequence.
Manifest with exact URL-per-file: `manifest.json`. Source order: `assets/raw/gallery_order.json`.

## Contents per listing

### luxury-1br-villa/ (26 files)
- `01-Copy-of-1.webp` — hero (villa exterior)
- `03–21` — **15 property photos** (DJI drone ×3, DSC026xx–027xx HDR series) ← real gallery
- `22-uluwatu-temple-sunset…jpeg` — location/context image
- `02, 26` — charcoal/beige swatch chrome · `23, 24` — testimonial avatars · `25-Gemini…` — ⚠️ AI placeholder (replace)

### palazzo-estate/ (26 files)
- `01-Pallazo-Estate-Villa.webp` — hero
- `03–21` — **19 property photos** (DSC062xx–063xx series) ← real gallery
- `22-uluwatu-surf.jpg` — location context · same chrome/footer items as above · `25` ⚠️ AI placeholder

### 3-bedroom-rooftop-ocean-view-villa-for-sale/ (54 files)
- `01-7.webp` — hero
- `03–47` — **45 numbered shots** (`1.webp` … `46.webp`) ← real gallery, largest on site
- `48-uluwatu-bali-travel-guide…` — location context · `52, 53` — related-property cards (7-2, 3-1) · `51` ⚠️ AI placeholder

### large-3-bedroom-private-pool-villa-for-sale/ (22 files)
- `01-3-1.webp` — hero
- `03–16` — **14 shots** (`ALL-RIGHTS-RESERVED.webp`, `1-1`…`14-1`) ← real gallery
- `17` — location context · `21` — related card · `20` ⚠️ AI placeholder

### 2-bed-villa-rooftop-ocean-view-for-sale/ (28 files)
- `01-Pallazo-Estate-Villa.webp` — hero **⚠️ reused from Palazzo Estate (likely placeholder or shared property)**
- `03–21` — DSC062xx series, **same set as Palazzo** ← flag: verify these are the right villa
- `22` — location context · `26, 27` — related cards · `25` ⚠️ AI placeholder

### freehold-land-melasti-uluwatu-180-ocean-view/ (19 files)
- `01-7-2.webp` — hero
- `03–13` — **11 land/dron shots** (`1-2`…`15-1`) ← real gallery
- `17, 18` — related cards (Pallazo hero, 3-1) · `16` ⚠️ AI placeholder

## Cleanup flags for the rebuild
1. Every listing carries **1 AI-generated placeholder** (`Gemini_Generated_Image_…`) — remove.
2. Swatch/chrome files (`Charcoal@4x`, `Beige@4x`) and testimonial avatars are **not property photos** — strip from galleries.
3. **2-Bed listing reuses Palazzo Estate imagery** — confirm whether it's the same physical villa or wrong photos.
4. 3-Bed listing's `45/46` frame ordering is jumbled (`22` before `21`, `44`/`45`/`46` out of sequence) — re-sort by interior order when rebuilding.
