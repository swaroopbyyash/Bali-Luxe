# BALI LUXE MANAGEMENT — MASTER REDEVELOPMENT SPEC
**Single source of truth.** Consolidates every page, listing, form, asset, and brand element of `baliluxemanagement.com` so nothing is lost in the rebuild.
**Scanned:** 10 Nov 2025 · sitemap + full media-library audit (389 items) + template/form pages verified.
**Supersedes:** `SITE_DEEP_SCAN.md`, `ASSET_INVENTORY.md`, `BALI-LUXE-FULL-SCAN.md` (kept as components; this file is the consolidated index).
Raw HTML + media dumps: `assets/raw/`

---

## A. CURRENT TECH STACK (what we're replacing)
| Layer | Detail |
|---|---|
| CMS | WordPress 6.9.11 |
| Shop | WooCommerce 10.7.0 (products = property listings) |
| Theme | **Zensoul** (ThemeREX) + `zensoul-child` |
| Builder | Elementor 4.3.5 (kit `41628`) |
| Plugins | Advanced Popups, MetForm, ti-woocommerce-wishlist, woo-smart-quick-view, pro-elements, Happy Elementor Addons, wp-whatsapp, trx_addons |
| Fonts | 5 self-hosted woff2 (hashed, `al_opt_content/FONT/`) — identify & re-licence before reuse |
| Images | Avada-style optimizer, `.webp.bv.webp` pipeline |
| Analytics | Google Site Kit 1.187.0 |
| Newsletter | Mailchimp (`[mc4wp_form id="461"]`) |
| Video | **None** — no motion content anywhere |
| Structured data | No JSON-LD |
| ⚠️ Privacy policy | Still **ThemeREX boilerplate** (ref. themerex.net, Envato, Ticksy, Hetzner, Cyprus) — must be fully rewritten |

---

## B. SITEMAP (complete, verified live)

### Pages (7)
| Page | URL | Notes |
|---|---|---|
| Home | `/` | |
| Our Villas | `/our-villas/` | rental inventory grid (2 items) + search |
| About Us | `/about-us/` | |
| Services | `/services-2/` | |
| Sales / Invest in Bali | `/invest-in-bali/` | 4 for-sale cards |
| Privacy Policy | `/privacy-policy/` | ⚠️ template text |
| Newsletter Popup | `/newsletter-popup/` | Mailchimp popup template holder |

### Property products (6) — with WooCommerce post IDs
| Property | Slug | Post ID | Category | Status |
|---|---|---|---|---|
| Luxury 1BR Villa | `product/luxury-1br-villa` | 41798 | Our Villas | Rental |
| Palazzo Estate | `product/palazzo-estate` | 41858 | Our Villas | Rental |
| 3-Bed Rooftop Ocean View (Sale) | `product/3-bedroom-rooftop-ocean-view-villa-for-sale` | 42844 | Sales | For sale |
| Large 3-Bed Private Pool (Sale) | `product/large-3-bedroom-private-pool-villa-for-sale` | 42715 | Sales | For sale |
| 2-Bed Rooftop Ocean View (Sale) | `product/2-bed-villa-rooftop-ocean-view-for-sale` | 42606 | Sales | For sale |
| Freehold Land Melasti (Sale) | `product/freehold-land-for-sale-in-melasti-uluwatu-180-ocean-view` | 42695 | Sales | For sale |

> ID mapping (from category archive data-attributes): **Our Villas** = 41858 (Palazzo), 41798 (Luxury 1BR). **Sales** = 42844, 42606, 42715, 42695.

### Category archives (2)
- `/product-category/our-villas/` — 2 results, no prices, filter: category + rating
- `/product-category/sales/` — 4 results, prices shown, filter: category + rating + **price range IDR 800,000 – 4,900,000,000**
- Sort controls: default / popularity / avg rating / latest / price ↑↓ · "Quick view", "Add to Wishlist", "Read More", "Clear all"

**Nav (every page):** Home · Our Villas · About Us · Services · Sales

