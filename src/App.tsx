import { useState } from 'react';
import { GALLERY_ITEMS, type GalleryItem } from './config/salonConfig';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { BridalShowcaseSection } from './components/BridalShowcaseSection';
import { GallerySection } from './components/GallerySection';
import { WhyChooseAndTestimonials } from './components/WhyChooseAndTestimonials';
import { AppointmentSection } from './components/AppointmentSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('Bridal Makeup');
  const [lightboxItems, setLightboxItems] = useState<GalleryItem[]>(GALLERY_ITEMS);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const scrollToBooking = (serviceName?: string) => {
    if (serviceName) {
      setSelectedService(serviceName);
    }
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenLightbox = (items: GalleryItem[], index: number) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  };

  const handleInspectSingleLook = (item: GalleryItem) => {
    const idx = GALLERY_ITEMS.findIndex((g) => g.id === item.id);
    setLightboxItems(GALLERY_ITEMS);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF5F8] text-[#292329] overflow-x-clip">
      <Navbar onBookClick={() => scrollToBooking()} />

      <main className="flex-1">
        <HeroSection onBookClick={() => scrollToBooking()} />

        <AboutSection />

        <ServicesSection onEnquireService={(serviceName) => scrollToBooking(serviceName)} />

        <BridalShowcaseSection
          onBookBridal={() => scrollToBooking('Bridal Makeup')}
          onInspectLook={handleInspectSingleLook}
        />

        <GallerySection onOpenLightbox={handleOpenLightbox} />

        <WhyChooseAndTestimonials />

        <AppointmentSection preselectedService={selectedService} />

        <ContactSection />
      </main>

      <Footer onSelectService={(serviceName) => scrollToBooking(serviceName)} />

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIndex) => setLightboxIndex(nextIndex)}
        onEnquireLook={(serviceName) => scrollToBooking(serviceName)}
      />

      <FloatingWhatsAppButton />
    </div>
  );
}
