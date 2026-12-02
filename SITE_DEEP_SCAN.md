# Bali LUXE Management — Deep Site Scan & Redevelopment Spec
**Source:** https://baliluxemanagement.com (scanned Nov 10)
**Purpose:** Complete content + structure inventory to support redevelopment without losing any detail.

---

## 1. Tech Stack (current site)
| Layer | What's running |
|---|---|
| CMS | WordPress 6.9.11 |
| E-commerce | WooCommerce 10.7.0 (products = villa/property listings) |
| Theme | **Zensoul** (ThemeREX) + `zensoul-child` |
| Page builder | Elementor 4.3.5 |
| Plugins | Advanced Popups, MetForm, ti-woocommerce-wishlist, woo-smart-quick-view, pro-elements, Happy Elementor Addons, wp-whatsapp, trx_addons |
| Fonts | WOFF2 served from `wp-content/uploads/al_opt_content/FONT/` (self-hosted: 4 font files) |
| Optimization | "al_opt_content" (Avada-style image/font optimizer), `.webp.bv.webp` image pipeline |
| Analytics | Site Kit by Google 1.187.0 |
| Newsletter | Mailchimp via `[mc4wp_form id="461"]` (popup + footer block) |
| Video | **None** — no `<video>`, no iframes, no YouTube/Vimeo embeds anywhere |
| Structured data | No JSON-LD |

---

## 2. Information Architecture
**Nav (all pages):** Home · Our Villas · About Us · Services · Sales (all-caps logo wordmark "Bali Luxe Management")

| URL | Type | Notes |
|---|---|---|
| `/` | Home | |
| `/our-villas/` | Page | Grid of 2 rental villas + search + testimonials + contact |
| `/about-us/` | Page | |
| `/services-2/` | Page | |
| `/invest-in-bali/` | Page (titled "Sales") | 4 for-sale properties |
| `/privacy-policy/` | Page | ⚠️ Still stock ThemeREX template text (mentions ThemeREX, Envato, Ticksy) — must be rewritten |
| `/newsletter-popup/` | Page | Popup template holder (Mailchimp form 461) |
| `/product/luxury-1br-villa/` | Product (rental) | |
| `/product/palazzo-estate/` | Product (rental) | |
| `/product/2-bed-villa-rooftop-ocean-view-for-sale/` | Product (sale) | |
| `/product/3-bedroom-rooftop-ocean-view-villa-for-sale/` | Product (sale) | |
| `/product/large-3-bedroom-private-pool-villa-for-sale/` | Product (sale) | |
| `/product/freehold-land-for-sale-in-melasti-uluwatu-180-ocean-view/` | Product (sale) | |
| `/product-category/our-villas/` | Archive | 2 results |
| `/product-category/sales/` | Archive | 4 results |
| `/yash-home-2/` | ⚠️ **404** — dead link still in header HTML |
| `/?e-page-9e2824a=2` | Elementor preview link | Ignore |

**Categories:** `Our Villas` (2 items), `Sales` (4 items), `Uncategorized` (empty).

---

## 3. Global Components

### 3.1 Header
- Logo: `wp-content/uploads/2025/12/Logo-Mark@4x.png` (+ 120×120 variant)
- Links: Home, Our Villas, About Us, Services, Sales
- Mobile: "menu" panel with same items + "Close"

### 3.2 Quick Contact block (appears on **every** page)
- Heading: "Quick contact" / "Let's start a conversation"
- Body: "Whether you're an owner exploring professional management or a guest planning a stay, our team will respond with clarity and care. Your enquiry is handled personally and with discretion. We'll respond promptly with relevant details and availability."
- Form heading: "We just need few details" → **ENQUIRY FORM fields:**
  1. "How should we address you?" (name)
  2. "Where can we reach you?" (email/phone)
  3. "Where we can connect instantly with you" (WhatsApp)
  4. Button: "Send Message"
- WhatsApp button: "want to connect instantly / Chat on WhatsApp" → `wa.me` link to `6282230887516`