### Pages found in a deeper crawl (missed by the sitemap)
| Page | URL | Notes |
|---|---|---|
| yash-home | `/yash-home/` (WP id 41982) | **A second homepage** — serves the same content as `/` (byte-identical in crawl). Likely the original home before `/` was repointed. |
| Author page | `/author/klaudiarjk0gmail-com/` | Sole WP user: **Klaudia RJK** (klaudiarjk0@gmail.com). Standard author archive. |
| 5 MetForm form templates | `/metform-form/{subscribe-form,contact-form,contact-home,single-property-form,new-form-1767699467}/` | Form builder blocks (see §D.2). |
| 8 Elementor layout templates | `/layouts/{panel-with-menu,panel-bar,mailchimp-popup,mailchimp-popup-2,woo-filters,header-home-wellness-coach,footer-home-health-products,mailchimp-popup-2-2}/` | Reusable header/footer/popup blocks — theme leftover naming ("wellness-coach", "health-products") is stale. |
| **Dead link** | `/yash-home-2/` | Referenced in home-page HTML → **404**. Broken internal link to clean up. |

---

## B2. MEDIA AUDIT (389 items in WP library)
- **389** media records total; **128** referenced by live pages; **261 unused** (mostly ThemeREX demo leftovers from Sept 2023: `postNN-copyright`, `bgNN`, `imageNN`, `teamNN`, `ttmnNN`, `171_*` demo assets).
- **3 media records are video/audio, all 404 on direct GET (deleted from server, only DB records remain):**
  - `2023/09/171_3-1-video.mp4` · `2023/09/171_4-1-video.mp4` · `2020/05/sample-melody.mp3`
  - Also referenced: `revslider/slider-3/171_3-1-video1.mp4`, `revslider/slider-4/171_4-1-video1.mp4` + 3 revslider video poster jpegs — all 404.
  - **Verdict: the site currently has zero working videos.** Any video tour content must be re-uploaded.
- **Real Bali LUXE photos not on any live page** (unused but valuable for the rebuild) — downloaded to local vault: `assets/media/images/` (57 files, 20 MB):
  - **Team/founder:** `a1`, `a2`, `a3` (owner portraits), `WhatsApp-Image-…22.09.31` & `…23.24.09` (team shots), `sd.png` (group), avatars `4a63a71d…`, `89cf2b85…`, `90b4207c…`, `christian-buehner…`, `linkedin-sales…` (×2), `premium_photo…` (×2)
  - **Extra camera/real estate:** `DSC02640/02643/02652/02655/02664/02667/02670/02739/02742/02743/02749/02764` (HDR webp) — **more frames than appear in the live galleries** · `DJI_0901`, `DJI_0909` (+copy) drone shots
  - **Brand swatches/logos:** Beige, Charcoal, Black, White, Horizontal-beige, Stacked-beige, Stacked-charcoal, Logo-Mark (+beige), Stamp-Mark (+beige) — all `@4x` 2023/09 set
  - **Stock heroes not yet used:** pexels `palm-tree` (×2), `beach-5369061`, `sea-4768869`, `pokes-fukajaz` (home hero, live), `pok-rie`, `ollivves`, `quang-nguyen-vinh`, `djordje-petrovic`, `hazymokhlas`, `instaszek`, `jess-vide`, `maksim-sokolov`, `orlovamaria`, `rdne`, `valdemaras-d`, `yose-antonius`
  - Full dump: `assets/raw/full_media_library.json` (389 items, flagged used/unused)
- ⚠️ **AI placeholders (purge):** `Gemini_Generated_Image_rjapk5rjapk5rjap.webp` **and** `Gemini_Generated_Image_iy1wywiy1wywiy1w-scaled.png` (second, unused) — on 5 listing galleries.
- ⚠️ **No JSON-LD** on any page (0 structured-data blocks) — add in the rebuild.

---

## C. BRAND IDENTITY
- **Taglines:** "A reputation built on trust, not promises." · "Managing Villas with Precision, Care & Clarity." · "Find Your Dream Home in Bali" · "True luxury lives in connection — between people, places, and experiences."
- **Coverage areas:** Canggu · Uluwatu · Ubud
- **Copyright line:** "Bali Luxe Management © 2026. All rights reserved."
- **Logo:** `2025/12/Logo-Mark@4x.png` (+120×120) · `2023/09/logo2.png` (+retina)
- **Color swatches:** `2023/09/Beige@4x.png` · `2023/09/Charcoal@4x.png` (site uses beige/charcoal palette)
- **Brand assets (full):** logo2, Logo-Mark, Beige, Charcoal, 4a63…jpg (avatar), 90b4207c…jpg (avatar), premium_photo…avif (avatar), linkedin-sales…png (avatar)

---

## D. GLOBAL / RECURRING COMPONENTS (every page)

