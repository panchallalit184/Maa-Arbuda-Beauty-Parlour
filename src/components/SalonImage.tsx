import { useState } from 'react';
import { BrandMark } from './BrandMark';

interface SalonImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function SalonImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Maa Arbuda Beauty Parlour',
  loading = 'lazy',
}: SalonImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#FFF5F8] via-[#FCE7F0] to-[#F8C8DC]/60"
      >
        <BrandMark className="w-10 h-10 mb-3" />
        <p className="font-display text-base font-medium text-[#292329]">{fallbackTitle}</p>
        <p className="text-xs text-[#5C525C] mt-1">Beauty &amp; Bridal Care</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
