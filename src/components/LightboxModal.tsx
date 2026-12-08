import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, Calendar } from 'lucide-react';
import type { GalleryItem } from '../config/salonConfig';
import { SalonImage } from './SalonImage';

interface LightboxModalProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
  onEnquireLook: (serviceName: string) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onNavigate,
  onEnquireLook,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const currentItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  if (!isOpen || !currentItem || activeIndex === null) {
    return null;
  }

  const handlePrev = () => onNavigate((activeIndex - 1 + items.length) % items.length);
  const handleNext = () => onNavigate((activeIndex + 1) % items.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery preview: ${currentItem.title}`}
      className="fixed inset-0 z-50 bg-[#292329]/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#F0DCE5]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-[#F0DCE5] bg-[#FFF5F8]">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#5C525C]">
            <span className="font-medium text-[#B53E72]">{currentItem.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {activeIndex + 1} / {items.length}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery preview"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#292329] hover:bg-[#FCE7F0] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Image viewport */}
        <div className="relative bg-[#292329] aspect-[4/3] max-h-[62vh] w-full flex items-center justify-center overflow-hidden">
          <SalonImage
            src={currentItem.image}
            alt={currentItem.alt}
            fallbackTitle={currentItem.title}
            className="w-full h-full object-contain bg-[#292329]"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photograph"
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#292329] flex items-center justify-center shadow-md transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photograph"
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#292329] flex items-center justify-center shadow-md transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Caption & action */}
        <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
          <div className="max-w-xl">
            <h3 className="font-display text-xl font-semibold text-[#292329]">
              {currentItem.title}
            </h3>
            <p className="mt-1 text-sm text-[#5C525C] leading-relaxed">
              {currentItem.description}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onEnquireLook(currentItem.relatedService);
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#D85B91] hover:bg-[#B53E72] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
          >
            <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
            Enquire About This Look
          </button>
        </div>
      </div>
    </div>
  );
}