### 1. Quick Contact block
- H: "Quick contact" → "Let's start a conversation"
- Body: "Whether you're an owner exploring professional management or a guest planning a stay, our team will respond with clarity and care. Your enquiry is handled personally and with discretion. We'll respond promptly with relevant details and availability."
- Sub: "We just need few details" / "want to connect instantly"
- CTA "Chat on WhatsApp" → `https://api.whatsapp.com/send/?phone=6282230887516`

### 2. Forms (MetForm) — 5 form blocks
- **Single-property enquiry** (`metform-form/single-property-form`): `Full Name` * · `Email Address` · `Phone / WhatsApp` → **"Enquire Now"**
- **Contact + contact-home** (`/metform-form/contact-form`, `contact-home`): same 3 fields **plus multi-select "What can we help you with?"** with options: **"Villa Management" · "Exclusive Villa Stays" · "Development / Investment"** → **"Send Message"**
- **Subscribe** (`/metform-form/subscribe-form`): "Join Our Newsletter" email input → **"SUBSCRIBE NOW"**
- **Subscription PopUp** (`/metform-form/new-form-1767699467`): "Subscribe to our newsletter" → "Enter your email to receive info on new properties." → **"Subscribe Now"**
- Internal input names: `mf-first-name`, `mf-email`, `mf-telephone`, `mf-multi-select`
- Placeholders verbatim: "How should we address you?" · "Where can we reach you?" · "Where we can connect instantly with you?"

### 3. Testimonials ("guest impressions")
1. **Ayu P. (Villa Owner):** "Their management approach is transparent and efficient. I've seen consistent occupancy and better revenue without daily involvement. It's truly a hassle-free partnership."
2. **Thomas H. (Villa Owner):** "Partnering with this team has been a great decision for my villa business. They handle operations professionally and ensure high guest satisfaction. My bookings and reviews have improved significantly."

### 4. Footer
- "Managing Villas with Precision, Care & Clarity." / "Say Hello"
- ✉️ **Info@baliluxemanagement.com** · ☎️ **+6282230887516** (alt `+628133914946`)
- Nav repeated + copyright + "Subscribe for the updates!"

### 5. "Our Villas" card band (on About/Services) — shows all 6 properties, "VIEW NOW"

---

## E. PAGE-BY-PAGE CONTENT

### HOME (`/`)
1. **Hero** — eyebrow "A reputation built on trust, not promises." · H "Professional Villa Management & Hospitality in Bali" · badge "Trusted by Owners & Guests ★★★★★" · CTAs: Villa Rentals / Villa management
2. **OUR VILLAS** "A Curated Collection of Well-Managed Villas" — card carousel (Luxury 1BR ×2, Palazzo Estate), "VIEW NOW", Previous/Page1/Page2/Next
3. **ABOUT** "Structured Management. Thoughtful Service." + company intro · 4 pillars: **Operational Excellence · Owner-Led Strategy · Dedicated Maintenance · Thoughtful Service**
4. **Villa Management** band → "Explore Villa Management"
5. **Villa Rentals** band → "Explore Villa Rentals"
6. **Our Believe** "true luxury lives in connection… designed not to impress, but to move." + "Letter from the founder"
7. **REAL ESTATE SALES** "Find Your Dream Home in Bali" — types: Villas · Commercial Spaces · Land · Resale Properties → "Explore Properties"
8. Quick contact · **Why Choose Us** (Operational excellence / Owner-Aligned approach / Trusted local teams) → "More about us" · Newsletter band "Get the best blog stories into your inbox!"

### ABOUT (`/about-us/`)
- H "Bali Luxe Property Management" / "Professional villa management, built on structure and trust"
- **Who We Are** — "Structured management. Thoughtful hospitality. Trusted results." · Canggu/Uluwatu/Ubud · "Rather than chasing scale, we focus on well-managed portfolios, strong internal processes, and long-term partnerships." CTA "Connect with us"
- **Our Approach** — 4 pillars: **Structure** (clear systems, defined responsibilities, consistent standards) · **Transparency** (regular reporting, open communication, full visibility) · **Experience** (on-ground knowledge guiding decisions, not assumptions) · **Consistency** (reliable execution protecting guest + owner)
- **Our Values**: Transparency · Quality (housekeeping, maintenance, guest service) · Data-Informed Decisions · Collaboration (in-house team + trusted local partners) · Accountability
- **Letter from the founder** (photo dated 29 Dec 2025; no name on page)

