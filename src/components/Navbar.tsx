import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { SALON_CONFIG } from '../config/salonConfig';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Bridal Makeup', href: '#bridal' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact Us', href: '#contact' },
] as const;

export function Navbar({ onBookClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMobileNav = () => {
    setMobileMenuOpen(false);
  };

  const handleMobileBook = () => {
    setMobileMenuOpen(false);
    onBookClick();
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#F0DCE5] shadow-[0_4px_20px_rgba(41,35,41,0.04)]'
          : 'bg-[#FFF5F8]/92 backdrop-blur-md border-b border-[#F0DCE5]/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4 sm:gap-6">
        {/* Zone 1: Brand logo and wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 sm:gap-3 text-[#292329] hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
        >
          <BrandMark
            priority
            variant="light"
            className="h-11 w-11 sm:h-12 sm:w-12 lg:h-[52px] lg:w-[52px]"
          />
          <span className="font-display text-base sm:text-lg lg:text-xl font-semibold tracking-tight text-[#292329]">
            {SALON_CONFIG.businessName}
          </span>
        </a>

        {/* Zone 2: Primary text links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#5C525C] hover:text-[#B53E72] transition-colors duration-150 whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#D85B91] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#D85B91] hover:bg-[#B53E72] text-white text-sm font-medium transition-colors duration-150 shadow-sm whitespace-nowrap shrink-0 min-h-[40px]"
          >
            Book Appointment
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#292329] hover:bg-[#FCE7F0] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden bg-white border-b border-[#F0DCE5] shadow-md"
        >
          <nav aria-label="Mobile navigation" className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleMobileNav}
                className="px-4 py-3 rounded-xl text-base font-medium text-[#292329] hover:bg-[#FFF5F8] hover:text-[#B53E72] transition-colors min-h-[44px] flex items-center"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-[#F0DCE5]">
              <button
                type="button"
                onClick={handleMobileBook}
                className="w-full py-3 px-5 rounded-full bg-[#D85B91] hover:bg-[#B53E72] text-white text-sm font-semibold transition-colors min-h-[44px]"
              >
                Book Appointment
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
