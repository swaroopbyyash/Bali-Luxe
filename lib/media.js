import { SITE_MEDIA } from '@/lib/site-media';

const CLOUDINARY_FALLBACK_ID = 'cld-sample-5';

/**
 * Resolve any image input (Cloudinary object, Cloudinary URL, local /images/... path,
 * or publicId) into a Cloudinary publicId when available, plus a safe local fallback.
 */
export function resolveMediaSource(src) {
  if (!src) {
    return { type: 'cloudinary', src: CLOUDINARY_FALLBACK_ID };
  }

  if (typeof src === 'object') {
    const candidate = src.publicId || src.url;
    return resolveMediaSource(candidate);
  }

  if (typeof src === 'string') {
    // Mapped static site asset -> serve from Cloudinary CDN
    if (SITE_MEDIA[src]?.publicId) {
      return {
        type: 'cloudinary',
        src: SITE_MEDIA[src].publicId,
        fallbackLocal: src.startsWith('/images/') ? src : SITE_MEDIA[src].url,
      };
    }

    // Full Cloudinary URL -> extract publicId for CldImage responsive srcset
    if (src.startsWith('http')) {
      const match = src.match(/\/upload\/(?:v\d+\/)?([^\.?#]+)/);
      if (match?.[1]) {
        return { type: 'cloudinary', src: match[1], fallbackLocal: src };
      }
      return { type: 'local', src };
    }

    // Local public/ path or relative assets path
    if (src.startsWith('/') || src.startsWith('assets/')) {
      const normalized = src.startsWith('assets/') ? `/${src}` : src;
      if (SITE_MEDIA[normalized]?.publicId) {
        return {
          type: 'cloudinary',
          src: SITE_MEDIA[normalized].publicId,
          fallbackLocal: normalized.startsWith('/images/') ? normalized : SITE_MEDIA[normalized].url,
        };
      }
      return { type: 'local', src: normalized };
    }

    // Bare Cloudinary publicId (e.g. "bali-luxe/palazzo-estate/hero")
    return { type: 'cloudinary', src };
  }

  return { type: 'cloudinary', src: CLOUDINARY_FALLBACK_ID };
}

/**
 * Pick the optimal hero image source for a listing (prefers Cloudinary first).
 */
export function getListingHeroSrc(item, defaultFallback = '/images/home/villa-1br.webp') {
  if (!item) return defaultFallback;
  return (
    item.cloudinaryHero?.publicId ||
    item.cloudinaryHero?.url ||
    item.cloudinaryPhotos?.[0]?.publicId ||
    item.cloudinaryPhotos?.[0]?.url ||
    item.image ||
    item.images?.[0] ||
    (item.hero && !item.hero.startsWith('assets/') ? item.hero : null) ||
    defaultFallback
  );
}

/**
 * Pick all valid gallery image sources for a listing (prefers Cloudinary photos;
 * avoids broken local `assets/media/gallery/...` paths outside `public/`).
 */
export function getListingGallerySrcs(item, defaultFallback = '/images/home/villa-1br.webp') {
  if (!item) return [defaultFallback];
  const out = [];
  const pushUnique = (val) => {
    if (val && typeof val === 'string' && !out.includes(val)) {
      out.push(val);
    }
  };

  if (item.cloudinaryHero?.publicId) pushUnique(item.cloudinaryHero.publicId);
  else if (item.cloudinaryHero?.url) pushUnique(item.cloudinaryHero.url);

  if (Array.isArray(item.cloudinaryPhotos) && item.cloudinaryPhotos.length > 0) {
    for (const p of item.cloudinaryPhotos) {
      pushUnique(p?.publicId || p?.url);
    }
  }

  if (out.length === 0) {
    if (item.image) pushUnique(item.image);
    if (Array.isArray(item.images)) {
      for (const p of item.images) pushUnique(p);
    }
    if (item.hero && !item.hero.startsWith('assets/')) pushUnique(item.hero);
    if (Array.isArray(item.photos)) {
      for (const p of item.photos) {
        if (p && !p.startsWith('assets/')) pushUnique(p);
      }
    }
  }

  if (out.length === 0) out.push(defaultFallback);
  return out;
}
