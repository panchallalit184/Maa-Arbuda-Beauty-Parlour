import { SALON_IMAGES } from '../config/salonConfig';
import { SalonImage } from './SalonImage';

const ABOUT_HIGHLIGHTS = [
  {
    title: 'Personal Attention',
    detail: 'Every visit begins with listening closely to your skin needs, outfit palette, and comfort.',
  },
  {
    title: 'Customer Satisfaction',
    detail: 'Dedicated finishing touches so you leave feeling confident, graceful, and genuinely cared for.',
  },
  {
    title: 'Beauty & Bridal Services',
    detail: 'From daily grooming and facials to full bridal makeup, mehndi, and traditional wedding dressing.',
  },
  {
    title: 'Calm, Hygienic Space',
    detail: 'A spotless, welcoming parlour designed around privacy, gentle care, and peaceful self-care.',
  },
] as const;

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Salon imagery composition */}
          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-3xl overflow-hidden border border-[#F0DCE5] shadow-[0_12px_36px_rgba(41,35,41,0.06)] aspect-[4/3]">
              <SalonImage
                src={SALON_IMAGES.salonInterior}
                alt="Sunlit blush velvet chairs and marble vanity mirrors inside Maa Arbuda Beauty Parlour"
                fallbackTitle="Maa Arbuda Studio"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
              <div className="sm:col-span-7 rounded-2xl overflow-hidden border border-[#F0DCE5] aspect-[16/10] sm:aspect-auto sm:h-44">
                <SalonImage
                  src={SALON_IMAGES.skincareSpa}
                  alt="Rosewater botanical skincare ritual products and soft spa towels"
                  fallbackTitle="Botanical Skincare"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-5 rounded-2xl bg-[#FFF5F8] border border-[#F0DCE5] p-5 flex flex-col justify-center">
                <p className="text-xs font-medium text-[#B53E72]">Our Promise</p>
                <p className="font-display text-lg font-medium text-[#292329] mt-1.5 leading-snug">
                  Graceful beauty rooted in warmth and dedicated care.
                </p>
              </div>
            </div>
          </div>

          {/* Editorial copy & highlights */}
          <div className="lg:col-span-6">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#B53E72] mb-3">
              About Us
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#292329] leading-tight">
              About Maa Arbuda Beauty Parlour
            </h2>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#5C525C]">
              Welcome to Maa Arbuda Beauty Parlour, your destination for beauty, elegance and
              self-care. We believe every woman deserves to feel confident and beautiful. We provide
              beauty and bridal services with care, attention and dedication.
            </p>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#5C525C]">
              Whether you are preparing for your wedding morning, attending a family celebration, or
              taking a quiet hour for skincare and hair care, our parlour brings together refined
              technique and heartfelt personal hospitality.
            </p>

            {/* Clean hairline-divided feature grid (no cards-within-cards) */}
            <div className="mt-9 pt-8 border-t border-[#F0DCE5] grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div key={item.title}>
                  <h3 className="font-display text-lg font-semibold text-[#292329]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5C525C]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
