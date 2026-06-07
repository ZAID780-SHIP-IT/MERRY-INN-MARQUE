import { Service, Testimonial } from './types';

export const BUSINESS_INFO = {
  name: 'Merry Inn Marque',
  tagline: 'Premium Marquee & Event Rental Services',
  shortIntro: 'We provide high-quality marquees, wedding tents, event canopies, stage setups, lighting, seating arrangements, and complete event solutions for all occasions.',
  aboutFull: 'At Merry Inn Marque, we specialize in creating unforgettable event experiences. With years of experience in the marquee and event management industry, we are committed to delivering reliable, elegant, and professional event setups for weddings, corporate events, festivals, and private gatherings.',
  phone: '03333000304',
  whatsapp: '03024100343',
  address: 'Abu dhabi road near jaddah Petroleum service, Rahim Yar Khan',
  availability: 'Available 24/7',
};

// Generated image paths from AI Studio
export const HERO_IMAGE = '/src/assets/images/marquee_hero_1780721136544.png';
export const WEDDING_STAGE_IMAGE = '/src/assets/images/wedding_stage_1780721158271.png';
export const CORPORATE_SETUP_IMAGE = '/src/assets/images/corporate_marquee.jpg';

export const SERVICES: Service[] = [
  {
    id: 'wedding-marquees',
    title: 'Wedding Marquees',
    description: 'Breathtaking, elegant, and highly customized wedding marquee solutions. From pristine white draping and sparkling crystal chandeliers to climate-controlled environments.',
    iconName: 'HeartHandshake',
    imageUrl: WEDDING_STAGE_IMAGE,
    category: 'tent',
  },
  {
    id: 'corporate-tents',
    title: 'Corporate Event Tents',
    description: 'Sleek, modern, and professional structures suited for conferences, trade shows, product launches, corporate meetings, and galas.',
    iconName: 'Briefcase',
    imageUrl: CORPORATE_SETUP_IMAGE,
    category: 'tent',
  },
  {
    id: 'birthday-setups',
    title: 'Birthday Party Setups',
    description: 'Vibrant, stylish, and festive setups optimized for birthdays, anniversaries, and private milestones, perfectly matching your theme.',
    iconName: 'Cake',
    category: 'setup',
  },
  {
    id: 'outdoor-canopies',
    title: 'Outdoor Event Canopies',
    description: 'High-grade outdoor weather-resistant canopies, ideal for lawn parties, sporting events, gardens, and general outdoor shade solutions.',
    iconName: 'Tent',
    category: 'tent',
  },
  {
    id: 'stage-lighting',
    title: 'Stage & Lighting Arrangements',
    description: 'Professional modular stages, state-of-the-art concert lighting, ambient uplighting, trussing systems, and magical fairy light cascades.',
    iconName: 'Sparkles',
    category: 'decor',
  },
  {
    id: 'vip-seating',
    title: 'VIP Seating & Decoration',
    description: 'Luxury sofa sets, gold Tiffany/Chiavari chairs, plush banquet seating, themed table linens, and intricate centerpiece designs.',
    iconName: 'Armchair',
    category: 'decor',
  },
  {
    id: 'catering-tents',
    title: 'Catering Area Tents',
    description: 'Hygiene-conscious, fully functional catering, kitchen, and buffet marquee setups featuring custom partition panel options.',
    iconName: 'Utensils',
    category: 'setup',
  },
  {
    id: 'sound-system',
    title: 'Sound System Setup',
    description: 'Immersive audio systems, high-clarity wireless microphones, professional mixers, and certified audio engineers for crisp sound.',
    iconName: 'Volume2',
    category: 'setup',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Premium Quality Equipment',
    description: 'We only use top-grade fabrics, highly stable German-span aluminum structures, and pristine luxury decor.',
    iconName: 'Gem',
  },
  {
    title: 'Professional Installation Team',
    description: 'Our experienced staff handles everything securely—precision anchoring, weatherproofing, and safe removal.',
    iconName: 'HardHat',
  },
  {
    title: 'Affordable Pricing',
    description: 'Experience premium luxury and world-class capabilities tailored to meet your target event budget.',
    iconName: 'BadgeDollarSign',
  },
  {
    title: 'Customized Event Solutions',
    description: 'Tailored dimensions, colors, structural transitions, lighting styles, and spatial flows unique to your day.',
    iconName: 'Palette',
  },
  {
    title: 'On-Time Delivery & Setup',
    description: 'We complete building and styling hours before your guests arrive, guaranteeing stress-free event scheduling.',
    iconName: 'Clock',
  },
  {
    title: 'Service Available 24/7',
    description: 'Active emergency client support, round-the-clock site-monitoring, and flexible dispatch whenever needed.',
    iconName: 'PhoneCall',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: 'Our wedding setup was absolutely stunning. Professional service from start to finish. The gold luxury seating and twilight lighting took everyone\'s breath away.',
    clientName: 'Ayesha & Bilal',
    role: 'Wedding Client',
    rating: 5,
  },
  {
    id: '2',
    quote: 'Highly recommended for corporate events. Excellent quality, structured planning, and extremely timely delivery. They worked overnight to ensure flawless setup.',
    clientName: 'Sarah K.',
    role: 'Marketing Director',
    rating: 5,
  },
  {
    id: '3',
    quote: 'Absolute lifesavers! We had a sudden changes in rain forecast and Merry Inn provided a majestic weatherproof canopy with 2-hour dispatch. Highly reliable service!',
    clientName: 'Zainab Fatima',
    role: 'Private Party Host',
    rating: 5,
  },
];

// Calculation rates (approximate PKR / general pricing references for Marquees locally)
export const PRICING_RATES = {
  events: {
    wedding: { base: 120000, name: 'Wedding (Premium Decor focus)' },
    corporate: { base: 95000, name: 'Corporate (Modern Clean focus)' },
    party: { base: 60000, name: 'Private Party / Anniversary' },
    other: { base: 50000, name: 'General Outdoor Ceremony' },
  },
  marqueeSizes: {
    small: { multiplier: 1.0, name: 'Small Marquee (Up to 150 guests)' },
    medium: { multiplier: 1.5, name: 'Medium Marquee (150 - 300 guests)' },
    large: { multiplier: 2.2, name: 'Large Marquee (300 - 600 guests)' },
    executive: { multiplier: 3.5, name: 'Grand Executive (600+ guests)' },
  },
  seating: {
    standard: 150, // per guest (chairs and standard tables)
    vip: 400, // per guest (premium sofas, Tiffany chairs, luxury linens)
  },
  cateringTent: 25000,
  lighting: {
    standard: 15000,
    premium: 45000,
  },
  sound: 20000,
  stage: {
    none: 0,
    basic: 25000,
    premium: 65000,
  },
};
