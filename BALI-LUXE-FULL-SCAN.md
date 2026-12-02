# BALI LUXE MANAGEMENT — FULL SITE SCAN & REBUILD SPEC
**Source:** baliluxemanagement.com · **Scan date:** 10 Nov 2025
**Stack detected:** WordPress + WooCommerce (Elementor + theme `zensoul` / Avada-family) · Images served via `.webp` pipeline · Fonts woff2
**Media:** 0 videos · ~287 unique image URLs across the site (no motion content currently)

---

## 0. SITE MAP (all pages)

| # | Page | URL |
|---|------|-----|
| 1 | Home | `/` |
| 2 | Our Villas (rental inventory) | `/our-villas/` |
| 3 | About Us | `/about-us/` |
| 4 | Services | `/services-2/` |
| 5 | Sales / Invest in Bali | `/invest-in-bali/` |
| 6 | Privacy Policy | `/privacy-policy/` |
| 7 | Newsletter Popup (template) | `/newsletter-popup/` |
| 8–13 | Product (listing) pages — 6 villas/land | `/product/{slug}/` |
| 14–15 | Category archives | `/product-category/our-villas/` · `/product-category/sales/` |

**Nav (all pages):** Home · Our Villas · About Us · Services · Sales

**Property categories:** `Our Villas` (2 items — rental), `Sales` (4 items — for sale), `Uncategorized` (empty)

**Archives' controls:** sort (default/popularity/rating/latest/price ↑↓), category filter, rating filter (1–5★), price range (IDR 800,000 – 4,900,000,000), "Read More", "Quick view", "Add to Wishlist", "Clear all", "Filters" button

---

## 1. GLOBAL / RECURRING BLOCKS (every page)

### Quick Contact block
- Heading: "Quick contact" / "Let's start a conversation"
- Body: "Whether you're an owner exploring professional management or a guest planning a stay, our team will respond with clarity and care. Your enquiry is handled personally and with discretion. We'll respond promptly with relevant details and availability."
- Sub: "We just need few details" / "want to connect instantly"
- CTA: "Chat on WhatsApp" → `https://api.whatsapp.com/send/?phone=6282230887516`

### Testimonials ("guest impressions")
1. **Ayu P. (Villa Owner):** "Their management approach is transparent and efficient. I've seen consistent occupancy and better revenue without daily involvement. It's truly a hassle-free partnership."
2. **Thomas H. (Villa Owner):** "Partnering with this team has been a great decision for my villa business. They handle operations professionally and ensure high guest satisfaction. My bookings and reviews have improved significantly."

### Footer CTA
- "Managing Villas with Precision, Care & Clarity." / "Say Hello"
- Mail: **Info@baliluxemanagement.com**
- Phone: **+6282230887516** · alternate **+628133914946** (`tel:` links)
- Nav repeated + "Bali Luxe Management © 2026. All rights reserved."
- "Subscribe for the updates!" (newsletter popup)

### "Our Villas" property-card band (appears on About, Services, etc.)
Shows all 6 properties with "VIEW NOW" (see §3 for per-property details).

---

## 2. HOME PAGE (`/`) — section by section

1. **Hero**
   - Eyebrow: "A reputation built on trust, not promises."
   - H: "Professional Villa Management & Hospitality in Bali"
   - Trust badge: "Trusted by Owners & Guests" + 5-star row

2. **OUR VILLAS** — "A Curated Collection of Well-Managed Villas"
   - Paginated card carousel (Page 1 / Page 2 via `?e-page-9e2824a=2`)
   - Card 1: **Luxury 1BR Villa** — "1 Bed · En-Suite · Private Pool" → VIEW NOW
   - Card 2: **Palazzo Estate** — "3 Bed · En-Suite · 14 sq meters" → VIEW NOW
   - Card 3: **Luxury 1BR Villa** (repeat)

3. **ABOUT BALI LUXE MANAGEMENT** — "Structured Management. Thoughtful Service."
   - "Bali Luxe Management is a Bali-based villa management and hospitality company. We work with owners, developers, and investors who value structure, reliability, and long-term care — while creating private, comfortable, and considered stays for guests. Measured by design. Strong systems. Experienced teams. Clear communication."
   - 4 pillars: **Operational Excellence · Owner-Led Strategy · Dedicated Maintenance · Thoughtful Service**

