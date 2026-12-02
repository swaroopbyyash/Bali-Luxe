# Graph Report - Bali luxe  (2026-11-24)

## Corpus Check
- 138 files · ~70,397 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 502 nodes · 1040 edges · 32 communities (24 shown, 8 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 14 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Villas & Listings Pages
- Auth & Blog API Routes
- Home Page & Global Layout
- Test Automation Scripts
- Villa Detail & Services Pages
- Gallery Media Manifest
- Next.js Config & Seed Scripts
- Property & Admin Pages
- Media Audit & AI-Placeholder Flags
- CSS Width Audit Scripts
- Sitemap & Data Model
- Project Identity (package.json)
- Core Dependencies
- npm Scripts
- Motion & Transition Plans
- Blog & Newsletter Components
- Admin Dashboard & Image Optimizer
- Admin Auth Gate
- Cloudinary Upload Pipeline
- Hero Image Optimization
- Vanta 3D Background
- Home Page Build Spec
- Privacy Policy Page
- Gallery Cleanup & Media Reuse Flags
- JSConfig & Path Aliases
- Graphify Detect Script
- Graphify Step 1 Script
- Graphify Step 2 Script
- Graphify Summary Script

## God Nodes (most connected - your core abstractions)
1. `next` - 57 edges
2. `react` - 37 edges
3. `getDb()` - 36 edges
4. `lucide-react` - 31 edges
5. `ListingImage()` - 25 edges
6. `requireAdmin()` - 20 edges
7. `LikeButton()` - 17 edges
8. `WhatsAppIcon()` - 17 edges
9. `ComparisonTopBar()` - 13 edges
10. `GetInTouchSection()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `2-Bed for-sale listing reuses Palazzo Estate imagery (flagged for verification)` --semantically_similar_to--> `389-item WP media audit (128 used, 261 unused; includes Palazzo-reuse flag on 2-Bed listing)`  [INFERRED] [semantically similar]
  assets/media/gallery/README.md → REDEV-MASTER-SPEC.md
- `Motion wrapper contract: app code imports components/motion/* (Reveal spine, HoverLift, ScrollStack, KenBurns), never the lib directly` --semantically_similar_to--> `ScrollReveal: single IntersectionObserver client component + data-reveal CSS; hidden state gated behind no-preference so reduced-motion users never see it; JS-off fallback reveals everything`  [INFERRED] [semantically similar]
  STRUCTURE.md → plans/004-home-scroll-reveal.md
- `POST /api/enquiries route writing to Mongo.enquiries (enquiry | newsletter)` --shares_data_with--> `components/home/ suite (HeroSection through Footer, wired into app/page.jsx)`  [INFERRED]
  STRUCTURE.md → cook/ROUNDS.md
- `AdminLayout()` --calls--> `AdminGate()`  [EXTRACTED]
  app/admin/layout.jsx → components/AdminGate.jsx
- `AdminDashboard()` --calls--> `ListingImage()`  [EXTRACTED]
  app/admin/page.jsx → components/ListingImage.jsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Gemini AI placeholder purge flags across the scan docs and gallery vault** — asset_inventory_gemini_placeholder, bali_luxe_full_scan_gemini_placeholder, redev_master_spec_gemini_placeholder, site_deep_scan_gemini_placeholder, assets_media_gallery_readme_gemini_placeholder [INFERRED 0.95]
- **2-Bed listing reuses Palazzo Estate imagery (flagged for verification in three places)** — assets_media_gallery_readme_palazzo_reuse, redev_master_spec_media_audit, site_deep_scan_issue_list [INFERRED 0.85]
- **Home-page motion plan pipeline 001 -> 002 -> 003 -> 004 with documented dependencies** — plans_001_media_card_image_reveal_document, plans_002_like_button_property_transitions_document, plans_003_reduced_motion_gate_document, plans_004_home_scroll_reveal_document, plans_readme_document [EXTRACTED 1.00]

## Communities (32 total, 8 thin omitted)

### Community 0 - "Villas & Listings Pages"
Cohesion: 0.10
Nodes (38): AboutUsPage(), metadata, dynamic, getListings(), metadata, OurVillasNewPage(), HomePage(), metadata (+30 more)

### Community 1 - "Auth & Blog API Routes"
Cohesion: 0.07
Nodes (44): dynamic, POST(), dynamic, POST(), dynamic, GET(), dynamic, GET() (+36 more)

### Community 2 - "Home Page & Global Layout"
Cohesion: 0.10
Nodes (29): ContactPage(), metadata, metadata, RootLayout(), CatalogueCard(), ContactForm(), Header(), AboutUsSection() (+21 more)

### Community 3 - "Test Automation Scripts"
Cohesion: 0.06
Nodes (12): captureAllPages(), captureFooterAlignment(), captureFooterRightAlign(), testInteractivity(), captureGetInTouch(), captureReviews(), captureNewsletter(), testPopupModal() (+4 more)

### Community 4 - "Villa Detail & Services Pages"
Cohesion: 0.11
Nodes (23): dynamic, generateMetadata(), getListing(), VillaDetailPageNew(), audiences, process, serviceLines, ServicesPage() (+15 more)

### Community 5 - "Gallery Media Manifest"
Cohesion: 0.06
Nodes (30): 2-Bed Villa Rooftop Ocean View (Sale), count, dir, files, slug, 3-Bedroom Rooftop Ocean View (Sale), count, dir (+22 more)

### Community 6 - "Next.js Config & Seed Scripts"
Cohesion: 0.08
Nodes (15): __dirname, nextConfig, dotenv@^16.4.7, dotenv, __dirname, __filename, __dirname, __filename (+7 more)

### Community 7 - "Property & Admin Pages"
Cohesion: 0.10
Nodes (10): dynamic, getForSale(), InvestInBaliPage(), propertyTypes, dynamic, dynamic, OurVillasSection(), RealEstateSalesSection() (+2 more)

### Community 8 - "Media Audit & AI-Placeholder Flags"
Cohesion: 0.13
Nodes (19): Original Media Asset Inventory (158 originals across 6 listings + pages), Gemini_Generated_Image_rjapk5rjapk5rjap.webp (AI placeholder to purge), baliluxemanagement.com/wp-content/uploads media base URL, BALI LUXE Full Site Scan & Rebuild Spec, Gemini AI placeholder images flagged in 4 of 6 listing galleries, Luxury 1BR Villa (rental, Uluwatu), Palazzo Estate (rental, Uluwatu), The 6 Property Listings (2 rentals, 4 for sale) (+11 more)

### Community 9 - "CSS Width Audit Scripts"
Cohesion: 0.12
Nodes (9): css, lines, media, base, by, css, lines, media (+1 more)

### Community 10 - "Sitemap & Data Model"
Cohesion: 0.17
Nodes (14): Next.js Agent Rule (re-added by next dev; read node_modules/next/dist/docs), Mongo blogs collection (drives /blog index and /blog/[slug] articles), Sitemap v3 for the Next 15 / React 19 + Mongo + Cloudinary rebuild (BUILT), Mongo enquiries collection (enquiry | newsletter via POST /api/enquiries), Shared listing detail component (ListingDetailView / ListingPage) rendered by both status detail routes, Mongo listings collection (status-scoped public reads; seeded from content/listings.json), POST /api/enquiries route writing to Mongo.enquiries (enquiry | newsletter), assets/ raw build inputs (72 MB verified media, source of truth; app ships no public/ dir) (+6 more)

### Community 11 - "Project Identity (package.json)"
Cohesion: 0.18
Nodes (10): lenis@^1.3.27, @radix-ui/react-accordion@^1.3.1, react-dom@^19.0.0, description, name, type, version, lenis (+2 more)

### Community 12 - "Core Dependencies"
Cohesion: 0.18
Nodes (11): dependencies, embla-carousel-autoplay@^8.6.0, embla-carousel-react@^8.6.0, gsap@^3.15.1, lucide-react@^1.16.0, mongodb@^6.12.0, next@^15.1.0, next-cloudinary@^6.16.0 (+3 more)

### Community 13 - "npm Scripts"
Cohesion: 0.18
Nodes (11): scripts, blog:seed, build, cloudinary:sync, db:seed, db:test, dev, start (+3 more)

### Community 14 - "Motion & Transition Plans"
Cohesion: 0.27
Nodes (7): Plan 001: media-card - reveal the photo, don't squash the frame, .media-card / .mc-img hover image zoom (fixed frame, 5% zoom on .mc-img only), Plan 002: LikeButton - replace transition:all with named properties, Plan 003: respect prefers-reduced-motion on the home page, Plan 004: gentle staggered scroll-reveal on the home page (no new deps), Home page animation plans index (001-004) and execution order, Motion wrapper contract: app code imports components/motion/* (Reveal spine, HoverLift, ScrollStack, KenBurns), never the lib directly

### Community 15 - "Blog & Newsletter Components"
Cohesion: 0.36
Nodes (5): BlogPage(), dynamic, getBlogs(), SubscribeSection(), NewsletterForm()

### Community 16 - "Admin Dashboard & Image Optimizer"
Cohesion: 0.39
Nodes (6): AdminDashboard(), EMPTY_BLOG, EMPTY_LISTING, slugify(), createImageSource(), preOptimizeImageClient()

### Community 17 - "Admin Auth Gate"
Cohesion: 0.38
Nodes (3): AdminLayout(), metadata, AdminGate()

### Community 18 - "Cloudinary Upload Pipeline"
Cohesion: 0.38
Nodes (5): cloudinary@^2.11.0, cloudinary, fail(), ok(), run()

### Community 19 - "Hero Image Optimization"
Cohesion: 0.29
Nodes (4): sharp@^0.35.5, sharp, OUT, ROOT

### Community 20 - "Vanta 3D Background"
Cohesion: 0.40
Nodes (5): initVanta(), three@^0.187.0, vanta@^0.5.24, three, vanta

### Community 21 - "Home Page Build Spec"
Cohesion: 0.50
Nodes (4): Cook brief: build a high-end 11-section Home Page in Next.js App Router, Cook ledger for the Home Page (round 1: 11 modular components, production build verified), components/home/ suite (HeroSection through Footer, wired into app/page.jsx), content/listings.json dev/offline data + Mongo seed source

### Community 23 - "Gallery Cleanup & Media Reuse Flags"
Cohesion: 0.50
Nodes (4): Downloaded gallery folders per listing (display order preserved, NN-prefixed files + manifest.json), One Gemini AI placeholder per listing to remove (cleanup flag 1), 2-Bed for-sale listing reuses Palazzo Estate imagery (flagged for verification), 389-item WP media audit (128 used, 261 unused; includes Palazzo-reuse flag on 2-Bed listing)

### Community 24 - "JSConfig & Path Aliases"
Cohesion: 0.50
Nodes (3): compilerOptions, baseUrl, paths

## Knowledge Gaps
- **13 isolated node(s):** `Next.js Agent Rule (re-added by next dev; read node_modules/next/dist/docs)`, `Gemini_Generated_Image_rjapk5rjapk5rjap.webp (AI placeholder to purge)`, `baliluxemanagement.com/wp-content/uploads media base URL`, `Luxury 1BR Villa (rental, Uluwatu)`, `Palazzo Estate (rental, Uluwatu)` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 174 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Property & Admin Pages` to `Villas & Listings Pages`, `Auth & Blog API Routes`, `Home Page & Global Layout`, `Villa Detail & Services Pages`, `Project Identity (package.json)`, `Core Dependencies`, `Blog & Newsletter Components`, `Admin Dashboard & Image Optimizer`, `Admin Auth Gate`?**
  _High betweenness centrality (0.249) - this node is a cross-community bridge._
- **What connects `Next.js Agent Rule (re-added by next dev; read node_modules/next/dist/docs)`, `Gemini_Generated_Image_rjapk5rjapk5rjap.webp (AI placeholder to purge)`, `baliluxemanagement.com/wp-content/uploads media base URL` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Villas & Listings Pages` be split into smaller, more focused modules?**
  _Cohesion score 0.096045197740113 - nodes in this community are weakly interconnected._
- **Why does `sharp` connect `Hero Image Optimization` to `Auth & Blog API Routes`, `Cloudinary Upload Pipeline`, `Project Identity (package.json)`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Should `Auth & Blog API Routes` be split into smaller, more focused modules?**
  _Cohesion score 0.06604324956165984 - nodes in this community are weakly interconnected._
- **Why does `dotenv` connect `Next.js Config & Seed Scripts` to `Test Automation Scripts`, `Auth & Blog API Routes`, `Cloudinary Upload Pipeline`, `Project Identity (package.json)`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Should `Home Page & Global Layout` be split into smaller, more focused modules?**
  _Cohesion score 0.09562289562289562 - nodes in this community are weakly interconnected._