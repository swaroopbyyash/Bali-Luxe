# BALI LUXE — Base-Layer Structure (repo contract)

> Stack (built): **Next.js 15 (App Router, JS/React 19) + MongoDB Atlas (`mongodb` driver) + Cloudinary**
> (image delivery via `next-cloudinary`). Icons: Lucide. Deploy: **Vercel**.
> This doc tracks the folder/layer contract. Update it before any structural change.
> ⚠️ See `AGENTS.md`: this Next build has breaking changes — read `node_modules/next/dist/docs/` before coding.

---

## 1. Layer map (what lives where, and why)

```
Bali luxe/   (JS / React 19 — .jsx, not .tsx)
├─ app/                     FLAT app router (no route groups)
│  ├─ layout.jsx            root: header (public nav) + footer; hides public chrome on .admin-shell
│  ├─ globals.css           tokens (--ink/--ivory/--line/--accent) + .card/.badge/.btn/.grid/.g2
│  ├─ page.jsx             /                 HOME — hero + collection grid
│  ├─ about-us/page.jsx    /about-us          ABOUT (Who We Are · 4 pillars · Values · founder letter)
│  ├─ services/page.jsx    /services          SERVICES (4 lines · process · staging · audiences)
│  ├─ invest-in-bali/page.jsx  /invest-in-bali   INVEST/SALES (type strip + for-sale cards)
│  ├─ contact/page.jsx         /contact          quick-contact + WhatsApp CTA + <ContactForm/>
│  ├─ blog/page.jsx            /blog             insights index (data-driven: Mongo.blogs) + newsletter band
│  ├─ blog/[slug]/page.jsx     /blog/[slug]      article (cover, body paragraphs, author/date, related)
│  ├─ privacy-policy/page.jsx  /privacy-policy   real Bali-Luxe policy (spec §E, no ThemeREX boilerplate)
│  ├─ our-villas/
│  │  ├─ page.jsx         /our-villas        rentals index (status: for-rent)
│  │  └─ [slug]/page.jsx /our-villas/[slug]  → <ListingDetailView/>
│  ├─ villas-for-sale/
│  │  ├─ page.jsx         /villas-for-sale   sales index (status: for-sale)
│  │  └─ [slug]/page.jsx /villas-for-sale/[slug] → <ListingDetailView/>
│  ├─ admin/page.jsx       /admin             DASHBOARD (listings) — cross-linked to /admin/blogs
│  ├─ admin/blogs/page.jsx /admin/blogs       BLOG MANAGER — card grid + tag filter + drawer (CRUD posts, Cloudinary cover)
│  ├─ api/
│  │  ├─ listings/route.js          GET all listings · POST create
│  │  ├─ listings/[slug]/route.js   GET / PUT / DELETE one
│  │  ├─ blogs/route.js            GET all posts (?tag=) · POST create
│  │  ├─ blogs/[slug]/route.js      GET / PUT / DELETE one post
│  │  ├─ upload/route.js            Cloudinary signed upload
│  │  └─ enquiries/route.js         POST → Mongo.enquiries (enquiry | newsletter; graceful no-DB ack)
│  └─ (no custom not-found/loading yet)
│
├─ components/
│  ├─ ListingCard.jsx         card atom → routes by status to the matching index
│  ├─ ListingDetailView.jsx   detail page (specs bar, gallery, sticky CTA sidebar) · 'use client'
│  ├─ ListingImage.jsx        CldImage wrapper; falls back to local assets/ when Cloudinary unset
│  ├─ ContactForm.jsx         'use client' enquiry form → POST /api/enquiries (spec §D.2 fields)
│  └─ NewsletterForm.jsx      'use client' email subscribe → POST /api/enquiries {kind: 'newsletter'}
│     (ui/ layout/ motion/ forms/ subfolders exist, unused for now)
│
├─ content/
│  ├─ listings.json        dev/offline data + seed source (6 listings, live-site slugs)
│  └─ blogs.json           seed source for the blogs collection (4 starter stories)
│
├─ lib/
│  ├─ db/mongodb.js        getDb() — cached per-request Mongo client
│  ├─ cloudinary.js        Cloudinary helpers (signed upload, URL building)
│  └─ motion/             motion presets (not wired yet)
│
├─ scripts/               db:seed · db:test · blog:seed · cloudinary:sync · verify:sync (package.json)
│
├─ assets/                RAW build inputs (NOT shipped): extracted pages + 72 MB media
├─ preview/               throwaway static proof-of-shape (motion.css/js) — not the app
│
├─ .env .env.example      MONGODB_URI/DB · CLOUDINARY_* · NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME · NEXT_PUBLIC_SITE_URL
└─ (root)                 package.json · next.config.mjs · jsconfig.json · Vercel-ready
```

**Rule of thumb (actual):** `app/` = routing + server logic (flat, .jsx) · `components/` = 3 listing atoms
(+ 4 empty subfolders) · `lib/` = Mongo + Cloudinary · `content/` = dev data/seed · `assets/` = raw media
(local `assets/` paths are what `ListingImage` falls back to when Cloudinary is unset).

> **Images:** live delivery is Cloudinary (`cloudinaryHero.publicId`, `cloudinaryPhotos[]` on each Mongo doc),
> populated via `npm run cloudinary:sync`. `assets/` is the source-of-truth originals; the app ships no `public/`.
> **Dashboard (`/admin`):** out of scope for public IA — do not change.

---

## 2. Data model (MongoDB)

`listings` collection — one document per villa/land (6 today):