### SERVICES (`/services-2/`)
- Intro: end-to-end villa management for owner-occupied / rental / mixed · "clarity, reliability, long-term performance"
- **4 core lines:** Property Management · Rental & Revenue Management ("sustainable income and quality guests, not short-term spikes") · Premium Guest Services · Owner Services ("seamless and stress-free")
- **Process:** Initial Consultation → Tailored Management Plan → Onboarding & Setup → Ongoing Management & Reporting
- **Home Staging & Interior Styling** (standalone or full setup, pricing on request): Styling & furniture guidance · Rental readiness · Finishing touches & detailing · Curated décor → "Inquire Now"
- **Audience:** private owners · overseas owners · long-term asset holders
- **Sales guidance:** Villas · Commercial Spaces · Land · Resale Properties

### INVEST / SALES (`/invest-in-bali/`)
- H "Find the Right Property in Bali — With Confidence" + Search + 4 for-sale cards (no prices here)

### PRIVACY (`/privacy-policy/`) — ⚠️ REPLACE ENTIRELY (currently ThemeREX boilerplate)
Template sections: 1 Introduction · 2 Data Collected (storage, registration, purchase, support, comments, contact form, Google Analytics) · 3 Embedded Content (Facebook/Twitter/YouTube) · 4 Cookies (CloudFlare cfduid, PHPSESSID, wp-auth) · 5 Who Has Access · 6 Third Party (Envato, Ticksy) · 7 Retention · 8 Security (SSL) · 9 Data Rights (GDPR) · 10 Third Party Websites · 11 Legal Disclosure
→ Write a real Bali-Luxe-specific policy: enquiry/WhatsApp data, photos, analytics, no purchase-code/Ticksy references.

---

## F. THE 6 PROPERTY LISTINGS (complete)
> ⚠️ **Multiple listing galleries contain AI-generated placeholders** — file pattern `Gemini_Generated_Image_rjapk5rjapk5rjap.webp`. Replace with real photography.

### Rentals (Our Villas — no prices)
**Luxury 1BR Villa** (`/product/luxury-1br-villa/`, ID 41798)
- "Refined island living moments from Nyang Nyang Beach" · **Uluwatu, Bali** · 1 Bed · En-Suite · Private Pool
- Balinese-chic 1BR pool villa, designed for longer stays
- Spacious upstairs bedroom (natural light & A/C) · open-plan living/dining · fully equipped kitchen · fast Wi-Fi, weekly linen & cleaning · private entrance, secure setting · private pool in lush garden · cozy outdoor lounge
- Drive: 3' Nunggalan · 7' Nyang Nyang · 13' Bingin · 13' Single Fin & Baked Café
- Gallery: `Copy-of-1.webp` hero + DSC02637–02744 HDR + DJI_0902/0913 drone + uluwatu-temple-sunset

**Palazzo Estate** (`/product/palazzo-estate/`, ID 41858)
- "Luxury 3-Bedroom Villa with Rooftop Ocean & Sunset Views" · **Uluwatu, Bali** (quieter side) · 3 Bed · En-Suite · 14 sq meters ⚠️(verify)
- "Spacious 3-bedroom villa combines modern design with tropical charm… breathtaking ocean, sunset, and sunrise views from its private rooftop lounge. Perfect for families, groups, or long-term travelers."
- 3 BR w/ en-suite & A/C · open-plan, high ceilings, natural light · fully equipped kitchen · fast Wi-Fi, weekly cleaning, private parking · private pool in greenery · rooftop terrace, panoramic ocean (sunrise+sunset)
- Drive: 3' Nunggalan · 5' Nyang Nyang · 10' Bingin · 10' Single Fin & Baked Café
- Gallery: `Pallazo-Estate-Villa.webp` hero + DSC06256–06337 + uluwatu-surf.jpg

### For Sale (Sales — IDR + USD indicative)
**3-Bed Rooftop Ocean View Villa** (`/product/3-bedroom-rooftop-ocean-view-villa-for-sale/`, ID 42844)
- **Freehold** · Uluwatu · **IDR 4,700,000,000 (~$290,000 indicative)**
- Land 267.50 m² · GF 224.31 m² · upper 85 m² · 3BR · 4BA · private pool · rooftop ocean terrace · open-plan · **fully furnished, move-in ready** · **PDIM incl.**
- Highlights: rare rooftop ocean view at this price · turnkey, immediate rental potential · premium short-term rental positioning · no construction/delivery risk
- 3' Savaya · 5' Melasti Beach · Gallery: `2026/01/1–46.webp`