### 3.3 Testimonials block (recurring: home, about, services, our-villas, invest, and every product page)
- Heading: "guest impressions" (some pages) / "CLient Feedbacks" (sale pages — typo in source)
1. "Their management approach is transparent and efficient. I've seen consistent occupancy and better revenue without daily involvement. It's truly a hassle-free partnership." — **Ayu P. (Villa Owner)**
2. "Partnering with this team has been a great decision for my villa business. They handle operations professionally and ensure high guest satisfaction. My bookings and reviews have improved significantly." — **Thomas H. (Villa Owner)**

### 3.4 Footer (all pages)
- "Managing Villas with Precision, Care & Clarity."
- "Say Hello"
  - ✉️ Mail Us At : **Info@baliluxemanagement.com**
  - ☎︎ Call Us At : **+6282230887516**
- Menu: Home / Our Villas / About Us / Services / Sales
- "Bali Luxe Management © 2026. All rights reserved."
- "Subscribe for the updates!" (Mailchimp block)

### 3.5 Contact numbers (used across site)
- WhatsApp / primary phone: **+62 822 3088 7516** (also `tel:` links)
- Secondary phone: **+62 813 3914 946** (footer tel link)
- Email: **Info@baliluxemanagement.com**

---

## 4. HOME PAGE (`/`) — section by section

### 4.1 Hero
- Eyebrow: "A reputation built on trust, not promises."
- H2: "Professional Villa Management & Hospitality in Bali"
- Badge: "Trusted by Owners & Guests ★★★★★"
- Two CTAs: **Villa Rentals** · **Villa management**

### 4.2 OUR VILLAS (rental carousel, 2 pages)
- H2 "OUR VILLAS" / sub "A Curated Collection of Well-Managed Villas"
- Card 1: **Luxury 1BR Villa** — "1 Bed · En-Suite · Private Pool" — VIEW NOW
- Card 2: **Palazzo Estate** — "3 Bed · En-Suite · 14 sq meters" (⚠️ odd spec value) — VIEW NOW
- Card 3: Luxury 1BR Villa (duplicate slot in carousel)
- Carousel: Previous / Page 1 / Page 2 / Next

### 4.3 ABOUT BALI LUXE MANAGEMENT
- H2 "ABOUT BALI LUXE MANAGEMENT" / sub "Structured Management. Thoughtful Service."
- Body: "Bali Luxe Management is a Bali-based villa management and hospitality company. We work with owners, developers, and investors who value structure, reliability, and long-term care—while creating private, comfortable, and considered stays for guests. Measured by design. Strong systems. Experienced teams. Clear communication."
- 4 pillars (H4): **Operational Excellence · Owner-Led Strategy · Dedicated Maintenance · Thoughtful Service**

### 4.4 Villa MANAGEMENT band
- H2 "Villa MANAGEMENT"
- "For owners who value reliability, clarity, and professional oversight. We partner with villa owners, developers, and investors to manage high-quality assets with structure, transparency, and long-term care. Our focus is operational excellence from staffing and maintenance to guest coordination and reporting delivered with consistency and discretion."
- CTA: "Explore Villa Management"

### 4.5 villa rentals band
- H2 "villa rentals"
- "Professionally managed homes across Bali's most considered locations. Our villa portfolio is carefully selected for exceptional quality, prime location, and the consistent care with which each home is maintained and presented. Guests enjoy calm, private stays supported by thoughtful service and seamless coordination — without the noise of a booking platform."
- CTA: "Explore Villa Rentals"

### 4.6 OUr believe (typo in source)
- H2 "OUr believe"
- H4: "To us, true luxury lives in connection — between people, places, and experiences. Each celebration, stay, or voyage we create is rooted in authenticity and detail — designed not to impress, but to move."
- H6 "Letter from the founder"

### 4.7 REAL ESTATE SALES band
- "Explore a carefully curated collection of villas, residences, and investment opportunities across Bali's most sought-after locations. We guide you toward the right property — aligned with your lifestyle, objectives, and long-term vision — through transparent advice and end-to-end support."
- Line: "Villas · Commercial Spaces · Land · Resale Properties"
- H2 "REAL ESTATE SALES" / "Find Your Dream Home in Bali"
- CTA: "Explore Properties"

