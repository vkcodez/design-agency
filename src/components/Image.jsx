'use client';

/**
 * Optimized image component wrapping next/image.
 * Maintains the same API surface as the original custom Image.jsx,
 * but delegates to next/image for automatic:
 *  - WebP/AVIF format conversion
 *  - Responsive srcset generation
 *  - Lazy loading
 *  - Layout shift prevention
 */
import NextImage from 'next/image';
import { useState } from 'react';

export default function Image({
  src,
  alt,
  width,
  height,
  className = '',
  priority = false,
  fill = false,
  sizes,
  quality = 75,
  ...props
}) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <NextImage
      src={src}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      fill={fill}
      sizes={sizes || (fill ? '100vw' : undefined)}
      priority={priority}
      quality={quality}
      className={`${className} ${isLoaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500`}
      onLoad={() => setIsLoaded(true)}
      {...props}
    />
  );
}
