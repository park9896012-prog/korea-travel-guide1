export type Language = 'en' | 'zh' | 'ja' | 'es' | 'ko';

export type Category = 'all' | 'history' | 'shopping' | 'nature' | 'urban' | 'food' | 'culture';

export type Region = 'all' | 'seoul' | 'busan' | 'gyeongju' | 'jeju';

export interface TransitStep {
  stepNumber: number;
  mode: 'arex_express' | 'arex_allstop' | 'subway' | 'bus' | 'walk' | 'ktx' | 'flight' | 'limousine_bus';
  title: Record<Language, string>;
  instruction: Record<Language, string>;
  lineName?: string;
  lineColor?: string;
  timeMinutes: number;
  transferStation?: Record<Language, string>;
}

export interface LimousineBusOption {
  busNumber: string;
  busName: Record<Language, string>;
  boardingLocation: Record<Language, string>;
  dropoffLocation: Record<Language, string>;
  duration: Record<Language, string>;
  fare: string;
}

export interface TransitRouteInfo {
  recommendedMode: Record<Language, string>;
  durationMinutes: number;
  durationFormatted: Record<Language, string>;
  estimatedFare: Record<Language, string>;
  transferCount: number;
  steps: TransitStep[];
  limousineBusOption?: LimousineBusOption;
  transitTips?: Record<Language, string[]>;
}

export interface Attraction {
  id: string;
  name: Record<Language, string>;
  city: Record<Language, string>;
  region: Region;
  category: Category;
  tagline: Record<Language, string>;
  description: Record<Language, string>;
  imageUrl: string;
  gallery: string[];
  rating: number;
  reviewCount: number;
  address: Record<Language, string>;
  hours: Record<Language, string>;
  fee: Record<Language, string>;
  highlights: Record<Language, string[]>;
  tips: Record<Language, string[]>;
  coordinates: {
    lat: number;
    lng: number;
  };
  googleMapsUrl: string;
  kakaoMapUrl: string;
  naverMapUrl: string;
  transit: {
    icn: TransitRouteInfo; // Incheon International Airport (Terminal 1/2)
    gmp: TransitRouteInfo; // Gimpo International Airport
  };
}

export interface TransitCardGuide {
  id: string;
  name: Record<Language, string>;
  tag: Record<Language, string>;
  price: Record<Language, string>;
  bestFor: Record<Language, string>;
  features: Record<Language, string[]>;
  whereToBuy: Record<Language, string>;
  refundRule: Record<Language, string>;
}

export interface TransitRuleTopic {
  id: string;
  iconName: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  details: Record<Language, string[]>;
  importantBadge?: Record<Language, string>;
}