### 4.8 Quick contact → 4.9 Testimonials → 4.10 why choose band
- H2 "why choose bali luxe management" / "Professional Villa Management, Without the Noise"
  - **Operational excellence** — "From daily operations to maintenance, staffing, and guest coordination, every detail is managed with discipline and clarity — quietly, behind the scenes."
  - **owner - Aligned approach** — "We work as long-term partners to villa owners and developers, prioritising asset care, transparency, and sustainable performance over scale. Considered Guest Experience Luxury, to us, is ease. Seamless arrivals, attentive service, and villas that feel private, calm, and genuinely well managed."
  - **trusted local teams** — "Our on-ground teams bring local knowledge, consistency, and care — ensuring standards are met every day, not just promised."
  - CTA "More about us"

### 4.11 Newsletter block
- "Get the best blog stories into your inbox!" + "Managing Villas with Precision, Care & Clarity."
- Inputs: "Join Our Newsletter" / "Enter your email to receive info on new properties." → buttons "SUBSCRIBE NOW" / "Subscribe Now"

---

## 5. ABOUT US (`/about-us/`)
- H2 "Bali Luxe Property Management" / "Professional villa management, built on structure and trust"
- "At Bali Luxe Property Management, we provide professional, full-spectrum villa management for owners who value clarity, consistency, and long-term asset care. We manage luxury villas across Bali with a structured approach — combining experienced teams, clear systems, and thoughtful hospitality. Our focus is not just on day-to-day operations, but on protecting the value of your property while creating exceptional guest experiences."
- "OUr believe" band (same H4 + "Letter from the founder" link)
- CTA "COnnect with us"

### Who We Are
- "Structured management. Thoughtful hospitality. Trusted results."
- "We are a Bali-based villa management company working with private owners, developers, and investors across **Canggu, Uluwatu, and Ubud**."
- "Our team brings together local operational expertise and international hospitality standards, ensuring every villa is managed with precision, accountability, and care."
- "Rather than chasing scale, we focus on well-managed portfolios, strong internal processes, and long-term partnerships."

### Our Approach — "built on four pillars:"
1. **Structure** — "Clear systems, defined responsibilities, and consistent standards across every villa."
2. **Transparency** — "Regular reporting, open communication, and full visibility into operations and perfo…" (⚠️ truncated in source — "performance")
3. **Experience** — "Years of on-ground operational knowledge guiding decisions, not assumptions."
4. **Consistency** — "Reliable execution that protects both the guest experience and the owner's investment."

### Our values
1. **Transparency** — "Owners stay informed with clear updates and straightforward reporting."
2. **Quality** — "High standards across housekeeping, maintenance, and guest service."
3. **Data-Informed Decisions** — "Pricing, performance, and strategy guided by experience and market insight."
4. **Collaboration** — "A skilled in-house team working closely with trusted local partners."
5. **Accountability** — "We take responsibility for results and stand behind our work."

### our villas band (same as home, but showing all 6 properties)
- "A Curated Collection of Well-Managed Villas / Discover a curated collection of villas across Bali's most sought-after locations. Each property is professionally managed, thoughtfully maintained, and prepared to deliver a seamless stay — whether for a short escape or an extended retreat."
- CTA "Explore all villas"
- Cards: 2-Bed Villa Rooftop Ocean View For Sale · Freehold Land (Melasti) · Large 3-Bed Private Pool · 3-Bed Rooftop Ocean View · Luxury 1BR (1 Bed/En-Suite/Private Pool) · Palazzo Estate (3 Bed/En-Suite/14 sq meters)

Then Quick contact + footer blocks.

---

## 6. SERVICES (`/services-2/`)
- H2 "services" / "Complete Villa Management Solutions"
- "Owning a villa in Bali should feel rewarding — not demanding. At Bali Luxe Property Management, we provide end-to-end villa management designed to protect your asset, simplify ownership, and ensure your property operates at a consistently high standard. Whether your villa is owner-occupied, rental-focused, or a mix of both, our services are built to deliver clarity, reliability, and long-term performance."

