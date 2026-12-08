import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SALON_SERVICES, type ServiceCategory } from '../config/salonConfig';
import { SalonImage } from './SalonImage';
import { ServiceArtwork } from './ServiceArtwork';

interface ServicesSectionProps {
  onEnquireService: (serviceName: string) => void;
}

type ServiceFilter = 'All' | ServiceCategory;

const FILTER_OPTIONS: ServiceFilter[] = [
  'All',
  'Bridal & Makeup',
  'Hair Care',
  'Skin & Beauty',
];

export function ServicesSection({ onEnquireService }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ServiceFilter>('All');

  const filteredServices =
    activeFilter === 'All'
      ? SALON_SERVICES
      : SALON_SERVICES.filter((service) => service.category === activeFilter);

  const getCount = (filter: ServiceFilter) =>
    filter === 'All'
      ? SALON_SERVICES.length
      : SALON_SERVICES.filter((service) => service.category === filter).length;

  return (
    <section id="services" className="bg-[#FFF5F8] py-16 sm:py-24 border-y border-[#F0DCE5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#B53E72] mb-2.5">
              Our Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#292329] leading-tight">
              Curated Beauty &amp; Bridal Treatments
            </h2>
            <p className="mt-3 text-base text-[#5C525C] leading-relaxed">
              Explore our complete range of bridal artistry, mehndi, hair styling, and gentle skin
              care services crafted for every occasion.
            </p>
          </div>

          {/* Interactive filter control */}
          <div
            role="tablist"
            aria-label="Filter services by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-[#F0DCE5] rounded-2xl self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] ${
                    isActive
                      ? 'bg-[#D85B91] text-white shadow-sm'
                      : 'text-[#5C525C] hover:text-[#292329] hover:bg-[#FFF5F8]'
                  }`}
                >
                  {filter}{' '}
                  <span
                    className={`tabular-nums ml-1 text-xs ${
                      isActive ? 'text-white/85' : 'text-[#8B7D8B]'
                    }`}
                  >
                    ({getCount(filter)})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="group bg-white rounded-2xl border border-[#F0DCE5] overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(216,91,145,0.10)]"
            >
              {/* Visual frame */}
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#FCE7F0]/40">
                {service.image ? (
                  <SalonImage
                    src={service.image}
                    alt={service.imageAlt ?? service.name}
                    fallbackTitle={service.name}
                    className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                ) : service.artwork ? (
                  <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.02]">
                    <ServiceArtwork variant={service.artwork} title={service.name} />
                  </div>
                ) : null}
              </div>

              {/* Card body */}
              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs font-medium text-[#B53E72]">{service.category}</p>
                <h3 className="font-display text-xl font-semibold text-[#292329] mt-1">
                  {service.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C525C] flex-1">
                  {service.description}
                </p>

                <div className="mt-5 pt-4 border-t border-[#F4E6EC] flex items-center justify-between gap-4">
                  <span className="text-xs sm:text-sm font-medium text-[#5C525C]">
                    {service.priceLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => onEnquireService(service.name)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFF5F8] hover:bg-[#D85B91] text-[#B53E72] hover:text-white border border-[#F0DCE5] hover:border-[#D85B91] text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
                  >
                    Enquire Now
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
