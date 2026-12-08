import { Calendar, Eye } from 'lucide-react';
import { GALLERY_ITEMS, SALON_IMAGES, type GalleryItem } from '../config/salonConfig';
import { SalonImage } from './SalonImage';

interface BridalShowcaseSectionProps {
  onBookBridal: () => void;
  onInspectLook: (item: GalleryItem) => void;
}

const BRIDAL_PILLARS = [
  {
    step: '01',
    title: 'Traditional Indian Bridal Makeup',
    text: 'Long-wear, photo-friendly bridal base and expressive eye artistry harmonized with your skin tone and bridal attire.',
  },
  {
    step: '02',
    title: 'Bridal Dressing & Draping',
    text: 'Secure dupatta setting, refined lehenga or saree pleating, and balanced bridal jewelry placement.',
  },
  {
    step: '03',
    title: 'Intricate Bridal Mehndi',
    text: 'Hand-crafted paisley, lotus, and ceremonial henna artistry applied with rich natural mehndi.',
  },
  {
    step: '04',
    title: 'Floral Bridal Hair Styling',
    text: 'Structured buns, soft waves, and fresh jasmine gajra styling crafted to stay comfortable through every ritual.',
  },
] as const;

export function BridalShowcaseSection({
  onBookBridal,
  onInspectLook,
}: BridalShowcaseSectionProps) {
  const bridalLooks = [
    {
      label: 'Traditional Bridal Look',
      subtitle: 'Crimson lehenga, kundan jewelry & luminous finish',
      image: SALON_IMAGES.heroBridal,
      galleryMatch: GALLERY_ITEMS[0],
    },
    {
      label: 'Wedding & Engagement Glamour',
      subtitle: 'Soft-glam rose tones for sangeet & ring ceremonies',
      image: SALON_IMAGES.partyMakeup,
      galleryMatch: GALLERY_ITEMS[1],
    },
    {
      label: 'Bridal Mehndi Artistry',
      subtitle: 'Detailed lotus & paisley ceremonial henna designs',
      image: SALON_IMAGES.bridalMehndi,
      galleryMatch: GALLERY_ITEMS[2],
    },
    {
      label: 'Bridal Dressing & Floral Hairdo',
      subtitle: 'Textured bun with fresh jasmine gajra & rosebuds',
      image: SALON_IMAGES.bridalHair,
      galleryMatch: GALLERY_ITEMS[3],
    },
  ];

  return (
    <section id="bridal" className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Editorial bridal intro */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#B53E72] mb-2.5">
              Bridal Showcase
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#292329] leading-tight">
              Make Your Special Day Beautiful
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#5C525C]">
              Professional bridal makeup and complete bridal styling to make your special moments
              unforgettable.
            </p>

            {/* Editorial bridal process breakdown */}
            <div className="mt-8 space-y-5 border-t border-[#F0DCE5] pt-7">
              {BRIDAL_PILLARS.map((pillar) => (
                <div key={pillar.step} className="flex items-start gap-4">
                  <span className="font-display text-sm font-semibold text-[#D85B91] tabular-nums pt-0.5 shrink-0">
                    {pillar.step}.
                  </span>
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-semibold text-[#292329]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#5C525C] leading-relaxed">{pillar.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <button
                type="button"
                onClick={onBookBridal}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#D85B91] hover:bg-[#B53E72] text-white text-sm sm:text-base font-medium transition-colors duration-150 shadow-sm min-h-[48px] whitespace-nowrap"
              >
                <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                Book Bridal Appointment
              </button>
            </div>
          </div>

          {/* 2x2 Editorial Bridal Showcase Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {bridalLooks.map((look) => (
              <button
                key={look.label}
                type="button"
                onClick={() => onInspectLook(look.galleryMatch)}
                className="group relative text-left rounded-2xl overflow-hidden border border-[#F0DCE5] bg-[#FFF5F8] aspect-[4/3] focus-visible:ring-2 focus-visible:ring-[#D85B91]"
              >
                <SalonImage
                  src={look.image}
                  alt={look.galleryMatch.alt}
                  fallbackTitle={look.label}
                  className="w-full h-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#292329]/80 via-[#292329]/20 to-transparent transition-opacity duration-200"
                  aria-hidden="true"
                />
                <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 text-[#292329] flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150">
                  <Eye className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="font-display text-lg font-medium leading-snug">{look.label}</p>
                  <p className="text-xs text-[#F8C8DC] mt-1">{look.subtitle}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