### Numbered service blocks
01 **Property Management** — "Full Operational Care for Your Villa / Our core service covers the complete day-to-day management of your property, ensuring it remains well-maintained, compliant, and guest-ready at all times."
02 **Rental & Revenue Management** — "Strategic Performance for Rental Villas / For owners who choose to rent their villas, we offer structured revenue management focused on sustainable income and quality guests, not short-term spikes."
03 **Premium Guest Services** — "Thoughtful Hospitality That Elevates Every Stay / Exceptional guest experiences come from preparation, responsiveness, and attention to detail."
04 **Owner Services** — "Support Designed Around You / We work with owners as long-term partners, providing services that make ownership seamless and stress-free."

### How Our Management Works ("key processes")
1. **Initial Consultation** — "We understand your property, goals, and expectations."
2. **Tailored Management Plan** — "Services are aligned to your villa's needs — owner-use, rental, or mixed."
3. **Onboarding & Setup** — "Operational systems, teams, and standards are implemented."
4. **Ongoing Management & Reporting** — "Consistent execution with clear communication and reporting."

### HOME STAGING and Interior STYLING
- "Thoughtful design and refined detail. A curated styling service designed to elevate your property's visual appeal, creating a refined and inviting atmosphere that enhances guest experience and booking potential. Available as a standalone service or as part of a complete property setup. Pricing available upon request. Let's discuss how we can elevate your property presentation."
- CTA "Inquire Now"
- 4 items: **Styling and Furniture Guidance · Property preparation for rental readiness · Finishing touches and decorative detailing · Curated décor selection to elevate overall aesthetic appeal**

### Who Our Services Are For
- "Private villa owners" · "Tailored Management Plan" · "Owners living overseas" · "Long-term asset holders focused on property care"

Then testimonials, "why choose bali luxe management" band (3 points as on home), "invest in real estate" band (sales copy: "Find Your Dream Home in Bali / Explore Properties"), Quick contact, OUR VILLAS band (all 6), footer.

---

## 7. OUR VILLAS page (`/our-villas/`)
- H2 "Our Villas" / "A Curated Collection of Well-Managed Villas" + Search field
- Cards: Luxury 1BR Villa (1 Bed · En-Suite · Private Pool), Palazzo Estate (3 Bed · En-Suite · 14 sq meters)
- "guest impressions" (testimonials), Quick contact, footer

## 8. INVEST IN BALI page (`/invest-in-bali/`) — internal title "Sales"
- H2 "invest in bali" / "Find the Right Property in Bali — With Confidence" + Search
- 4 cards (no spec sublines on this page, just names + VIEW NOW):
  2-Bed Villa Rooftop Ocean View For Sale · Freehold Land for Sale in Melasti, Uluwatu – 180° Ocean View · Large 3-Bedroom Private Pool Villa for Sale · 3-Bedroom Rooftop Ocean View Villa for Sale
- "guest impressions" (testimonials), Quick contact, footer

---

## 9. PROPERTY LISTINGS (6) — full detail

### 🏝 RENTAL (category: Our Villas, no prices)

#### 9.1 Luxury 1BR Villa — `/product/luxury-1br-villa/`
- H1 + tagline: "Refined island living moments from Nyang Nyang Beach"
- Badge: **ULUWATU** · CTA "ENQUIRE NOW"
- Spec chips: 1 Bed · En-Suite · Private Pool
- **ABOUT THE VILLA** ("its more than a stay" — typo "its"):
  "Discover a refined Uluwatu retreat designed for relaxed coastal living. This luxury one-bedroom pool villa blends modern comfort with Balinese-chic details, creating a peaceful home base just moments from Bali's most beautiful beaches. Thoughtfully designed for longer stays, the villa offers a bright open-plan layout, private outdoor spaces, and all the essentials for living well in Uluwatu — whether you're here to surf, unwind, or work remotely."
