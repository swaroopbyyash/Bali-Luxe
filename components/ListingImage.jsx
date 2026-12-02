'use client';
import { CldImage } from 'next-cloudinary';
import { useState } from 'react';

export default function ListingImage({
  src,
  alt = 'Bali Luxe Villa',
  width = 800,
  height = 550,
  crop = { type: 'auto', source: true },
  priority = false,
  className = '',
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  style,
  ...rest
}) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // If src is a full Cloudinary secure URL or local path, extract publicId or handle gracefully
  let publicId = src;
  if (!src) {
    publicId = 'cld-sample-5'; // Fallback sample if no image provided
  } else if (typeof src === 'object') {
    publicId = src.publicId || src.url || 'cld-sample-5';
  } else if (typeof src === 'string' && src.startsWith('http')) {
    // If it's a Cloudinary URL, we can pass it or the public ID
    const match = src.match(/\/upload\/(?:v\d+\/)?([^\.]+)/);
    if (match && match[1]) {
      publicId = match[1];
    }
  }

  const handleLoad = () => setLoaded(true);

  // If already errored or if it's a raw local asset path
  const isLocalAsset = typeof src === 'string' && (src.startsWith('assets/') || src.startsWith('/assets/') || src.startsWith('/'));
  if (hasError || isLocalAsset) {
    const finalSrc = typeof src === 'string' && src.startsWith('assets/') ? `/${src}` : src;
    return (
      <>
        <div className={`listing-img-shimmer${loaded ? ' is-loaded' : ''}`} aria-hidden="true" />
        <img
          src={finalSrc}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          onLoad={handleLoad}
          className={className}
          style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'relative', zIndex: 1, ...style }}
        />
      </>
    );
  }

  return (
    <>
      <div className={`listing-img-shimmer${loaded ? ' is-loaded' : ''}`} aria-hidden="true" />
      <CldImage
        src={publicId}
        alt={alt}
        width={width}
        height={height}
        crop={crop}
        priority={priority}
        sizes={sizes}
        className={className}
        style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'relative', zIndex: 1, ...style }}
        onLoad={handleLoad}
        onError={() => setHasError(true)}
        {...rest}
      />
    </>
  );
}
