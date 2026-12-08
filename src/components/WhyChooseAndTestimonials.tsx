import { Info } from 'lucide-react';
import { SAMPLE_TESTIMONIALS, WHY_CHOOSE_ITEMS } from '../config/salonConfig';

export function WhyChooseAndTestimonials() {
  return (
    <>
      {/* Why Choose Us */}
      <section id="why-choose-us" className="bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#B53E72] mb-2.5">
              Why Choose Us
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#292329] leading-tight">
              Thoughtful Care in Every Detail
            </h2>
            <p className="mt-3 text-base text-[#5C525C] leading-relaxed">
              Every service at Maa Arbuda Beauty Parlour is guided by patience, cleanliness, and
              genuine attention to your comfort.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#F0DCE5]">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.number}
                className="p-7 sm:p-8 border-r border-b border-[#F0DCE5] bg-white hover:bg-[#FFF9FB] transition-colors duration-150"
              >
                <p className="font-display text-sm font-semibold text-[#D85B91] tabular-nums">
                  {item.number}.
                </p>
                <h3 className="font-display text-xl font-semibold text-[#292329] mt-2">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C525C]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Testimonials (Transparently marked as sample demo placeholders) */}
      <section
        id="testimonials"
        className="bg-[#FFF5F8] py-16 sm:py-24 border-y border-[#F0DCE5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#B53E72] mb-2.5">
                Client Experiences
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#292329] leading-tight">
                Words of Appreciation
              </h2>
            </div>

            <div className="flex items-start gap-2.5 px-4 py-3 rounded-xl bg-white border border-[#F0DCE5] max-w-md">
              <Info className="w-4 h-4 text-[#B53E72] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-xs leading-relaxed text-[#5C525C]">
                <span className="font-semibold text-[#292329]">Sample Demo Content:</span> The cards
                below are layout placeholders and not real customer reviews. Replace them with
                verified client testimonials before publishing.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SAMPLE_TESTIMONIALS.map((review) => (
              <figure
                key={review.id}
                className="bg-white rounded-2xl border border-[#F0DCE5] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-[#5C525C] pb-4 border-b border-[#F4E6EC]">
                    <span className="font-medium text-[#B53E72]">{review.occasion}</span>
                    <span className="text-[#8B7D8B]">Demo Placeholder</span>
                  </div>
                  <blockquote className="mt-5 text-sm sm:text-[15px] leading-relaxed text-[#5C525C] italic">
                    “{review.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-6 pt-4 border-t border-[#F4E6EC]">
                  <p className="font-display text-base font-semibold text-[#292329]">
                    {review.label}
                  </p>
                  <p className="text-xs text-[#8B7D8B] mt-0.5">
                    Verified client name to be added
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