- **Highlights:** Spacious upstairs bedroom with natural light & A/C · Open-plan living and dining area · Fully equipped kitchen for everyday living · Fast Wi-Fi, weekly linen change & regular cleaning · Private entrance and secure setting
- **Outdoor Living:** Private swimming pool set within a lush garden · Cozy outdoor lounge for morning coffee or evening drinks · Quiet, sun-filled space to relax after a day exploring the coast
- **The Experience** — "Designed for those who seek more than a stay."
- **VILLA LOCATION** ("your private address in bali") — Uluwatu, Bali:
  "Located in a tranquil pocket of Uluwatu, the villa is surrounded by dramatic cliffs, open landscapes, and some of Bali's most untouched beaches. Known for its relaxed pace and natural beauty, this area offers privacy while staying close to surf spots, cafés, and iconic coastal destinations"
  - 3 min → Nunggalan Beach (hidden cliffside gem)
  - 7 min → Nyang Nyang Beach (white sand & surf)
  - 13 min → Bingin Beach (surf breaks & beach cafés)
  - 13 min → Single Fin & Baked Café (sunsets & brunch)
- **Enquire About This Villa** — "Thoughtful Stays Begin with a Conversation / Whether you're planning a private escape or a longer stay, our team will guide you through availability, details, and next steps with clarity and care." → "Enquire Now" form button
- Gallery: ~18 unique photos (DSC026xx–DSC027xx HDR, DJI_0902/0913 drone shots, uluwatu-temple-sunset)
- Related: Luxury 1BR Villa (carousel) + "explore more properties"

#### 9.2 Palazzo Estate — `/product/palazzo-estate/`
- H1 + tagline: "Luxury 3-Bedroom Villa with Rooftop Ocean & Sunset Views"
- Badge: **ULUWATU** · CTA "ENQUIRE NOW"
- Spec chips: 3 Bed · En-Suite · "14 sq meters" (⚠️ likely a data error)
- **ABOUT THE VILLA:** "Discover the ultimate Uluwatu escape at Palazzo Estate. This spacious 3-bedroom villa combines modern design with tropical charm, offering breathtaking ocean, sunset, and sunrise views from its private rooftop lounge. Perfect for families, groups of friends, or long-term travelers seeking a luxurious home in Bali."
- **Highlights:** 3 spacious bedrooms with en-suite bathrooms & A/C · Open-plan living with high ceilings and natural light · Fully equipped modern kitchen · Fast Wi-Fi, weekly cleaning, and private parking
- **Outdoor Living:** Private pool surrounded by lush greenery · Rooftop terrace with panoramic ocean views · Perfect spot for morning sunrises & evening sunset
- **VILLA LOCATION:** "Set in the quieter side of Uluwatu, the villa is surrounded by dramatic cliffs, open landscapes, and some of Bali's most untouched beaches. The area is known for its natural beauty, laid-back rhythm, and easy access to both hidden coves and well-loved surf spots — offering privacy without isolation."
  - 3 min → Nunggalan Beach · 5 min → Nyang Nyang Beach · 10 min → Bingin Beach · 10 min → Single Fin & Baked Café
- Gallery: ~20 photos (DSC062xx–DSC063xx, Pallazo-Estate-Villa hero — note "Pallazo" typo in filename)
- Enquire form + related carousel

### 🏷 FOR SALE (category: Sales, with prices)

Common sale-page structure: H1 → title line → location badge → **IDR price** + USD "indicative only" → "Schedule a viewing" button → Property Overview ("its more than an Asset") → Visual Showcase → Property Highlights (bullets) → Property location (narrative) → "CLient Feedbacks" (⚠️ typo) → "Interested in This Property — Local insight. Transparent guidance. Get transparent advice and full details from our local Bali experts." → Related Properties carousel.