**Large 3-Bed Private Pool Villa** (`/product/large-3-bedroom-private-pool-villa-for-sale/`, ID 42715)
- **Freehold** · Uluwatu · **IDR 4,900,000,000 (~$300,000 indicative)**
- Land 294.64 m² · GF 209.85 m² · upper 90.86 m² · 3BR · 4BA · private pool · open-plan · **unfurnished** · **no ocean view, no rooftop** · fully completed · PDIM incl.
- Highlights: larger land than ocean-view unit · ideal long-term living / tailored furnishing · strong rental demand · excellent value for size & build
- 3' Savaya · 5' Melasti · Gallery: `2026/01/1-1–14-1.webp` + ALL-RIGHTS-RESERVED.webp

**2-Bed Rooftop Ocean View Villa** (`/product/2-bed-villa-rooftop-ocean-view-for-sale/`, ID 42606)
- **Leasehold 30 yrs · Handover June 2026** · Uluwatu · **IDR 4,400,000,000 (~$270,000 indicative)**
- 2BR (wardrobes, A/C) · 3BA (premium fixtures) · bright open-plan, high ceilings · fully equipped kitchen · private pool + landscaped garden · rooftop terrace (ocean, sunrise & sunset) · fast Wi-Fi, weekly cleaning, parking
- Highlights: fully furnished, immediate occupancy · private pool + garden · modern tropical architecture · spectacular rooftop
- ~3' Nunggalan · ~5' Nyang Nyang · ~10' Bingin · ~10' Baked Café/Single Fin/sunset bars
- Gallery: reuses Pallazo + DSC062xx + `7-2.webp` + `3-1.webp` + travel-guide

**Freehold Land Melasti – 180° Ocean View** (`/product/freehold-land-for-sale-in-melasti-uluwatu-180-ocean-view/`, ID 42695)
- "Ocean View Land" · **Freehold** · **IDR 800,000 per are · 1,500 sqm (15 are) · 180° ocean view**
- 3' Savaya · 5' Melasti Beach
- Highlights: prime in fast-growing luxury area · wide ocean views for premium development · strong long-term investment · close to attractions/infrastructure
- "Dramatic limestone cliffs, white-sand beaches, upscale developments… Savaya 3 min, Melasti Beach 5 min"
- Gallery: `2026/01/7-2.webp` hero + `1-2–15-1.webp`

---

## G. MEDIA INVENTORY (original-size, per listing)
Base: `https://baliluxemanagement.com/wp-content/uploads/` — full URL list: `assets/raw/media_all_urls.txt` (313) & `assets/raw/media_inventory.json`.
**Downloaded galleries (175 files, in display order):** `assets/media/gallery/<listing-slug>/` + `manifest.json` + cleanup flags in `assets/media/gallery/README.md`. Real-photo counts: Luxury 1BR ×15 · Palazzo ×19 · 3-Bed sale ×45 · Large 3-Bed sale ×14 · 2-Bed sale ×19 (⚠️ reuses Palazzo set) · Land ×11.

**INTEGRITY (verified 10 Nov):** Every media source the live pages reference is held locally — **103 distinct original images / 103**, **11/11 self-hosted fonts** (Bellefair display · Open Sans/Inter/Montserrat body · fontello+trx icons · Hash→woff2: `assets/media/fonts/`), **6 Elementor CSS bundles** (`assets/media/css/`), plus `assets/media/images/` (57 page-chrome/logo/hero) and `assets/media/images/missing-orig/` (17 logo/WhatsApp/avatar/context bases). 0 zero-byte files, 0 HTML error pages, all fonts valid WOFF2, all images verified by byte-signature. Total ~72 MB. Server only ever served WordPress resized variants for these; we hold the source, so crops are regenerable.

