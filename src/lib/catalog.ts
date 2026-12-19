import regionsData from '../data/regions.json';
import destinationsData from '../data/destinations.json';
import packagesData from '../data/packages.json';
import faqsData from '../data/faqs.json';
import staysData from '../data/stays.json';
import hotelsData from '../data/hotels.json';
import type {
  Destination,
  FaqItem,
  Hotel,
  PackageCategory,
  Region,
  StayPhoto,
  TravelPackage,
} from '../types/travel';

export interface PackageWithMeta extends TravelPackage {
  destinationNames: string[];
  regionNames: string[];
  regionSlugs: string[];
}

export interface DestinationWithRegion extends Destination {
  region?: Region;
}

export interface PackageFilterInput {
  region?: string;
  destination?: string;
  category?: PackageCategory | 'all';
  duration?: 'all' | '1-3' | '4-6' | '7+';
  budget?: 'all' | 'under-15k' | '15k-30k' | '30k-plus';
  q?: string;
}

export function getRegions(): Region[] {
  return [...(regionsData as Region[])].sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getDestinations(regionSlug?: string): DestinationWithRegion[] {
  const regions = getRegions();
  const regionMap = new Map(regions.map((r) => [r.id, r]));
  const filterRegion = regionSlug ? regions.find((r) => r.slug === regionSlug) : undefined;

  return (destinationsData as Destination[])
    .filter((d) => !filterRegion || d.regionId === filterRegion.id)
    .map((d) => ({ ...d, region: regionMap.get(d.regionId) }));
}

export function getDestinationBySlug(slug: string): DestinationWithRegion | null {
  return getDestinations().find((d) => d.slug === slug) ?? null;
}

export function getFaqs(): FaqItem[] {
  return faqsData as FaqItem[];
}

export function getStays(destinationSlug?: string): StayPhoto[] {
  const stays = staysData as StayPhoto[];
  if (!destinationSlug) return stays;
  return stays.filter((s) => s.destinationSlugs.includes(destinationSlug));
}

export function getHotels(): Hotel[] {
  return hotelsData as Hotel[];
}

function enrichPackage(pkg: TravelPackage): PackageWithMeta {
  const destMap = new Map(getDestinations().map((d) => [d.id, d]));
  const linkedDests = pkg.destinationIds
    .map((id) => destMap.get(id))
    .filter((d): d is DestinationWithRegion => Boolean(d));

  const regionNames = Array.from(
    new Set(linkedDests.map((d) => d.region?.name).filter((n): n is string => Boolean(n)))
  );
  const regionSlugs = Array.from(
    new Set(linkedDests.map((d) => d.region?.slug).filter((s): s is string => Boolean(s)))
  );

  return {
    ...pkg,
    destinationNames: linkedDests.map((d) => d.name),
    regionNames,
    regionSlugs,
  };
}

export function getAllPackagesForAdmin(): TravelPackage[] {
  return packagesData as TravelPackage[];
}

export function getPublishedPackages(filters: PackageFilterInput = {}): PackageWithMeta[] {
  return (packagesData as TravelPackage[])
    .filter((pkg) => pkg.status === 'published')
    .map(enrichPackage)
    .filter((pkg) => {
      if (filters.category && filters.category !== 'all' && pkg.category !== filters.category) {
        return false;
      }
      if (filters.duration && filters.duration !== 'all') {
        if (filters.duration === '1-3' && !(pkg.durationDays >= 1 && pkg.durationDays <= 3)) {
          return false;
        }
        if (filters.duration === '4-6' && !(pkg.durationDays >= 4 && pkg.durationDays <= 6)) {
          return false;
        }
        if (filters.duration === '7+' && pkg.durationDays < 7) {
          return false;
        }
      }
      if (filters.budget && filters.budget !== 'all') {
        if (pkg.startingPriceInr === null) return false;
        if (filters.budget === 'under-15k' && pkg.startingPriceInr >= 15000) return false;
        if (
          filters.budget === '15k-30k' &&
          (pkg.startingPriceInr < 15000 || pkg.startingPriceInr > 30000)
        ) {
          return false;
        }
        if (filters.budget === '30k-plus' && pkg.startingPriceInr <= 30000) return false;
      }
      if (filters.region && filters.region !== 'all') {
        if (!pkg.regionSlugs.includes(filters.region)) return false;
      }
      if (filters.destination) {
        if (!pkg.destinationIds.includes(filters.destination)) return false;
      }
      if (filters.q && filters.q.trim()) {
        const needle = filters.q.trim().toLowerCase();
        const hay = `${pkg.title} ${pkg.summary} ${pkg.destinationNames.join(' ')}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    })
    .sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
}

export function getFeaturedPackages(): PackageWithMeta[] {
  return getPublishedPackages()
    .filter((p) => p.isFeatured)
    .slice(0, 6);
}

export function getPackageBySlug(slug: string): PackageWithMeta | null {
  const found = (packagesData as TravelPackage[]).find(
    (p) => p.slug === slug && p.status === 'published'
  );
  return found ? enrichPackage(found) : null;
}