#### 9.3 3-Bedroom Rooftop Ocean View Villa for Sale — `/product/3-bedroom-rooftop-ocean-view-villa-for-sale/`
- Title: "Freehold Property" · "Bali, Uluwatu"
- **IDR 4,700,000,000.00 / $290,000 (indicative only)**
- Sizes: LT 267.50 m² · Ground 224.31 m² · Upper 85 m²
- Details: 3 Bedrooms · 4 Bathrooms · Private swimming pool · Rooftop terrace with ocean view · Open-plan living & dining · Fully furnished · Fully completed – move-in ready · **PDIM included**
- Highlights: Rare rooftop ocean view at this price point · Turnkey with immediate rental potential · Excellent positioning for premium short-term rentals · No construction or delivery risk
- Location: "Savaya Bali is only 3 minutes away… Melasti Beach reachable in just 5 minutes. Surrounded by upscale villas, boutique resorts, beach clubs, and cafés…"

#### 9.4 Large 3-Bedroom Private Pool Villa for Sale — `/product/large-3-bedroom-private-pool-villa-for-sale/`
- Title: "Freehold Property" · "Bali, Uluwatu"
- **IDR 4,900,000,000.00 / $300,000 (indicative only)**
- Sizes: LT 294.64 m² · Ground 209.85 m² · Upper 90.86 m²
- Details: 3 Bedrooms · 4 Bathrooms · Private swimming pool · Open-plan living & dining · **Unfurnished** · No ocean view, no rooftop · Fully completed – ready for immediate use · PDIM included
- Highlights: Larger land size than the ocean-view unit · Ideal for long-term living or tailored furnishing · Strong rental demand due to prime location · Excellent value for size and build quality
- Location: "3 minutes from Savaya Bali and 5 minutes from Melasti Beach… low-density development, upscale private villas…"

#### 9.5 Freehold Land for Sale in Melasti, Uluwatu – 180° Ocean View — `/product/freehold-land-for-sale-in-melasti-uluwatu-180-ocean-view/`
- Title: "Ocean View Land" · "Bali, Uluwatu"
- **IDR 800,000.00 (per are)**
- Land Size: 1,500 sqm (15 are) · Ownership: Freehold · Location: Melasti, Uluwatu · Access: 3 min to Savaya & 5 min to Melasti Beach · View: 180° ocean view
- Highlights: Prime location in fast-growing luxury area · Wide ocean views suitable for premium development · Strong long-term investment potential · Close to major attractions and infrastructure
- Location narrative: "…prestigious Melasti area… dramatic limestone cliffs, white-sand beaches, and upscale developments… Savaya Bali just 3 minutes away and Melasti Beach just 5 minutes…"
- Gallery includes a `Gemini_Generated_Image` ⚠️ — AI-generated placeholder still live on site

#### 9.6 2-Bed Villa Rooftop Ocean View For Sale — `/product/2-bed-villa-rooftop-ocean-view-for-sale/`
- Title: "**Leasehold 30 yrs – Handover : June 2026**" · "Bali, Uluwatu"
- **IDR 4,400,000,000.00 / $270,000 (indicative only)**
- Details: 2 Bedrooms (built-in wardrobes & A/C) · 3 Bathrooms (premium fixtures) · Bright open-plan living/dining with high ceilings · Fully equipped modern kitchen · Private pool with tropical greenery · Rooftop terrace with ocean, sunrise & sunset views · Fast Wi-Fi, weekly cleaning, private parking
- Highlights: Fully furnished & ready for immediate occupancy · Private pool + landscaped garden · Modern tropical architecture · Spectacular rooftop terrace with panoramic ocean views
- Location: "Nestled in the prestigious Uluwatu area of Bali, **Palazzo Estate** offers easy access…" (⚠️ copy-paste error — says Palazzo Estate instead of the villa name)
  - ~3 min → Nunggalan Beach · ~5 min → Nyang Nyang Beach · ~10 min → Bingin Beach · ~10 min → Baked Café, Single Fin & Sunset Bars
- Hero/gallery reuses **Pallazo-Estate-Villa** image ⚠️ — possibly shared property or placeholder

---

## 10. Archive pages (WooCommerce)
- `/product-category/our-villas/` — "Showing all 2 results" — Luxury 1BR Villa, Palazzo Estate — with filters (category, rating), sort (popularity/price/latest), wishlist, quick view, "Read More"
- `/product-category/sales/` — "Showing all 4 results" — 2-Bed (IDR 4.4B), 3-Bed Rooftop (IDR 4.7B) + 2 more, with Add to Cart, quick view, wishlist

