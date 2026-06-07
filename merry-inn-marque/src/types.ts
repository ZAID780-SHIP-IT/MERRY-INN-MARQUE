export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // references lucide icon name
  imageUrl?: string;
  category: 'tent' | 'setup' | 'decor';
}

export interface Testimonial {
  id: string;
  quote: string;
  clientName: string;
  role?: string;
  rating: number;
}

export interface QuoteEstimateRequest {
  eventType: string;
  guestCount: number;
  marqueeSize: string;
  seatingStyle: string;
  cateringService: boolean;
  lightingSetup: 'standard' | 'premium' | 'none';
  soundSystem: boolean;
  stageDecoration: 'basic' | 'premium' | 'none';
}

export interface Booking {
  id: string;
  bookingRef: string;
  clientName: string;
  clientPhone: string;
  clientEmail?: string;
  eventDate: string;
  eventType: 'wedding' | 'corporate' | 'party' | 'other';
  guestCount: number;
  seatingStyle: 'standard' | 'vip';
  cateringService: boolean;
  lightingSetup: 'standard' | 'premium' | 'none';
  soundSystem: boolean;
  stageDecoration: 'basic' | 'premium' | 'none';
  additionalRequirements?: string;
  estimatedPrice: number;
  bookingDate: string;
  digitalSignature?: string; // canvas drawing data URL
  status: 'pending' | 'confirmed' | 'cancelled';
}

