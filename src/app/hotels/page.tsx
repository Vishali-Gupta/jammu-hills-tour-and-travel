import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BedDouble, Sparkles } from 'lucide-react';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { HotelShowcase } from '../../components/hotel/HotelShowcase';
import { getHotels } from '../../lib/catalog';
import { siteConfig } from '../../lib/siteConfig';

export const metadata: Metadata = {
  title: 'Partner Hotels & Stays in Jammu & Kashmir — Katra, Srinagar & Gulmarg',
  description:
    'Explore verified stays curated by Jammu Hills Tour and Travel, featuring Hotel Shree Shivay Residency near Katra Chowk, Dal Lake houseboats, and mountain resorts.',
  alternates: {
    canonical: '/hotels',
  },
  openGraph: {
    title: `Partner Hotels & Stays — ${siteConfig.brandName}`,
    description:
      'Tour Hotel Shree Shivay Residency in Katra and explore our verified Dal Lake houseboats, Gulmarg resorts, and Pahalgam retreats.',
    images: [{ url: '/images/hotels/shree-shivay-residency/exterior.webp' }],
  },
};

const REGIONAL_STAY_TIERS = [
  {
    region: 'Srinagar · Dal Lake & Boulevard',
    title: 'Heritage Houseboats & Lake-View Hotels',
    description:
      'Handpicked cedar-wood houseboats on Nigeen & Dal Lake alongside family hotels along Boulevard Road with Shikara pickup.',
    href: '/destinations/srinagar',
    imageUrl: '/images/destinations/srinagar.webp',
  },
  {
    region: 'Gulmarg · Gondola Valley',
    title: 'Snow-View Alpine Resorts',
    description:
      'Heated luxury and comfort resorts within easy access of Gulmarg Gondola Phase 1 & winter snow slopes.',
    href: '/destinations/gulmarg',
    imageUrl: '/images/destinations/gulmarg.webp',
  },
  {
    region: 'Pahalgam · Lidder River',
    title: 'Riverside & Pine Valley Retreats',
    description:
      'Quiet family cottages and deluxe rooms overlooking the Lidder River near Aru and Betaab Valley.',
    href: '/destinations/pahalgam',
    imageUrl: '/images/destinations/pahalgam.webp',
  },
  {
    region: 'Patnitop · Shivalik Ridge',
    title: 'Deodar Forest Hill Stays',
    description:
      'Peaceful mountain stays close to Nathatop, Skyview Ropeway, and pine meadow walking trails.',
    href: '/destinations/patnitop',
    imageUrl: '/images/destinations/patnitop.webp',
  },
];

export default function HotelsPage() {
  const hotels = getHotels();

  const jsonLd = hotels.map((hotel) => ({
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name: hotel.name,
    description: hotel.description,
    image: hotel.photos.map((p) => `${siteConfig.siteUrl}${p.imageUrl}`),
    telephone: siteConfig.phoneDisplay,
    address: {
      '@type': 'PostalAddress',
      streetAddress: hotel.address,
      addressLocality: hotel.destinationSlug === 'katra-vaishno-devi' ? 'Katra' : 'Kashmir Valley',
      addressRegion: 'Jammu and Kashmir',
      ...(hotel.destinationSlug === 'katra-vaishno-devi' ? { postalCode: '182301' } : {}),
      addressCountry: 'IN',
    },
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="space-y-3">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Hotels & Stays' }]} />
        <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[var(--color-sand-dark)] font-semibold">
          <BedDouble className="w-4 h-4" />
          <span>Verified Accommodations</span>
        </div>
        <h1 className="font-serif-display text-4xl sm:text-5xl font-bold text-[var(--color-forest)]">
          Partner Hotels &amp; Stays
        </h1>
        <p className="text-sm sm:text-base text-[var(--color-muted)] max-w-2xl">
          Every property we arrange is inspected by our local Srinagar and Katra teams—clean rooms, family-friendly dining, and transparent package inclusion.
        </p>
      </div>

      {/* FEATURED PARTNER HOTELS */}
      <section className="space-y-8">
        {hotels.map((hotel) => (
          <HotelShowcase key={hotel.id} hotel={hotel} />
        ))}
      </section>

      {/* OTHER REGIONAL STAY CATEGORIES */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-sand-dark)] font-semibold">
              Across Jammu &amp; Kashmir
            </span>
            <h2 className="font-serif-display text-3xl font-bold text-[var(--color-forest)] mt-1">
              Curated Stays Included in Our Packages
            </h2>
          </div>
          <Link
            href="/plan-your-trip"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-forest)] hover:underline"
          >
            <span>Customize your stay tier</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {REGIONAL_STAY_TIERS.map((stay) => (
            <Link
              key={stay.title}
              href={stay.href}
              className="group bg-white rounded-2xl border border-[var(--color-border)] overflow-hidden shadow-card hover:shadow-xl transition flex flex-col"
            >
              <div className="h-44 overflow-hidden bg-[var(--color-forest)]">
                <img
                  src={stay.imageUrl}
                  alt={stay.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--color-sand-dark)] font-semibold">
                    {stay.region}
                  </div>
                  <h3 className="font-serif-display text-lg font-bold text-[var(--color-forest)] mt-1">
                    {stay.title}
                  </h3>
                  <p className="text-xs text-[var(--color-muted)] mt-1.5 leading-relaxed">
                    {stay.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-forest)] mt-3">
                  Explore destination <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[var(--color-forest)] text-white rounded-3xl p-8 sm:p-10 text-center space-y-4">
        <Sparkles className="w-5 h-5 text-[var(--color-sand)] mx-auto" />
        <h2 className="font-serif-display text-2xl sm:text-3xl font-bold">
          Looking for Room-Only or Combined Hotel + Cab Packages?
        </h2>
        <p className="text-xs sm:text-sm text-white/80 max-w-xl mx-auto">
          Share your travel dates and preferred stay category (Comfort, Deluxe + Houseboat, or Luxury Resort) and get a direct quote on WhatsApp.
        </p>
        <Link
          href="/plan-your-trip"
          className="inline-block bg-[var(--color-sand)] text-[var(--color-charcoal)] px-7 py-3 rounded-full text-xs font-semibold hover:brightness-95 transition"
        >
          Build Custom Stay &amp; Trip Plan
        </Link>
      </section>
    </div>
  );
}
