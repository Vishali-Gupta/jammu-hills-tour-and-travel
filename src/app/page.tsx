import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Compass, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { TripSearchForm } from '../components/home/TripSearchForm';
import { RegionSection } from '../components/destination/RegionSection';
import { PackageCard } from '../components/package/PackageCard';
import { HotelShowcase } from '../components/hotel/HotelShowcase';
import {
  getDestinations,
  getFaqs,
  getFeaturedPackages,
  getHotels,
  getRegions,
} from '../lib/catalog';
import { siteConfig } from '../lib/siteConfig';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  const regions = getRegions();
  const destinations = getDestinations();
  const featuredPackages = getFeaturedPackages();
  const featuredHotels = getHotels().filter((h) => h.isFeatured);
  const faqs = getFaqs();

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TravelAgency',
      name: siteConfig.brandName,
      url: siteConfig.siteUrl,
      logo: `${siteConfig.siteUrl}/icon-192x192.png`,
      telephone: siteConfig.phoneDisplay,
      priceRange: '₹6,000 - ₹14,999',
      email: siteConfig.email,
      areaServed: 'Jammu and Kashmir, India',
      contactPoint: siteConfig.phones.map((p) => ({
        '@type': 'ContactPoint',
        telephone: p.display,
        contactType: 'customer service',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      })),
      address: {
        '@type': 'PostalAddress',
        streetAddress: siteConfig.offices,
        addressLocality: 'Katra',
        addressRegion: 'Jammu and Kashmir',
        postalCode: '182301',
        addressCountry: 'IN',
      },
    },
    ...(faqs.length > 0
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: f.answer,
              },
            })),
          },
        ]
      : []),
  ];

  return (
    <div className="space-y-12 sm:space-y-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO SECTION */}
      <section className="px-4 sm:px-6 pt-2">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden min-h-[500px] sm:min-h-[560px] flex items-center shadow-card">
            <img
              src="/images/destinations/hero.webp"
              alt="Dal Lake Shikaras and Himalayan mountains in Jammu & Kashmir"
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B1E1A]/85 via-[#0B1E1A]/50 to-transparent" />
            <div className="relative z-10 max-w-2xl px-7 sm:px-14 py-14 text-white">
              <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--color-sand)] font-semibold mb-4">
                Discover Jammu &amp; Kashmir
              </p>
              <h1 className="font-serif-display text-4xl sm:text-6xl font-bold leading-[1.08]">
                Your Kashmir Story <br />
                Starts Here.
              </h1>
              <p className="mt-5 text-sm sm:text-base text-white/85 max-w-lg leading-relaxed">
                Thoughtfully curated journeys across Dal Lake houseboats, Gulmarg snow meadows, Pahalgam valleys, and sacred Vaishno Devi trails.
              </p>
              <div className="flex flex-wrap gap-3 mt-8">
                <Link
                  href="/packages"
                  className="bg-[var(--color-sand)] hover:brightness-95 text-[var(--color-charcoal)] px-7 py-3.5 rounded-full text-sm font-semibold transition"
                >
                  Explore Journeys
                </Link>
                <Link
                  href="/plan-your-trip"
                  className="border border-white/75 hover:bg-white/10 text-white px-7 py-3.5 rounded-full text-sm font-medium transition"
                >
                  Customize Your Trip
                </Link>
              </div>
            </div>
          </div>

          <TripSearchForm />
        </div>
      </section>

      {/* REGIONS & DESTINATIONS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[var(--color-sand-dark)] font-semibold">
            The Beauty of the North
          </span>
          <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[var(--color-forest)] mt-1.5">
            Two regions. Endless stories.
          </h2>
          <p className="text-xs sm:text-sm text-[var(--color-muted)] mt-2 leading-relaxed">
            Kashmir Valley houseboats &amp; snow slopes to Jammu&apos;s sacred shrines &amp; pine hills—handled end-to-end by our local teams.
          </p>
        </div>

        {regions.map((reg) => (
          <RegionSection
            key={reg.id}
            region={reg}
            destinations={destinations.filter((d) => d.regionId === reg.id).slice(0, 3)}
          />
        ))}
        <div className="text-center">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 border border-[var(--color-forest)] text-[var(--color-forest)] px-6 py-2.5 rounded-full text-xs font-semibold hover:bg-[var(--color-forest)] hover:text-white transition"
          >
            Explore all {destinations.length} destinations <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* FEATURED PACKAGES */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-7">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-sand-dark)] font-semibold">
              Handpicked Journeys
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[var(--color-forest)] mt-1">
              Featured J&amp;K Packages
            </h2>
          </div>
          <Link
            href="/packages"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-forest)] hover:underline"
          >
            <span>View all packages</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredPackages.map((pkg) => (
            <PackageCard
              key={pkg.id}
              slug={pkg.slug}
              title={pkg.title}
              summary={pkg.summary}
              regionName={pkg.regionNames.join(' · ') || 'Jammu & Kashmir'}
              durationDays={pkg.durationDays}
              durationNights={pkg.durationNights}
              startingPriceInr={pkg.startingPriceInr}
              coverImageUrl={pkg.coverImageUrl}
              category={pkg.category}
              isFeatured={pkg.isFeatured}
            />
          ))}
        </div>
      </div>

      {/* PARTNER HOTELS & STAYS */}
      {featuredHotels.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-sand-dark)] font-semibold">
                Verified Accommodations
              </span>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[var(--color-forest)] mt-1">
                Partner Hotels &amp; Stays
              </h2>
            </div>
            <Link
              href="/hotels"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-forest)] hover:underline"
            >
              <span>View all hotels &amp; stays</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {featuredHotels.map((hotel) => (
            <HotelShowcase key={hotel.id} hotel={hotel} />
          ))}
        </section>
      )}

      {/* TRUST SECTION */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white rounded-2xl border border-[var(--color-border)] p-6 shadow-card">
            <Compass className="w-7 h-7 text-[var(--color-forest)]" />
            <h3 className="font-serif-display text-xl font-bold text-[var(--color-forest)] mt-3">
              Local J&amp;K Ground Teams
            </h3>
            <p className="text-xs sm:text-sm text-[var(--color-muted)] mt-2 leading-relaxed">
              On-ground coordinators in Srinagar and Katra who manage snowfall routes, houseboat check-ins, and yatra slips smoothly.
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-[var(--color-border)] p-6 shadow-card">
            <ShieldCheck className="w-7 h-7 text-[var(--color-forest)]" />
            <h3 className="font-serif-display text-xl font-bold text-[var(--color-forest)] mt-3">
              Transparent Quotations
            </h3>
            <p className="text-xs sm:text-sm text-[var(--color-muted)] mt-2 leading-relaxed">
              Clear inclusions and exclusions—we explain local union cab rules, Gondola tickets, and GST upfront with zero surprises.
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-[var(--color-border)] p-6 shadow-card">
            <Users className="w-7 h-7 text-[var(--color-forest)]" />
            <h3 className="font-serif-display text-xl font-bold text-[var(--color-forest)] mt-3">
              Instant WhatsApp Support
            </h3>
            <p className="text-xs sm:text-sm text-[var(--color-muted)] mt-2 leading-relaxed">
              Enquire first with zero booking pressure—every request formats directly to our travel specialists on WhatsApp.
            </p>
          </div>
        </div>
      </div>

      {/* FAQS */}
      {faqs.length > 0 && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-7">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-sand-dark)] font-semibold">
              Practical Advice
            </span>
            <h2 className="font-serif-display text-3xl font-bold text-[var(--color-forest)] mt-1">
              Good to Know Before You Travel
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details
                key={f.id}
                className="bg-white rounded-2xl border border-[var(--color-border)] p-5 shadow-xs"
              >
                <summary className="font-semibold text-sm text-[var(--color-charcoal)] cursor-pointer flex items-center justify-between list-none">
                  <span>{f.question}</span>
                  <span className="text-[var(--color-forest)] ml-3">+</span>
                </summary>
                <p className="text-xs sm:text-sm text-[var(--color-muted)] mt-2.5 leading-relaxed">
                  {f.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      )}

      {/* FINAL ENQUIRY CTA */}
      <section className="bg-[var(--color-forest)] text-white py-16 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <Sparkles className="w-6 h-6 text-[var(--color-sand)] mx-auto mb-3" />
          <p className="text-[11px] uppercase tracking-[0.26em] text-[var(--color-sand)] font-semibold">
            Your Journey Begins Here
          </p>
          <h2 className="font-serif-display text-3xl sm:text-5xl font-bold mt-3">
            Let us plan something memorable.
          </h2>
          <p className="text-sm text-white/80 mt-4 leading-relaxed">
            Build your custom Jammu &amp; Kashmir itinerary and send it straight to our specialists on WhatsApp.
          </p>
          <Link
            href="/plan-your-trip"
            className="inline-block mt-7 bg-[var(--color-sand)] text-[var(--color-charcoal)] px-8 py-3.5 rounded-full text-sm font-semibold hover:brightness-95 transition"
          >
            Start Planning Your Trip
          </Link>
        </div>
      </section>
    </div>
  );
}