```js
{
  _id, slug: "luxury-1br-villa",
  title, subtitle, tagline, intro,
  price: { value: 219, currency: "Billion IDR", raw: 219000000000, note: "negotiable" },
  status: "for-rent" | "for-sale",
  beds: 1, baths: 2, area: "200 m²",
  features: ["Ocean view","Pool","…"],          // chips
  amenities: ["24/7 security","Air-conditioning","…"], // 4-col grid
  gallery: [{ url, caption?, role:"hero|interior|context" }],   // ordered
  heroVideo: { url, poster },                   // 15s hero (YouTube or mp4)
  tourVideo: { src, type:"ytcap|mp4|iframe" },  // 360° "walk through" (if any)
  cta: { label:"Book a tour", target:"/#book-tour" | "/listings/slug/contact" },
  body: { section_5_9_html },                    // extracted 9-section content
  faq: [{q,a}], testimonials: [{quote,author,src}],
  footerNav, contact: {...},
  published: true, publishedAt, updatedAt
}
```

`blogs` — one document per story (4 seeded), drives `/blog` + `/blog/[slug]`:

```js
{
  _id, slug: "owners-guide-villa-management",
  title, tag, author, excerpt, body,          // body = plain text, blank-line paragraphs
  coverImage: { publicId } | null,            // Cloudinary cover (upload via /api/upload)
  publishedAt, createdAt, updatedAt
}
```

`enquiries` (contact + booking form submissions: `{ kind: 'enquiry'|'newsletter', name?, email, phone?, topics?, listing?, message? }`), `settings` (site-wide copy, CTAs, socials).

**Data access:** public pages + API routes call `getDb()` (`lib/db/mongodb.js`) directly; each page wraps
reads in try/catch so a missing DB degrades to an empty list rather than a crash. Seed: `scripts/seed-db.mjs`
(listings) and `scripts/seed-blogs.mjs` (blogs, from `content/blogs.json`).

---

## 3. Frontend for the listings (explicit ask)

Three tiers, all data-driven from the `listings` collection. **Split routes** (chosen): browse is scoped by status,
detail is a shared canonical page.

1. **Browse (two indices)** — `/our-villas` (rent) and `/villas-for-sale` (sale): card grid from
   `title, price, status, beds/baths, heroImage`; each index pre-filters to its status and adds a beds filter
   client-side. Both reuse the same `ListingIndex` component (prop: status). `ListingCard` is the atom.
2. **Detail (shared)** — `/our-villas/[slug]` and `/villas-for-sale/[slug]` render the **same** `<ListingPage/>`
   (hero, gallery lightbox, specs, amenities, body, tour if present, testimonials, CTA + contact form) server-side
   from one Mongo doc; gallery/tour hydrate client-side. A status mismatch 301s to the canonical route.

`admin/` is the frontend for *managing* listings (create/edit/publish/gallery upload) — write to Mongo,
read-back on the public pages.

---

## 4. Media pipeline

- **Raw** in `assets/media/` (done, 72 MB, verified) → **copy to `public/`** at build via `scripts/sync-media.mjs`
  (or commit a trimmed `public/` — decide at setup: *Vercel free has no build-time copy into public beyond what's committed*).
- Gallery originals = the `public/images/<listing>/NN-*.webp` set; the frontend `Gallery` component reads `listing.gallery[]`
  (ordered) and points at these paths.
- Fonts self-hosted from `public/fonts/` (Bellefair etc.), wired in `layout.tsx` via `next/font/local`.
- 360° tour videos stay **YouTube embeds** (external, no hosting cost); only short mp4s (hero) go to `public/`.
- ⚠️ Vercel body-size limits apply to API uploads; image upload for admin → use presigned or a CDN later.

---

## 5. Motion system (wrapper contract)

App code **never** imports the animation lib directly — it imports `components/motion/*` which wrap it:

| Token (spec §G)                | Reuse rule                        | Where wired                        |
|--------------------------------|----------------------------------|-----------------------------------|
| Spine (scroll-timeline, 2s, .2) | 1 component, reused everywhere  | `components/motion/Reveal.tsx`    |
| Hover (1.2s, .2)               | 1 component                      | `HoverLift` (ui)                  |
| Scroll-stacking cards (.35)    | 1 component, reused across home/villas/listings | `ScrollStack` |
| Ken Burns (.45 on hero)        | hero-only                        | `KenBurns`                        |

Library choice (default, adjustable): **Framer Motion** for component animations + **Motion One / GSAP ScrollTrigger** if the scroll-timeline spine needs it.
Pin exact version + a `MotionProvider` at root. Keep the 6–7 core components in `lib/motion/presets.ts` as the single source of easing/duration.

---

## 6. Env + Vercel

```
MONGODB_URI, MONGODB_DB, NEXT_PUBLIC_SITE_URL, ADMIN_SECRET, NEXT_PUBLIC_YT_KEY (embeds optional)
```
`vercel.json`: `@next/font`, image config, region `ap-southeast-1` (Bali) if available else default.

---

## 7. Build order (for the scaffold setup)

1. `next` app (TS, App Router) + Tailwind (or vanilla CSS w/ design tokens).
2. `lib/db` + `lib/content.ts` switch + `content/listings.json` (from spec §A).
3. `app/(site)` static pages first (home/about/villas/services/invest) → verify against `assets/raw/fresh/*.html`.
4. `app/(listings)/[slug]` + browse + `components/listing/*`.
5. `components/motion/*` wrappers + spine.
6. `admin/` + Mongo CRUD API.
7. Seed + media sync + Playwright visual diff vs originals.