---

## 11. Media inventory (key originals, strip WP size variants)
| Property | Hero / originals |
|---|---|
| Luxury 1BR | `Copy-of-1.webp` (hero), DSC02637–DSC02755 HDR (~15), DJI_0902 + DJI_0913 (drone), uluwatu-temple-sunset |
| Palazzo Estate | `Pallazo-Estate-Villa.webp` (hero), DSC06256–DSC06337 (~18), uluwatu-surf |
| 3-Bed Rooftop (sale) | `2026/01/1.webp`–`25.webp` gallery (~20+), hero `7.webp`, reused Pallazo hero |
| Large 3-Bed (sale) | `2026/01/1-1.webp`–`14-1.webp`, hero `3-1.webp`, uluwatu-bali-travel-guide (shared location image) |
| Freehold Land (sale) | `2026/01/1-2.webp`–`15-1.webp`, hero `7-2.webp`, `Gemini_Generated_Image` (AI) |
| 2-Bed (sale) | reuses Pallazo Estate photos + DSC062xx set + uluwatu-bali-travel-guide |
| Shared chrome | Logo-Mark@4x.png, linkedin-sales-solutions unsplash (120/150/300/460), pexels-fukajaz-12318687 (home band image) |

**Shared location imagery:** `uluwatu-bali-travel-guide`, `uluwatu-surf`, `uluwatu-temple-sunset` used across multiple listings.

---

## 12. Issue list found during scan (fix in redevelopment)
1. `/yash-home-2/` — dead link in header HTML (404)
2. Privacy Policy = untouched **ThemeREX template text** (references ThemeREX, Envato, Ticksy, Hetzner) — replace with a real policy
3. Typos: "OUr believe", "COnnect with us", "CLient Feedbacks", "Pallazo" in filenames, "its more than a stay/Asset"
4. Truncated copy on About: "full visibility into operations and perfo…"
5. "14 sq meters" spec chip on Palazzo Estate — almost certainly wrong data
6. 2-Bed for-sale page describes "Palazzo Estate" in its location copy
7. `Gemini_Generated_Image` AI placeholder live on the Freehold Land gallery
8. Two rental properties shown on home/about/services pages are mixed with 4 for-sale properties in the "our villas" band — confusing curation
9. No JSON-LD structured data, no blog (despite "blog stories" newsletter promise), no social media links, no map/location embeds, no video despite "Visual Showcase" sections
10. Sale listings use WooCommerce "Add to Cart" semantics on properties — UX smell
11. Hero on 2-Bed sale listing reuses Palazzo Estate imagery

---

## 13. Data to keep into the new build (checklist)
- [ ] 6 properties with full specs, prices (IDR + USD), ownership type, handover dates, sizes
- [ ] 2 rental villas: highlights, outdoor living, location + drive-time lists to beaches
- [ ] 4 sale properties: overview, highlights, location narrative
- [ ] Brand voice blocks: "true luxury lives in connection…", 4 approach pillars, 5 values, 3 "why choose" points
- [ ] 4 numbered services + 4-step process + home staging section (4 deliverables, "pricing on request")
- [ ] 2 testimonials (Ayu P., Thomas H.)
- [ ] Contact: +62 822 3088 7516 (WhatsApp), +62 813 3914 946, Info@baliluxemanagement.com
- [ ] Target markets: Canggu, Uluwatu, Ubud
- [ ] Sale focus areas: Savaya / Melasti / Bingin / Nyang Nyang / Nunggalan / Single Fin & Baked
- [ ] 18+ media originals per rental listing; 20+ per sale listing
- [ ] Categories: Our Villas (2), Sales (4)
- [ ] Forms: enquiry (name / reach / WhatsApp), schedule-a-viewing, newsletter
- [ ] Fonts: 4 self-hosted WOFF2 (extract from `al_opt_content/FONT/` for reuse)
- [ ] Logo: `Logo-Mark@4x.png`