4. **Villa MANAGEMENT** band — "For owners who value reliability, clarity, and professional oversight… staffing and maintenance to guest coordination and reporting. Delivered with consistency and discretion." → "Explore Villa Management"

5. **Villa Rentals** band — "Professionally managed homes across Bali's most considered locations… Guests enjoy calm, private stays supported by thoughtful service and seamless coordination — without the noise of a booking platform." → "Explore Villa Rentals"

6. **Our Believe (typo on site)** — "To us, true luxury lives in connection — between people, places, and experiences. Each celebration, stay, or voyage we create is rooted in authenticity and detail — designed not to impress, but to move." + "Letter from the founder"

7. **REAL ESTATE SALES** — "Explore a carefully curated collection of villas, residences, and investment opportunities across Bali's most sought-after locations… aligned with your lifestyle, objectives, and long-term vision… transparent advice and end-to-end support." → "Explore Properties"
   - Property types: **Villas · Commercial Spaces · Land · Resale Properties**

8. **Quick contact** (see §1)

9. **Why Choose Bali Luxe Management** — "Professional Villa Management, Without the Noise"
   - **Operational excellence** — "From daily operations to maintenance, staffing, and guest coordination, every detail is managed with discipline and clarity — quietly, behind the scenes."
   - **Owner-Aligned approach** — "We work as long-term partners to villa owners and developers, prioritising asset care, transparency, and sustainable performance over scale. Considered Guest Experience — Luxury, to us, is ease. Seamless arrivals, attentive service, and villas that feel private, calm, and genuinely well managed."
   - **Trusted local teams** — "Our on-ground teams bring local knowledge, consistency, and care — ensuring standards are met every day, not just promised."
   - CTA: "More about us"

10. **Newsletter band** — "Get the best blog stories into your inbox!" + "Managing Villas with Precision, Care & Clarity."

---

## 3. THE 6 PROPERTY LISTINGS (complete data)

> ⚠️ **Rebuild note:** several listing galleries contain **AI-generated placeholder images** (filename pattern `Gemini_Generated_Image_rjapk5rjapk5rjap.webp`). Replace with real photos before launch.
> ⚠️ On the **About Us** and **Services** pages, the "our villas" card band shows **all 6 properties** (2 rentals + 4 for-sale), each with "VIEW NOW" — a mix the current site doesn't segment.

### RENTAL portfolio (category: Our Villas — no prices published)

**3.1 Luxury 1BR Villa** — `/product/luxury-1br-villa/`
- Tagline: "Refined island living moments from Nyang Nyang Beach"
- Location: **Uluwatu, Bali** · chips: 1 Bed · En-Suite · Private Pool
- Type: luxury one-bedroom pool villa, "Balinese-chic", designed for longer stays
- Highlights:
  - Spacious upstairs bedroom with natural light & A/C
  - Open-plan living and dining area
  - Fully equipped kitchen for everyday living
  - Fast Wi-Fi, weekly linen change & regular cleaning
  - Private entrance and secure setting
  - Private swimming pool set within a lush garden
  - Cozy outdoor lounge for morning coffee / evening drinks
