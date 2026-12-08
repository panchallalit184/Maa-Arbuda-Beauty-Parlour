/**
 * Centralized Business Configuration for Maa Arbuda Beauty Parlour.
 * Edit phone numbers, WhatsApp number, shop address, opening hours,
 * social links, and service pricing labels in one place.
 */

export const SALON_IMAGES = {
  logo: '/assets/aistudio/Gemini_Generated_Image_c8rvfsc8rvfsc8rv__1__6f82b448.png',
  heroBridal: '/src/assets/images/hero_bridal_makeup_1796488204209.jpg',
  salonInterior: '/src/assets/images/about_salon_interior_1796488205093.jpg',
  bridalMehndi: '/src/assets/images/bridal_mehndi_art_1796488206688.jpg',
  partyMakeup: '/src/assets/images/party_engagement_makeup_1796488207838.jpg',
  bridalHair: '/src/assets/images/hair_styling_bridal_1796488207833.jpg',
  skincareSpa: '/src/assets/images/skincare_facial_spa_1796488208400.jpg',
} as const;

export const SALON_CONFIG = {
  businessName: 'Maa Arbuda Beauty Parlour',
  heroHeading: 'Welcome to Maa Arbuda Beauty Parlour',
  heroSubheading: 'Enhance Your Natural Beauty With Love, Care & Professional Touch.',
  hindiTagline: 'आपकी सुंदरता, हमारा विश्वास।',
  shortDescription:
    'Dedicated to bridal makeup, mehndi artistry, hair styling, and thoughtful beauty care in a calm, welcoming parlour environment.',
  // Replace placeholders below with your live business details (e.g. "+91 98765 43210")
  phoneNumber: '9979606521',
  whatsappNumber: '9979606521',
  defaultWhatsAppMessage:
    'Hello Maa Arbuda Beauty Parlour, I want to know about your beauty services and appointment.',
  address: '[ADD YOUR FULL SHOP ADDRESS]',
  openingHours: '[ADD BUSINESS TIMINGS]',
  // Optional: Paste a Google Maps share URL when ready (e.g. "https://maps.google.com/?q=...")
  googleMapsUrl: '',
  socialLinks: {
    instagram: '',
    facebook: '',
  },
} as const;

/**
 * Extracts numeric digits from a configured phone/WhatsApp number.
 * Returns null if the placeholder text has not been replaced with real digits yet.
 */
export function getValidPhoneDigits(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  return digits.length >= 10 ? digits : null;
}

/**
 * Formats a 10-digit Indian mobile number with country code 91 for universal tel: and wa.me links.
 */
export function formatIndiaE164Digits(raw: string): string | null {
  const digits = getValidPhoneDigits(raw);
  if (!digits) return null;
  return digits.length === 10 ? `91${digits}` : digits;
}

/**
 * Builds a universal tel: link for Call Now buttons on mobile and desktop.
 */
export function buildTelUrl(raw: string = SALON_CONFIG.phoneNumber): string | null {
  const e164 = formatIndiaE164Digits(raw);
  return e164 ? `tel:+${e164}` : null;
}

/**
 * Builds a ready-to-use WhatsApp click-to-chat URL with pre-filled message.
 */
