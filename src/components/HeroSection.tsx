import { motion } from 'motion/react';
import { ArrowRight, Calendar } from 'lucide-react';
import { SALON_CONFIG, SALON_IMAGES } from '../config/salonConfig';
import { SalonImage } from './SalonImage';

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF5F8] via-[#FFF9FB] to-white border-b border-[#F0DCE5]"
    >
      {/* Subtle soft-pink ambient backdrop glow */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-[460px] h-[460px] rounded-full bg-[#F8C8DC]/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-24 w-[360px] h-[360px] rounded-full bg-[#F8C8DC]/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Editorial copy column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#B53E72] mb-4">
              Bridal Makeup <span aria-hidden="true" className="mx-1.5 text-[#D85B91]">·</span> Mehndi Artistry{' '}
              <span aria-hidden="true" className="mx-1.5 text-[#D85B91]">·</span> Beauty Care
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.6rem)] font-semibold leading-[1.12] tracking-tight text-[#292329] max-w-xl">
              {SALON_CONFIG.heroHeading}
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#5C525C] max-w-lg">
              {SALON_CONFIG.heroSubheading}
            </p>

            {/* Hindi Tagline */}
            <div className="mt-6 flex items-center gap-3.5">
              <span className="h-px w-10 bg-[#D85B91]/60 shrink-0" aria-hidden="true" />
              <p lang="hi" className="text-lg sm:text-xl font-medium text-[#B53E72]">
                {SALON_CONFIG.hindiTagline}
              </p>
            </div>

            {/* Action buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#D85B91] hover:bg-[#B53E72] text-white text-sm sm:text-base font-medium transition-colors duration-150 shadow-sm min-h-[48px] whitespace-nowrap shrink-0"
              >
                <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                Book Appointment
              </button>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-[#FFF5F8] text-[#292329] border border-[#E5C5D4] hover:border-[#D85B91] text-sm sm:text-base font-medium transition-colors duration-150 min-h-[48px] whitespace-nowrap shrink-0"
              >
                Explore Our Services
                <ArrowRight className="w-4 h-4 text-[#D85B91] shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Clean unboxed studio highlights */}
            <div className="mt-10 pt-6 border-t border-[#F0DCE5] grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <p className="font-display text-lg font-semibold text-[#292329]">Bridal</p>
                <p className="text-xs sm:text-sm text-[#5C525C] mt-0.5">Makeup &amp; Dressing</p>
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-[#292329]">Mehndi</p>
                <p className="text-xs sm:text-sm text-[#5C525C] mt-0.5">Traditional &amp; Floral</p>
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-[#292329]">Self-Care</p>
                <p className="text-xs sm:text-sm text-[#5C525C] mt-0.5">Hair &amp; Skin Rituals</p>
              </div>
            </div>
          </motion.div>

          {/* Editorial bridal photograph column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <div className="relative w-full rounded-3xl overflow-hidden bg-white p-2.5 sm:p-3 border border-[#F0DCE5] shadow-[0_18px_50px_rgba(216,91,145,0.10)] flex flex-col">
              <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[460px] rounded-2xl overflow-hidden">
                <SalonImage
                  src={SALON_IMAGES.heroBridal}
                  alt="Radiant Indian bride dressed in crimson lehenga with traditional bridal makeup at Maa Arbuda Beauty Parlour"
                  loading="eager"
                  fallbackTitle="Bridal Makeup Showcase"
                  className="w-full h-full object-cover object-top"
                />
                {/* Measured contrast scrim for caption */}
                <div
                  className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#292329]/80 via-[#292329]/30 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4 text-white">
                  <div>
                    <p className="text-xs text-[#F8C8DC] font-medium">Signature Bridal Studio</p>
                    <p className="font-display text-lg sm:text-xl font-medium mt-0.5">
                      Timeless Indian Bridal Artistry
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