- Nearest distances: 3 min Nunggalan Beach · 7 min Nyang Nyang Beach · 13 min Bingin Beach · 13 min Single Fin & Baked Café
- CTA: "ENQUIRE NOW" (→ #), "Enquire About This Villa"
- Gallery: `Copy-of-1.webp` (hero) + DSC026xx–027xx HDR photos + DJI drone shots (DJI_0902, DJI_0913) + uluwatu-temple-sunset

**3.2 Palazzo Estate** — `/product/palazzo-estate/`
- Tagline: "Luxury 3-Bedroom Villa with Rooftop Ocean & Sunset Views"
- Location: **Uluwatu, Bali** (quieter side) · chips: 3 Bed · En-Suite · 14 sq meters
- Body: "This spacious 3-bedroom villa combines modern design with tropical charm, offering breathtaking ocean, sunset, and sunrise views from its private rooftop lounge. Perfect for families, groups of friends, or long-term travelers."
- Features: 3 bedrooms w/ en-suite & A/C · open-plan living, high ceilings, natural light · fully equipped modern kitchen · fast Wi-Fi, weekly cleaning, private parking · private pool in lush greenery · rooftop terrace, panoramic ocean views (sunrise + sunset)
- Nearest distances: 3 min Nunggalan Beach · 5 min Nyang Nyang Beach · 10 min Bingin Beach · 10 min Single Fin & Baked Café
- Gallery: `Pallazo-Estate-Villa.webp` (hero) + DSC062xx–063xx photos + uluwatu-surf.jpg

### FOR SALE (category: Sales — prices in IDR + USD indicative)

**3.3 3-Bedroom Rooftop Ocean View Villa for Sale** — `/product/3-bedroom-rooftop-ocean-view-villa-for-sale/`
- **Freehold** · Uluwatu, Bali
- **Price: IDR 4,700,000,000 (~$290,000 indicative)**
- Land: 267.50 m² · Building ground: 224.31 m² · Upper floor: 85 m²
- 3 bedrooms · 4 bathrooms · private pool · rooftop terrace w/ ocean view · open-plan living/dining · fully furnished · move-in ready · **PDIM included**
- Highlights: "Rare rooftop ocean view at this price point" · "Turnkey with immediate rental potential" · "Positioned for premium short-term rentals" · "No construction or delivery risk"
- Location: 3 min to Savaya Bali · 5 min to Melasti Beach
- CTA: "Schedule a viewing" / "Interested in This Property"
- Gallery: `2026/01/1–46.webp` (46 images) + uluwatu-bali-travel-guide

**3.4 Large 3-Bedroom Private Pool Villa for Sale** — `/product/large-3-bedroom-private-pool-villa-for-sale/`
- **Freehold** · Uluwatu, Bali
- **Price: IDR 4,900,000,000 (~$300,000 indicative)**
- Land: 294.64 m² · Building ground: 209.85 m² · Upper: 90.86 m²
- 3 bedrooms · 4 bathrooms · private pool · open-plan living/dining · **unfurnished** · **no ocean view, no rooftop** · fully completed, ready for immediate use · PDIM included
- Highlights: larger land than the ocean-view unit · "ideal for long-term living or tailored furnishing" · strong rental demand · "excellent value for size and build quality"
- Location: 3 min Savaya Bali · 5 min Melasti Beach
- Gallery: `2026/01/1-1–14-1.webp` + `ALL-RIGHTS-RESERVED.webp` + travel-guide image

**3.5 Freehold Land for Sale in Melasti, Uluwatu – 180° Ocean View** — `/product/freehold-land-for-sale-in-melasti-uluwatu-180-ocean-view/`
- Label: "Ocean View Land" · **Freehold**
- **Price: IDR 800,000 per are · 1,500 sqm (15 are)** · 180° ocean view
- Access: 3 min to Savaya · 5 min to Melasti Beach
- Highlights: prime in fast-growing luxury area · wide ocean views for premium development · strong long-term investment potential · close to attractions/infrastructure
- Body: "dramatic limestone cliffs, white-sand beaches, and upscale developments… Savaya Bali just 3 minutes away, Melasti Beach just 5 minutes"
- Gallery: `2026/01/1-2–15-1.webp` + `7-2.webp` hero

**3.6 2-Bed Villa Rooftop Ocean View For Sale** — `/product/2-bed-villa-rooftop-ocean-view-for-sale/`
- **Leasehold 30 yrs · Handover: June 2026** · Uluwatu, Bali
- **Price: IDR 4,400,000,000 (~$270,000 indicative)**
- 2 bedrooms (built-in wardrobes, A/C) · 3 bathrooms (premium fixtures)
- Bright open-plan living/dining, high ceilings · fully equipped modern kitchen · private pool w/ landscaped garden · rooftop terrace (ocean, sunrise & sunset views) · fast Wi-Fi, weekly cleaning, private parking
- Highlights: fully furnished, immediate occupancy · private pool + garden · modern tropical architecture · spectacular rooftop terrace
- Nearest distances: ~3 min Nunggalan · ~5 min Nyang Nyang · ~10 min Bingin · ~10 min Baked Café / Single Fin / sunset bars
- Gallery: DSC062xx–063xx + `7-2.webp`, `3-1.webp` + travel-guide

---

## 4. ABOUT US (`/about-us/`)

- H: "Bali Luxe Property Management" / "Professional villa management, built on structure and trust"
- Intro: "full-spectrum villa management for owners who value clarity, consistency, and long-term asset care… protecting the value of your property while creating exceptional guest experiences"
- **Who We Are** — "Structured management. Thoughtful hospitality. Trusted results." · operates across **Canggu, Uluwatu, and Ubud** · "Rather than chasing scale, we focus on well-managed portfolios, strong internal processes, and long-term partnerships."
- **Our Approach** — 4 pillars: **Structure** ("clear systems, defined responsibilities, consistent standards") · **Transparency** ("regular reporting, open communication, full visibility") · **Experience** ("on-ground operational knowledge guiding decisions, not assumptions") · **Consistency** ("reliable execution that protects both the guest experience and the owner's investment")
- **Our Values**: Transparency · Quality ("high standards across housekeeping, maintenance, guest service") · Data-Informed Decisions · Collaboration ("in-house team + trusted local partners") · Accountability
- **Letter from the Founder** section (founder photo, image dated 29 Dec 2025)
- CTA: "Connect with us"

## 5. SERVICES (`/services-2/`)

- Intro: "end-to-end villa management designed to protect your asset, simplify ownership… clarity, reliability, and long-term performance" for owner-occupied, rental-focused, or mixed villas
- **4 core service lines:**
  1. **Property Management** — complete day-to-day: well-maintained, compliant, guest-ready
  2. **Rental & Revenue Management** — "sustainable income and quality guests, not short-term spikes"
  3. **Premium Guest Services** — preparation, responsiveness, attention to detail
  4. **Owner Services** — "make ownership seamless and stress-free"
- **Process (4 steps):** Initial Consultation → Tailored Management Plan → Onboarding & Setup → Ongoing Management & Reporting
- **Home Staging & Interior Styling** (standalone or part of full setup; pricing on request):
  - Styling and furniture guidance
  - Property preparation for rental readiness
  - Finishing touches and decorative detailing
  - Curated décor selection
  - CTA: "Inquire Now"
- **Target clients:** private villa owners · owners living overseas · long-term asset holders
- **Sales/Investment guidance** offered for: Villas · Commercial Spaces · Land · Resale Properties

## 6. INVEST IN BALI / SALES (`/invest-in-bali/`)
- H: "Find the Right Property in Bali — With Confidence"
- Search field + 4 property cards (3.3–3.6 above, no prices on this page, "VIEW NOW")
- Testimonials + Quick contact

---

## 7. MEDIA ASSET INVENTORY (original-size files, per listing)

Base URL: `https://baliluxemanagement.com/wp-content/uploads/`

### Luxury 1BR Villa
- Hero: `2025/12/Copy-of-1.webp`
- Gallery: `2025/12/DSC02637-HDR`, `DSC02643-HDR`, `DSC02658-HDR`, `DSC02661-HDR`, `DSC02673-HDR`, `DSC02676-HDR`, `DSC02682-HDR`, `DSC02685-HDR`, `DSC02694-HDR`, `DSC02697-HDR`, `DSC02703-HDR`, `DSC02721-HDR`, `DSC02724-HDR`, `DSC02736-HDR`, `DSC02744-scaled` (all `.webp`)
- Drone: `2025/12/DJI_0902-copy-scaled.png`, `DJI_0902-scaled.webp`, `DJI_0913-scaled.webp`
- Context: `2025/12/uluwatu-temple-sunset-1024x682-1.jpeg`
- ⚠️ `Gemini_Generated_Image_rjapk5rjapk5rjap.webp` (AI placeholder)

### Palazzo Estate
- Hero: `2025/12/Pallazo-Estate-Villa.webp`
- Gallery: `2025/12/DSC06256, 06260, 06264, 06266, 06270, 06272, 06274, 06279, 06282, 06286, 06288, 06291, 06295, 06297, 06299, 06301, 06308, 06329, 06337` (all `-scaled.webp`)
- Context: `2025/12/uluwatu-surf.jpg`
- ⚠️ Gemini placeholder

### 3-Bed Rooftop (Sale)
- Hero: `2026/01/7.webp` · Gallery: `2026/01/1.webp … 2026/01/46.webp` (46 frames)
- Context: `2026/01/uluwatu-bali-travel-guide.webp`
- ⚠️ Gemini placeholder

### Large 3-Bed Private Pool (Sale)
- Hero: `2026/01/3-1.webp` · Gallery: `2026/01/1-1.webp … 14-1.webp` · `2026/01/ALL-RIGHTS-RESERVED.webp`
- ⚠️ Gemini placeholder

### Freehold Land Melasti (Sale)
- Hero: `2026/01/7-2.webp` · Gallery: `2026/01/1-2.webp … 15-1.webp`

### 2-Bed Rooftop (Sale)
- Gallery reuses `Pallazo-Estate-Villa.webp` + DSC062xx set + `2026/01/7-2.webp` + `3-1.webp` + travel-guide
- ⚠️ Gemini placeholder

### Shared / brand assets (all pages)
- `2023/09/Beige@4x.png` · `2023/09/Charcoal@4x.png` (swatches / patterns)
- `2025/12/4a63a71d2a7cb3fc29067aa669580960.jpg` + `90b4207cc8c6a23d9a09ababd65af4c8.jpg` (testimonial avatars, ~240×300)
- `2025/12/WhatsApp-Image-2025-12-28-at-22.09.31-1-scaled.webp` (team/founder) · `WhatsApp-Image-2025-12-29-at-23.24.09.webp` (founder letter)
- `2025/12/sd.png` (team/owner group photo)
- `2025/12/linkedin-sales-solutions-pAtA8xe_iVM-unsplash.png` (avatar)
- `2025/12/premium_photo-1688572454849-4348982edf7d.avif` (avatar)
- `2026/01/pexels-fukajaz-12318687.webp` (home hero) · `pexels-pok-rie-33563-12848483-1.webp` (invest hero) · `pexels-ollivves-1078983-1.webp` (our-villas) · `pexels-quang-nguyen-vinh-222549-5118127.webp` (services)
- `2026/04/d735066193968e230ba32677d9120225.jpg` (services portrait)

**Full raw URL dump:** `~/tmp/baliluxe/media_all.txt` (313 lines incl. resizes) · `media_inventory.json` (per-page originals)

---

## 8. CONTACT / BRAND DATA
- **Email:** Info@baliluxemanagement.com
- **Phone 1 (primary / WhatsApp):** +62 822 3088 7516 · WhatsApp deep-link: `https://api.whatsapp.com/send/?phone=6282230887516`
- **Phone 2:** +62 813 3914 946
- **Coverage areas:** Canggu · Uluwatu · Ubud
- **Copyright line:** "Bali Luxe Management © 2026. All rights reserved."
- **Taglines:** "A reputation built on trust, not promises." / "Managing Villas with Precision, Care & Clarity." / "Find Your Dream Home in Bali"

## 9. REBUILD GAPS & DECISIONS NEEDED
- [ ] Replace **AI-generated placeholder images** (Gemini files) with real photography — affects 4 of 6 listings
- [ ] **No video/motion content** on the current site — opportunity for drone/tour videos if available
- [ ] No prices on rental villas (Luxury 1BR, Palazzo Estate) — intentional or to be added?
- [ ] "14 sq meters" chip on Palazzo Estate looks like a data error — verify (likely pool or plot size)
- [ ] Home page shows Luxury 1BR twice in carousel — intentional?
- [ ] 2 rental + 4 sale properties = 6 total; only 2 shown on `/our-villas/` (rentals). The 4 for-sale live under Sales archive — confirm intended IA
- [ ] No blog (despite "blog stories" newsletter copy) — add blog/insights section?
- [ ] No floor plans, occupancy numbers, or rate cards on listing pages — collect these
- [ ] Privacy Policy page exists but content not scanned into this spec — pull before launch
- [ ] Founder letter has no name on the page — confirm founder name/credentials to include
