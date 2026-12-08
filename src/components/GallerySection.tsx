import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryCategory, type GalleryItem } from '../config/salonConfig';
import { SalonImage } from './SalonImage';

interface GallerySectionProps {
  onOpenLightbox: (items: GalleryItem[], index: number) => void;
}

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Bridal Makeup',
  'Party Makeup',
  'Mehndi Designs',
  'Hair Styling',
  'Beauty Treatments',
];

export function GallerySection({ onOpenLightbox }: GallerySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');

  const visibleItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id="gallery" className="bg-[#FFF5F8] py-16 sm:py-24 border-y border-[#F0DCE5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & category filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#B53E72] mb-2.5">
              Photo Gallery
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#292329] leading-tight">
              Moments of Grace &amp; Beauty
            </h2>
            <p className="mt-3 text-base text-[#5C525C] leading-relaxed">
              Browse curated studio previews across bridal looks, festive makeup, mehndi art, hair
              styling, and skincare rituals. Select any photograph to view full screen.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery photographs"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-[#F0DCE5] rounded-2xl self-start lg:self-auto"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] ${
                    isActive
                      ? 'bg-[#D85B91] text-white shadow-sm'
                      : 'text-[#5C525C] hover:text-[#292329] hover:bg-[#FFF5F8]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive gallery grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenLightbox(visibleItems, idx)}
              className="group relative text-left rounded-2xl overflow-hidden bg-white border border-[#F0DCE5] aspect-[4/3] focus-visible:ring-2 focus-visible:ring-[#D85B91]"
            >
              <SalonImage
                src={item.image}
                alt={item.alt}
                fallbackTitle={item.title}
                className="w-full h-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.04]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#292329]/82 via-[#292329]/25 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-200"
                aria-hidden="true"
              />
              <span
                className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 text-[#292329] flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150"
                aria-hidden="true"
              >
                <Maximize2 className="w-4 h-4" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-xs font-medium text-[#F8C8DC]">{item.category}</p>
                <p className="font-display text-lg font-medium mt-0.5 leading-snug">{item.title}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
