'use client';

import { useState } from 'react';
import Image from 'next/image';
import { CldImage } from 'next-cloudinary';
import { resolveMediaSource } from '@/lib/media';

/**
 * OptimizedImage
 *
 * Drop-in replacement for `next/image` that serves mapped media from Cloudinary
 * (`f_auto,q_auto` + responsive `srcset`) via CldImage with identical DOM/CSS,
 * falling back cleanly to `next/image` if unmapped (e.g. SVG) or on load error.
 */
export default function OptimizedImage({
  src,
  alt = '',
  width,
  height,
  fill,
  sizes,
  priority,
  loading,
  quality,
  className,
  style,
  crop,
  ...rest
}) {
  const [failed, setFailed] = useState(false);
  const resolved = resolveMediaSource(src);

  if (!failed && resolved.type === 'cloudinary') {
    const cldProps = {
      src: resolved.src,
      alt,
      sizes,
      priority,
      loading,
      className,
      style,
      onError: () => setFailed(true),
      ...(crop ? { crop } : {}),
      ...(fill ? { fill: true } : { width: width || 800, height: height || 550 }),
      ...rest,
    };
    return <CldImage {...cldProps} />;
  }

  const localSrc = resolved.fallbackLocal || (typeof src === 'string' ? src : '/images/home/villa-1br.webp');
  const nextProps = {
    src: localSrc,
    alt,
    sizes,
    priority,
    loading,
    quality,
    className,
    style,
    ...(fill ? { fill: true } : { width: width || 800, height: height || 550 }),
    ...rest,
  };
  return <Image {...nextProps} />;
}
