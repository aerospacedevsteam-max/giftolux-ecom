import { useState } from 'react';
import { cn } from '@/utils/format';

interface ProductImageProps {
  src?: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackSrc?: string;
}

const DEFAULT_FALLBACK =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" fill="none">
      <rect width="800" height="800" fill="#F1ECE4"/>
      <rect x="48" y="48" width="704" height="704" stroke="#DFD8CC" stroke-width="2"/>
      <text x="400" y="392" text-anchor="middle" fill="#6B655E" font-family="Georgia, serif" font-size="20" letter-spacing="5">SHREE GOVIND PURCHASE</text>
      <text x="400" y="428" text-anchor="middle" fill="#B89B6A" font-family="sans-serif" font-size="11" letter-spacing="4">LONDON · FINE GOODS</text>
    </svg>`,
  );

export function ProductImage({
  src,
  alt,
  className,
  loading = 'lazy',
  fallbackSrc = DEFAULT_FALLBACK,
}: ProductImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const effectiveSrc = !src || failed ? fallbackSrc : src;

  return (
    <img
      src={effectiveSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => {
        if (!failed) {
          setFailed(true);
          setLoaded(true);
        }
      }}
      className={cn(
        'transition-opacity duration-300',
        loaded ? 'opacity-100' : 'opacity-90',
        className,
      )}
    />
  );
}