| Listing | Hero | Gallery originals | Context |
|---|---|---|---|
| Luxury 1BR | `2025/12/Copy-of-1.webp` | DSC02637/43/58/61/73/76/82/85/94/97, DSC02703/21/24/36/44-HDR-scaled | DJI_0902-copy-scaled.png, DJI_0902/0913-scaled, uluwatu-temple-sunset-1024x682-1.jpeg |
| Palazzo | `2025/12/Pallazo-Estate-Villa.webp` | DSC06256/60/64/66/70/72/74/79/82/86/88/91/95/97/99, DSC06301/08/29/37-scaled | uluwatu-surf.jpg |
| 3-Bed (sale) | `2026/01/7.webp` | `2026/01/1…46.webp` (46) | uluwatu-bali-travel-guide.webp |
| Large 3-Bed (sale) | `2026/01/3-1.webp` | `2026/01/1-1…14-1.webp`, ALL-RIGHTS-RESERVED.webp | — |
| 2-Bed (sale) | (reuses Pallazo) | DSC062xx, `7-2.webp`, `3-1.webp` | uluwatu-bali-travel-guide.webp |
| Freehold land | `2026/01/7-2.webp` | `2026/01/1-2…15-1.webp` | — |
| **Shared/brand** | `2023/09/Beige@4x.png`, `Charcoal@4x.png`, `2025/12/Logo-Mark@4x.png`, `2023/09/logo2.png` | avatars: 4a63a71d…jpg, 90b4207c…jpg, premium_photo…avif, linkedin-sales…png | founder/team: WhatsApp-Image-2025-12-28…31-1-scaled.webp, WhatsApp-Image-2025-12-29…09.webp, sd.png |
| **Page hero stock** | pexels-fukajaz-12318687.webp (home) · pexels-pok-rie-33563-12848483-1.webp (invest) · pexels-ollivves-1078983-1.webp (our-villas) · pexels-quang-nguyen-vinh-222549-5118127.webp (services) | `2026/04/d735066193968e230ba32677d9120225.jpg` (services portrait) | |

⚠️ AI placeholder to purge: `Gemini_Generated_Image_rjapk5rjapk5rjap.webp` (appears on luxury-1br, palazzo, 3bed, 2bed, freehold galleries).

---

## H. CONTACT / DATA
- **Email:** Info@baliluxemanagement.com
- **Phone 1 / WhatsApp:** +62 822 3088 7516 · deep-link `https://api.whatsapp.com/send/?phone=6282230887516`
- **Phone 2:** +62 813 3914 946
- **Areas:** Canggu · Uluwatu · Ubud
- **Anchors referenced:** Savaya Bali · Melasti Beach · Nunggalan · Nyang Nyang · Bingin · Single Fin & Baked Café · Uluwatu temple

---

## I. REBUILD DECISIONS & GAPS (open items)
1. **Replace all `Gemini_Generated_Image` AI placeholders** with real photos (5 listings affected).
2. **No video/motion** currently — add drone/tour videos if available (big upgrade for a luxury brand).
3. **No rental prices** on the 2 rentals (Luxury 1BR, Palazzo) — intentional "enquire" model, or add nightly/monthly rates?
4. **"14 sq meters"** on Palazzo Estate — verify what it means (pool? plot?).
5. Home carousel shows **Luxury 1BR twice** — likely a config bug.
6. **Only 2 rentals** on `/our-villas/`; the 4 for-sale live under Sales. Confirm intended IA (rentals vs sales split).
7. **No blog** despite "blog stories" copy — add insights section or drop the copy.
8. **No floor plans, occupancy, or rate cards** on listings — collect these.
9. **Rewrite Privacy Policy** (currently ThemeREX boilerplate) to a real Bali-Luxe policy.
10. **Founder letter has no name** — confirm founder name/credentials.
11. **AI-assisted copy check** — copy reads well but several spots are generic; tighten brand voice + add specifics (years in operation, # of villas managed, guest reviews).
12. **No social/Google-reviews links** currently — add Instagram, booking/platform, review widgets for trust.
13. **Re-licence the 5 self-hosted woff2 fonts** or swap to a clean licensed pairing.
14. Product pages carry WooCommerce "Add to cart/wishlist/quick-view" semantics — for a luxury site, consider replacing cart UX with "Enquire"/"Schedule viewing" only.
15. **Fix the dead link `/yash-home-2/`** in the homepage HTML (404) — and decide what to do with the duplicate `/yash-home/` page (serves identical content to `/`).
16. **Video content does not exist** (the only video files in the WP library — 2 MP4s + 1 MP3 — all 404 / deleted). If the plan includes tours/footage, source files must be supplied.
17. **Purge theme-demo leftovers** — 261 of 389 WP media items are ThemeREX demo assets (`postNN-copyright`, `teamNN`, `ttmnNN`, `bgNN`, `imageNN`, `171_*`), plus stale "wellness-coach"/"health-products" layout template names. Clean before or during migration.
18. **Mine the vault** — `assets/media/images/` holds 57 unused real photos (team/founder portraits `a1`–`a3`, extra DSC/DJI frames beyond the live galleries, full logo swatch set, stock hero candidates) that could fill in thin sections (team page, gallery depth, hero A/B options).
19. **Add JSON-LD** — zero structured data on any page; build with Property/Service/Business schemas.
