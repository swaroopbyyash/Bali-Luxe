# BALI LUXE — Sitemap (v3, Next 15 / React 19 + Mongo + Cloudinary) — BUILT

> The full pulled public IA (6 listings + 5 marketing), now present in `app/`. Dashboard at `/admin`
> is **out of scope** (do not change). Data via Mongo; images via Cloudinary.

## Public site

| Route | Page | Data source |
|-------|------|-------------|
| `/` | Home | Mongo — hero + 6-card collection |
| `/our-villas` | Villas **index (rent)** | Mongo `status: for-rent` |
| `/our-villas/[slug]` | **rent listing** | Mongo by slug → `ListingDetailView` |
| `/villas-for-sale` | Villas **index (sale)** | Mongo `status: for-sale` |
| `/villas-for-sale/[slug]` | **sale listing** | Mongo by slug → `ListingDetailView` |
| `/about-us` | About Us | static copy (spec §A: pillars · values · founder letter) |
| `/services` | Services | static copy (4 lines · process · staging · audiences) |
| `/blog` | Blog / Journal | **data-driven index** — Mongo `blogs` (tag-filterable) + newsletter band; empty-state points to `/admin/blogs` |
| `/blog/[slug]` | Article | **dynamic** — full post (cover, body paragraphs, author/date) + "More stories" |
| `/invest-in-bali` | Invest in Bali | Mongo `status: for-sale` cards + type strip |
| `/contact` | Contact | quick-contact hero (WhatsApp CTA) + `ContactForm` + direct details |
| `/privacy-policy` | Privacy Policy | real Bali-Luxe policy (replaces ThemeREX boilerplate, spec §E) |
| `*` | 404 | (default not-found) |

### Split routes (chosen) — indices browse by status, details are canonical per status

Two browse indices, each listing only its status; both feed the **same** `ListingPage` component (no duplication — the page reads one Mongo doc, the route only scopes the gallery/filter):

| slug | Title | Status → index |
|------|-------|----------------|
| `luxury-1br-villa` | Luxury 1 Bedroom Villa | Rent → `/our-villas/[slug]` |
| `palazzo-estate` | Palazzo Estate | Rent → `/our-villas/[slug]` |
| `3-bedroom-rooftop-ocean-view-villa-for-sale` | 3-Bedroom Rooftop Ocean View | Sale → `/villas-for-sale/[slug]` |
| `large-3-bedroom-private-pool-villa-for-sale` | Large 3-Bedroom Private Pool | Sale → `/villas-for-sale/[slug]` |
| `2-bed-villa-rooftop-ocean-view-for-sale` | 2-Bed Rooftop Ocean View | Sale → `/villas-for-sale/[slug]` |
| `freehold-land-for-sale-in-melasti-uluwatu-180-ocean-view` | Freehold Land, Melasti Uluwatu | Sale → `/villas-for-sale/[slug]` |

> **Detail-route convention (confirm at setup):** a listing's canonical URL is the one matching its status
> (rent → `/our-villas/[slug]`, sale → `/villas-for-sale/[slug]`). The other index 301-redirects to it, and the
> `ListingPage` emits a `canonical` meta tag to the status-appropriate URL. Admin edits a single doc; both routes
> render it. If a slug ever moves status, only `generateStaticParams` / the redirect changes.

## Admin / Dashboard (single page today — DO NOT TOUCH)

| Route | Purpose |
|-------|---------|
| `/admin` | `app/admin/page.jsx` — list all listings + create / edit / upload / Cloudinary-sync actions |
| `/admin/blogs` | `app/admin/blogs/page.jsx` — blog manager: card grid + tag filter + drawer (create/edit/delete post, Cloudinary cover) |

- One page (`.admin-shell` hides the public header/footer via `body:has(.admin-shell)` in `globals.css`).
- No guard yet — open when you add auth; `/admin` is not in the public marketing nav (it's the "Manage Listings" pill).

## Nav (Header/Footer)

- Header: `Villas (Rent) · For Sale · About · Services · Blog · Invest in Bali · Contact` + `Manage Listings` (→ `/admin`).
- Footer: brand blurb + quick links (`Our Villas · For Sale · About · Services · Blog · Invest in Bali · Privacy`) + copyright.

## Data wiring (built)

```
Mongo.listings ──▶ /our-villas, /our-villas/[slug], /villas-for-sale, /villas-for-sale/[slug], /invest-in-bali  (public read)
     ▲
     │ seed from content/listings.json  (npm run db:seed)
     │
 /admin (dashboard)  ─▶ PUT /api/listings/[slug]  → Mongo.listings   (write)
 /admin/blogs        ─▶ POST /api/blogs · PUT/DELETE /api/blogs/[slug] → Mongo.blogs
 /admin + /admin/blogs upload ─▶ POST /api/upload → Cloudinary signed URL
 /blog + /blog/[slug] ─▶ GET Mongo.blogs (data-driven; seed via scripts/seed-blogs.mjs from content/blogs.json)
 /contact + /blog    ─▶ POST /api/enquiries → Mongo.enquiries (enquiry | newsletter)
```

**Images:** Mongo holds `cloudinaryHero.publicId` + `cloudinaryPhotos[]` → served by Cloudinary CDN
(`ListingImage`/`next-cloudinary`), falling back to local `assets/` when Cloudinary is unset.
Populate via `npm run cloudinary:sync`. No `public/` dir — app ships no static media.

## Sitemap (SEO) + meta

- `/sitemap.xml` (route handler) generated from published `listings` + the 5 static pages.
- `robots.txt` at root.
- Per-listing `generateMetadata` → Open Graph (title, price, hero image from `listing.gallery[0]`).