export function buildWhatsAppUrl(message: string = SALON_CONFIG.defaultWhatsAppMessage): string {
  const e164 = formatIndiaE164Digits(SALON_CONFIG.whatsappNumber);
  const encoded = encodeURIComponent(message);
  if (e164) {
    return `https://wa.me/${e164}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

export type ServiceCategory = 'Bridal & Makeup' | 'Hair Care' | 'Skin & Beauty';

export type ServiceArtworkKey =
  | 'engagement'
  | 'bridal-dressing'
  | 'hair-cutting'
  | 'hair-treatment'
  | 'cleanup'
  | 'threading'
  | 'waxing'
  | 'skin-care';

export interface SalonService {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  priceLabel: string;
  image?: string;
  imageAlt?: string;
  artwork?: ServiceArtworkKey;
}

export const SALON_SERVICES: SalonService[] = [
  {
    id: 'bridal-makeup',
    name: 'Bridal Makeup',
    category: 'Bridal & Makeup',
    description:
      'Tailored traditional and contemporary bridal artistry crafted for long-lasting radiance throughout every wedding ceremony.',
    priceLabel: 'Contact for Price',
    image: SALON_IMAGES.heroBridal,
    imageAlt: 'Traditional Indian bride with luminous bridal makeup and kundan jewelry',
  },
  {
    id: 'party-makeup',
    name: 'Party Makeup',
    category: 'Bridal & Makeup',
    description:
      'Refined soft-glam and festive makeup tailored to complement your outfit, lighting, and personal comfort.',
    priceLabel: 'Contact for Price',
    image: SALON_IMAGES.partyMakeup,
    imageAlt: 'Woman wearing glowing pastel soft-glam party makeup and pearl hairpins',
  },
  {
    id: 'engagement-makeup',
    name: 'Engagement Makeup',
    category: 'Bridal & Makeup',
    description:
      'Fresh, luminous ring-ceremony makeup with softly sculpted features and timeless elegance for close-up photographs.',
    priceLabel: 'Contact for Price',
    artwork: 'engagement',
  },
  {
    id: 'mehndi-application',
    name: 'Mehndi Application',
    category: 'Bridal & Makeup',
    description:
      'Intricate bridal, festive, and contemporary floral mehndi patterns applied with rich natural henna for deep stain.',
    priceLabel: 'Contact for Price',
    image: SALON_IMAGES.bridalMehndi,
    imageAlt: 'Intricate traditional Indian bridal mehndi henna designs on bride hands',
  },
  {
    id: 'bridal-dressing',
    name: 'Bridal Dressing',
    category: 'Bridal & Makeup',
    description:
      'Graceful lehenga dupatta pinning, traditional saree draping, and secure jewelry setting for effortless wedding-day poise.',
    priceLabel: 'Contact for Price',
    artwork: 'bridal-dressing',
  },
  {
    id: 'hair-styling',
    name: 'Hair Styling',
    category: 'Hair Care',
    description:
      'Sculpted bridal floral buns, fresh gajra adornments, soft waves, and festive updos designed to hold beautifully.',
    priceLabel: 'Contact for Price',
    image: SALON_IMAGES.bridalHair,
    imageAlt: 'Bridal textured low bun hairdo adorned with fresh jasmine gajra and blush roses',
  },
  {
    id: 'hair-cutting',
    name: 'Hair Cutting',
    category: 'Hair Care',
    description:
      'Thoughtful precision haircuts, layered trims, and face-framing shapes suited to your natural hair texture.',
    priceLabel: 'Contact for Price',
    artwork: 'hair-cutting',
  },
  {
    id: 'hair-treatment',
    name: 'Hair Treatment',
    category: 'Hair Care',
    description:
      'Nourishing hair spa rituals, deep conditioning masks, and restorative care to bring back smoothness and natural shine.',
    priceLabel: 'Contact for Price',
    artwork: 'hair-treatment',
  },
  {
    id: 'facial',
    name: 'Facial',
    category: 'Skin & Beauty',
    description:
      'Rejuvenating customized facials with gentle botanical formulations and relaxing massage for clear, glowing skin.',
    priceLabel: 'Contact for Price',
    image: SALON_IMAGES.skincareSpa,
    imageAlt: 'Botanical rosewater facial mist, rose quartz roller, and plush spa towels on marble vanity',
  },
  {
    id: 'cleanup',
    name: 'Cleanup',
    category: 'Skin & Beauty',
    description:
      'Gentle pore-refining skin cleanup to remove impurities, soothe dullness, and refresh your daily glow.',
    priceLabel: 'Contact for Price',
    artwork: 'cleanup',
  },
  {
    id: 'threading',
    name: 'Threading',
    category: 'Skin & Beauty',
    description:
      'Clean, gentle eyebrow shaping and facial threading performed with careful hygiene and delicate precision.',
    priceLabel: 'Contact for Price',
    artwork: 'threading',
  },
  {
    id: 'waxing',
    name: 'Waxing',
    category: 'Skin & Beauty',
    description:
      'Hygienic, gentle waxing services with skin-soothing post-care for smooth, comfortable results.',
    priceLabel: 'Contact for Price',
    artwork: 'waxing',
  },
  {
    id: 'skin-care',
    name: 'Skin Care',
    category: 'Skin & Beauty',
    description:
      'Targeted pre-bridal and seasonal skin care treatments including de-tan care, hydration packs, and radiance rituals.',
    priceLabel: 'Contact for Price',
    artwork: 'skin-care',
  },
  {
    id: 'beauty-treatments',
    name: 'Beauty Treatments',
    category: 'Skin & Beauty',
    description:
      'Complete grooming and self-care sessions in a calm, spotless studio tailored for everyday confidence and special events.',
    priceLabel: 'Contact for Price',
    image: SALON_IMAGES.salonInterior,
    imageAlt: 'Sunlit pink and marble interior of Maa Arbuda Beauty Parlour',
  },
];

export type GalleryCategory =
  | 'All'
  | 'Bridal Makeup'
  | 'Party Makeup'
  | 'Mehndi Designs'
  | 'Hair Styling'
  | 'Beauty Treatments';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  description: string;
  image: string;
  alt: string;
  relatedService: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-bridal-traditional',
    title: 'Traditional Crimson Bridal Look',
    category: 'Bridal Makeup',
    description:
      'Classic Indian bridal artistry with luminous skin finish, defined eyes, rose-toned lips, and complete kundan jewelry setting.',
    image: SALON_IMAGES.heroBridal,
    alt: 'Indian bride in crimson lehenga with traditional bridal makeup and kundan jewelry',
    relatedService: 'Bridal Makeup',
  },
  {
    id: 'gallery-party-softglam',
    title: 'Pastel Soft-Glam Engagement Look',
    category: 'Party Makeup',
    description:
      'Dewy blush complexion, rose-gold eye shimmer, and softly styled glossy waves accented with delicate pearl pins.',
    image: SALON_IMAGES.partyMakeup,
    alt: 'Soft-glam engagement and party makeup with pastel embroidered attire',
    relatedService: 'Party Makeup',
  },
  {
    id: 'gallery-mehndi-lotus',
    title: 'Lotus & Paisley Bridal Mehndi',
    category: 'Mehndi Designs',
    description:
      'Hand-drawn traditional bridal henna combining detailed lotus medallions, fine jaali patterns, and festive wrist borders.',
    image: SALON_IMAGES.bridalMehndi,
    alt: 'Detailed traditional bridal mehndi design with lotus motifs and gold bangles',
    relatedService: 'Mehndi Application',
  },
  {
    id: 'gallery-hair-gajra',
    title: 'Floral Gajra Bridal Low Bun',
    category: 'Hair Styling',
    description:
      'Textured low bun sculpted for wedding and sangeet ceremonies, finished with fresh jasmine garlands and blush rosebuds.',
    image: SALON_IMAGES.bridalHair,
    alt: 'Textured bridal low bun hairstyle decorated with white jasmine gajra and blush roses',
    relatedService: 'Hair Styling',
  },
  {
    id: 'gallery-facial-ritual',
    title: 'Rosewater Botanical Facial Ritual',
    category: 'Beauty Treatments',
    description:
      'Calming skincare preparation using soothing botanicals, gentle massage, and hygienic studio tools for natural radiance.',
    image: SALON_IMAGES.skincareSpa,
    alt: 'Botanical rosewater facial mist and rose quartz roller on white marble vanity',
    relatedService: 'Facial',
  },
  {
    id: 'gallery-salon-studio',
    title: 'Our Serene Beauty & Bridal Studio',
    category: 'Beauty Treatments',
    description:
      'A bright, peaceful parlour atmosphere designed around cleanliness, privacy, and unhurried personal care.',
    image: SALON_IMAGES.salonInterior,
    alt: 'Bright pink velvet styling chairs and arched brass mirrors inside Maa Arbuda Beauty Parlour',
    relatedService: 'Beauty Treatments',
  },
];

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Beauty Care',
    description:
      'Thoughtful beauty routines using gentle, skin-friendly products selected to enhance your natural glow without harshness.',
  },
  {
    number: '02',
    title: 'Professional Attention',
    description:
      'Every appointment receives unhurried one-on-one focus, careful hygiene standards, and clean finishing touches.',
  },
  {
    number: '03',
    title: 'Friendly Service',
    description:
      'A warm, respectful, and welcoming atmosphere where you feel heard, relaxed, and genuinely cared for on every visit.',
  },
  {
    number: '04',
    title: 'Bridal Specialization',
    description:
      'Complete wedding-day preparation covering bridal makeup, traditional draping, floral hairstyling, and intricate mehndi.',
  },
  {
    number: '05',
    title: 'Customer Satisfaction',
    description:
      'We listen closely to your style preferences—whether timeless traditional or subtle modern—so you leave feeling confident.',
  },
  {
    number: '06',
    title: 'Comfortable Experience',
    description:
      'A serene, spotless parlour environment crafted for privacy, relaxation, and stress-free self-care.',
  },
];

export interface SampleTestimonial {
  id: string;
  label: string;
  occasion: string;
  quote: string;
}

/**
 * Sample placeholder testimonials clearly marked as demo content until
 * real verified customer feedback from Maa Arbuda Beauty Parlour is added.
 */
export const SAMPLE_TESTIMONIALS: SampleTestimonial[] = [
  {
    id: 'sample-1',
    label: 'Sample Review 01',
    occasion: 'Bridal Makeup & Dressing',
    quote:
      'Demo placeholder review: Replace this space with a real bride’s feedback highlighting the calm wedding-morning experience, natural makeup finish, and saree or lehenga draping care.',
  },
  {
    id: 'sample-2',
    label: 'Sample Review 02',
    occasion: 'Engagement & Party Look',
    quote:
      'Demo placeholder review: Use this card to share genuine client praise for soft-glam party makeup, comfortable hair styling, and warm hospitality during family celebrations.',
  },
  {
    id: 'sample-3',
    label: 'Sample Review 03',
    occasion: 'Facial, Mehndi & Skin Care',
    quote:
      'Demo placeholder review: Highlight authentic client experiences with regular skincare cleanups, bridal mehndi detailing, and the clean, welcoming studio environment.',
  },
];

export const PREFERRED_TIME_SLOTS = [
  'Morning (10:00 AM – 12:00 PM)',
  'Midday (12:00 PM – 2:30 PM)',
  'Afternoon (2:30 PM – 5:00 PM)',
  'Evening (5:00 PM – 7:30 PM)',
] as const;
