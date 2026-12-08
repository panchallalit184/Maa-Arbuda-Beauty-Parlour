import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  SALON_CONFIG,
  buildTelUrl,
  buildWhatsAppUrl,
} from '../config/salonConfig';

export function ContactSection() {
  const telHref = buildTelUrl(SALON_CONFIG.phoneNumber);
  const whatsAppHref = buildWhatsAppUrl(SALON_CONFIG.defaultWhatsAppMessage);

  return (
    <section
      id="contact"
      className="bg-[#FFF5F8] py-16 sm:py-24 border-t border-[#F0DCE5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs sm:text-sm font-medium tracking-wide text-[#B53E72] mb-2.5">
            Contact Us
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#292329] leading-tight">
            Visit {SALON_CONFIG.businessName}
          </h2>
          <p className="mt-3 text-base text-[#5C525C] leading-relaxed">
            Reach out by phone, WhatsApp, or visit our parlour for bridal consultations, beauty
            treatments, and pricing details.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact details card */}
          <div className="lg:col-span-6 bg-white rounded-3xl border border-[#F0DCE5] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#292329]">
                {SALON_CONFIG.businessName}
              </h3>
              <p className="text-sm text-[#5C525C] mt-1">
                Bridal Makeup · Mehndi · Hair &amp; Beauty Studio
              </p>

              <dl className="mt-7 space-y-5 border-t border-[#F4E6EC] pt-6">
                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#D85B91] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-[#8B7D8B]">Mobile Number</dt>
                    <dd className="text-sm sm:text-base font-medium text-[#292329] mt-0.5 tabular-nums">
                      {telHref ? (
                        <a
                          href={telHref}
                          className="hover:text-[#B53E72] transition-colors"
                        >
                          {SALON_CONFIG.phoneNumber}
                        </a>
                      ) : (
                        SALON_CONFIG.phoneNumber
                      )}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MessageCircle
                    className="w-5 h-5 text-[#D85B91] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-medium text-[#8B7D8B]">WhatsApp</dt>
                    <dd className="text-sm sm:text-base font-medium text-[#292329] mt-0.5 tabular-nums">
                      <a
                        href={whatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#B53E72] transition-colors"
                      >
                        {SALON_CONFIG.whatsappNumber}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#D85B91] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-[#8B7D8B]">Address</dt>
                    <dd className="text-sm sm:text-base font-medium text-[#292329] mt-0.5 leading-relaxed">
                      {SALON_CONFIG.address}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#D85B91] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-[#8B7D8B]">Opening Hours</dt>
                    <dd className="text-sm sm:text-base font-medium text-[#292329] mt-0.5">
                      {SALON_CONFIG.openingHours}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Action buttons */}
            <div className="mt-8 pt-6 border-t border-[#F4E6EC]">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={telHref ?? `tel:${SALON_CONFIG.phoneNumber}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#D85B91] hover:bg-[#B53E72] text-white text-sm font-medium transition-colors min-h-[46px] whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  Call Now
                </a>

                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#FFF5F8] hover:bg-[#FCE7F0] text-[#B53E72] border border-[#E5C5D4] text-sm font-medium transition-colors min-h-[46px] whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Google Maps location placeholder */}
          <div className="lg:col-span-6 bg-white rounded-3xl border border-[#F0DCE5] p-3 flex flex-col">
            <div className="relative flex-1 min-h-[340px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#FFF5F8] via-[#FCE7F0]/75 to-[#F8C8DC]/45 flex flex-col items-center justify-center p-8 text-center">
              {/* Subtle decorative street grid lines */}
              <svg
                viewBox="0 0 400 280"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="absolute inset-0 w-full h-full opacity-45 pointer-events-none"
                aria-hidden="true"
              >
                <path d="M0 70H400M0 155H400M0 225H400" stroke="#D85B91" strokeOpacity="0.18" strokeWidth="1" />
                <path d="M90 0V280M200 0V280M315 0V280" stroke="#D85B91" strokeOpacity="0.18" strokeWidth="1" />
                <path d="M35 280L210 155L385 45" stroke="#D85B91" strokeOpacity="0.25" strokeWidth="2.5" strokeDasharray="6 6" />
              </svg>

              <div className="relative z-10 max-w-sm bg-white/95 backdrop-blur-sm rounded-2xl border border-[#F0DCE5] p-6 shadow-sm">
                <div className="w-12 h-12 rounded-full bg-[#FFF5F8] border border-[#F0DCE5] text-[#D85B91] flex items-center justify-center mx-auto">
                  <MapPin className="w-6 h-6" aria-hidden="true" />
                </div>
                <p className="text-xs font-medium text-[#B53E72] mt-3.5">
                  Google Maps Location Placeholder
                </p>
                <h3 className="font-display text-xl font-semibold text-[#292329] mt-1">
                  {SALON_CONFIG.businessName}
                </h3>
                <p className="text-sm text-[#5C525C] mt-2 leading-relaxed">
                  {SALON_CONFIG.address}
                </p>

                {SALON_CONFIG.googleMapsUrl ? (
                  <a
                    href={SALON_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#D85B91] hover:bg-[#B53E72] text-white text-xs sm:text-sm font-medium transition-colors min-h-[40px]"
                  >
                    Open in Google Maps
                  </a>
                ) : (
                  <p className="mt-4 text-xs text-[#8B7D8B] pt-3 border-t border-[#F4E6EC]">
                    Add your Google Maps link or embed URL in{' '}
                    <code className="text-[#B53E72]">salonConfig.ts</code> once your shop pin is
                    ready.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
