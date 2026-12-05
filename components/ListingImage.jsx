'use client';

import { useState } from 'react';
import Image from 'next/image';
import { CldImage } from 'next-cloudinary';
import { resolveMediaSource } from '@/lib/media';

export default function ListingImage({
  src,
  alt = 'Bali Luxe Villa',
  width = 800,
  height = 550,
  fill = false,
  crop = { type: 'auto', source: true },
  priority = false,
  className = '',
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  style,
  ...rest
}) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const resolved = resolveMediaSource(src);
  const handleLoad = () => setLoaded(true);

  const imgStyle = fill
    ? { objectFit: 'cover', zIndex: 1, ...style }
    : { width: '100%', height: '100%', objectFit: 'cover', position: 'relative', zIndex: 1, ...style };

  if (hasError || resolved.type === 'local') {
    const fallbackSrc =
      resolved.fallbackLocal ||
      (resolved.type === 'local' ? resolved.src : '/images/home/villa-1br.webp');

    // Never render unservable `assets/` paths directly; fall back to a valid local image
    const safeSrc = fallbackSrc.startsWith('/assets/')
      ? '/images/home/villa-1br.webp'
      : fallbackSrc;

    return (
      <>
        <div className={`listing-img-shimmer${loaded ? ' is-loaded' : ''}`} aria-hidden="true" />
        <Image
          src={safeSrc}
          alt={alt}
          {...(fill ? { fill: true } : { width, height })}
          sizes={sizes}
          priority={priority}
          loading={priority ? 'eager' : 'lazy'}
          onLoad={handleLoad}
          className={className}
          style={imgStyle}
        />
      </>
    );
  }

  return (
    <>
      <div className={`listing-img-shimmer${loaded ? ' is-loaded' : ''}`} aria-hidden="true" />
      <CldImage
        src={resolved.src}
        alt={alt}
        {...(fill ? { fill: true } : { width, height })}
        crop={crop}
        priority={priority}
        sizes={sizes}
        className={className}
        style={imgStyle}
        onLoad={handleLoad}
        onError={() => setHasError(true)}
        {...rest}
      />
    </>
  );
}
