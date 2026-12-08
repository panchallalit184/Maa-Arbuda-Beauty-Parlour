import { Facebook, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SALON_CONFIG, buildTelUrl, buildWhatsAppUrl } from '../config/salonConfig';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onSelectService: (serviceName: string) => void;
}

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Bridal Makeup', href: '#bridal' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact Us', href: '#contact' },
] as const;

const FEATURED_SERVICES = [
  'Bridal Makeup',
  'Party Makeup',
  'Engagement Makeup',
  'Mehndi Application',
  'Bridal Dressing',
  'Hair Styling',
  'Facial',
  'Skin Care',
] as const;

export function Footer({ onSelectService }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const telHref = buildTelUrl(SALON_CONFIG.phoneNumber);
  const whatsAppHref = buildWhatsAppUrl(SALON_CONFIG.defaultWhatsAppMessage);

  return (
    <footer className="bg-[#292329] text-white/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="inline-flex items-center gap-3 text-white hover:opacity-95 transition-opacity"
            >
              <BrandMark
                variant="dark"
                className="h-14 w-14 sm:h-16 sm:w-16"
              />
              <span className="font-display text-lg sm:text-xl font-semibold tracking-tight">
                {SALON_CONFIG.businessName}
              </span>
            </a>

            <p className="mt-4 text-sm leading-relaxed text-white/75 max-w-sm">
              {SALON_CONFIG.shortDescription}
            </p>
            <p lang="hi" className="mt-3 text-sm font-medium text-[#F8C8DC]">
              {SALON_CONFIG.hindiTagline}
            </p>

            {/* Social media links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={SALON_CONFIG.socialLinks.instagram || '#contact'}
                target={SALON_CONFIG.socialLinks.instagram ? '_blank' : undefined}
                rel={SALON_CONFIG.socialLinks.instagram ? 'noopener noreferrer' : undefined}
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-white/20 hover:border-[#F8C8DC] hover:text-[#F8C8DC] flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={SALON_CONFIG.socialLinks.facebook || '#contact'}
                target={SALON_CONFIG.socialLinks.facebook ? '_blank' : undefined}
                rel={SALON_CONFIG.socialLinks.facebook ? 'noopener noreferrer' : undefined}
                aria-label="Facebook"
                className="w-10 h-10 rounded-full border border-white/20 hover:border-[#F8C8DC] hover:text-[#F8C8DC] flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full border border-white/20 hover:border-[#F8C8DC] hover:text-[#F8C8DC] flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#F8C8DC] transition-colors inline-block py-0.5"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-semibold text-white">Popular Services</h3>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-y-2.5 gap-x-4 text-sm text-white/75">
              {FEATURED_SERVICES.map((serviceName) => (
                <li key={serviceName}>
                  <button
                    type="button"
                    onClick={() => onSelectService(serviceName)}
                    className="text-left hover:text-[#F8C8DC] transition-colors py-0.5"
                  >
                    {serviceName}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact summary */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-semibold text-white">Contact Info</h3>
            <ul className="mt-4 space-y-3.5 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#F8C8DC] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={telHref ?? `tel:${SALON_CONFIG.phoneNumber}`}
                  className="hover:text-[#F8C8DC] transition-colors tabular-nums"
                >
                  {SALON_CONFIG.phoneNumber}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle
                  className="w-4 h-4 text-[#F8C8DC] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F8C8DC] transition-colors tabular-nums"
                >
                  {SALON_CONFIG.whatsappNumber}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F8C8DC] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">{SALON_CONFIG.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright bar */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65">
          <p>
            © {currentYear} {SALON_CONFIG.businessName}. All rights reserved.
          </p>
          <p>Bridal Makeup · Mehndi · Hair Styling · Beauty Care</p>
        </div>
      </div>
    </footer>
  );
}
