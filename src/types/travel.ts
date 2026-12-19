export type PackageCategory =
  | 'family'
  | 'honeymoon'
  | 'luxury'
  | 'budget'
  | 'pilgrimage'
  | 'adventure'
  | 'combined';

export type PackageStatus = 'draft' | 'published' | 'archived';

export interface Region {
  id: string;
  name: string;
  slug: string;
  description: string;
  displayOrder: number;
}

export interface Destination {
  id: string;
  regionId: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  heroImageUrl: string;
  bestSeason: string;
  highlights: string[];
}

export interface ItineraryDay {
  dayNumber: number;
  title: string;
  description: string;
  overnightLocation: string;
  meals: string[];
}

export interface TravelPackage {
  id: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  category: PackageCategory;
  durationDays: number;
  durationNights: number;
  startingPriceInr: number | null;
  priceBasis: string;
  maxGroupSize: number;
  startLocation: string;
  bestSeason: string;
  coverImageUrl: string;
  galleryImages: string[];
  destinationIds: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: ItineraryDay[];
  isFeatured: boolean;
  status: PackageStatus;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
