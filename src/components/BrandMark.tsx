import { SALON_CONFIG, SALON_IMAGES } from '../config/salonConfig';

interface BrandMarkProps {
  className?: string;
  priority?: boolean;
  variant?: 'light' | 'dark';
}

export function BrandMark({
  className = 'h-11 w-11',
  priority = false,
  variant = 'light',
}: BrandMarkProps) {
  const ringStyle =
    variant === 'dark'
      ? 'ring-1 ring-white/15 shadow-sm'
      : 'ring-1 ring-[#F0DCE5] shadow-[0_2px_8px_rgba(41,35,41,0.08)]';

  return (
    <img
      src={SALON_IMAGES.logo}
      alt={`${SALON_CONFIG.businessName} Logo`}
      width={64}
      height={64}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      className={`object-contain rounded-lg shrink-0 ${ringStyle} ${className}`}
    />
  );
}
