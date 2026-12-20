import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Calendar, Check, MapPin } from 'lucide-react';
import { Breadcrumbs } from '../../../components/common/Breadcrumbs';
import { EmptyState } from '../../../components/common/EmptyState';
import { PackageCard } from '../../../components/package/PackageCard';
import { EnquiryForm } from '../../../components/enquiry/EnquiryForm';
import {
  getDestinationBySlug,
  getDestinations,
  getPublishedPackages,
  getStays,
} from '../../../lib/catalog';
import { siteConfig } from '../../../lib/siteConfig';

export function generateStaticParams() {
  return getDestinations().map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) {
    return { title: 'Destination Not Found' };
  }

  return {
    title: `${destination.name} Travel Guide & Tour Packages`,
    description: `${destination.shortDescription} Best time: ${destination.bestSeason}. ${destination.description}`,
    alternates: {
      canonical: `/destinations/${destination.slug}`,
    },
    openGraph: {
      title: `${destination.name} — Jammu & Kashmir Guide`,
      description: destination.shortDescription,
      images: [{ url: destination.heroImageUrl }],
    },
  };
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);
  if (!destination) {
    notFound();
  }

  const relatedPackages = getPublishedPackages({ destination: destination.id });
  const destinationStays = getStays(destination.slug).filter(
    (s) => s.imageUrl !== destination.heroImageUrl
  );
  const preferredRegion = destination.region?.slug === 'jammu-region' ? 'jammu' : 'kashmir';

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristDestination',
      name: destination.name,
      url: `${siteConfig.siteUrl}/destinations/${destination.slug}`,
      description: destination.description,
      image: `${siteConfig.siteUrl}${destination.heroImageUrl}`,
      touristType: ['Families', 'Honeymooners', 'Pilgrims', 'Nature Travellers'],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.siteUrl },
        { '@type': 'ListItem', position: 2, name: 'Destinations', item: `${siteConfig.siteUrl}/destinations` },
        {
          '@type': 'ListItem',
          position: 3,
          name: destination.name,
          item: `${siteConfig.siteUrl}/destinations/${destination.slug}`,
        },
      ],
    },
  ];

  return (
    <div className="space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="relative h-72 sm:h-96 overflow-hidden bg-[var(--color-forest)]">
        <img
          src={destination.heroImageUrl}
          alt={destination.name}
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 absolute inset-x-0 bottom-8 text-white">
          <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[var(--color-sand)] font-semibold">
            <MapPin className="w-3.5 h-3.5" />
            <span>{destination.region?.name || 'Jammu & Kashmir'}</span>
          </div>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-bold mt-2">
            {destination.name}
          </h1>
          <p className="text-sm text-white/85 max-w-2xl mt-2">
            {destination.shortDescription}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Destinations', href: '/destinations' },
            { label: destination.name },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-2xl border border-[var(--color-border)] p-6 shadow-card">
              <h2 className="font-serif-display text-2xl font-bold text-[var(--color-forest)]">
                About {destination.name}
              </h2>
              <p className="text-sm text-[var(--color-muted)] mt-3 leading-relaxed">
                {destination.description}
              </p>

              <div className="mt-5 pt-5 border-t border-stone-100 flex items-center gap-2 text-xs text-[var(--color-forest)] font-medium">
                <Calendar className="w-4 h-4" />
                <span>Best season to visit: {destination.bestSeason}</span>
              </div>
            </div>

            {destination.highlights.length > 0 && (
              <div className="bg-white rounded-2xl border border-[var(--color-border)] p-6 shadow-card">
                <h2 className="font-serif-display text-2xl font-bold text-[var(--color-forest)]">
                  Top Highlights
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                  {destination.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2 text-xs sm:text-sm bg-[var(--color-ivory)] px-3.5 py-2.5 rounded-xl"
                    >
                      <Check className="w-4 h-4 text-[var(--color-forest)] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {destinationStays.length > 0 && (
              <div className="bg-white rounded-2xl border border-[var(--color-border)] p-6 shadow-card space-y-4">
                <div>
                  <h2 className="font-serif-display text-2xl font-bold text-[var(--color-forest)]">
                    Partner Hotel &amp; Stays in {destination.name}
                  </h2>
                  <p className="text-xs text-[var(--color-muted)] mt-1">
                    Verified partner properties arranged as part of our {destination.name} stays.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {destinationStays.map((stay) => (
                    <figure
                      key={stay.id}
                      className="rounded-xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-ivory)]"
                    >
                      <img
                        src={stay.imageUrl}
                        alt={stay.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-52 object-cover"
                      />
                      <figcaption className="p-3.5">
                        <div className="text-sm font-semibold text-[var(--color-forest)]">
                          {stay.title}
                        </div>
                        <div className="text-[11px] text-[var(--color-sand-dark)] font-medium mt-0.5">
                          {stay.location}
                        </div>
                        <p className="text-xs text-[var(--color-muted)] mt-1 leading-relaxed">
                          {stay.caption}
                        </p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="lg:col-span-5 bg-white rounded-2xl border border-[var(--color-border)] p-6 shadow-card">
            <h3 className="font-serif-display text-xl font-bold text-[var(--color-forest)]">
              Plan a Trip Including {destination.name}
            </h3>
            <p className="text-xs text-[var(--color-muted)] mt-1 mb-4">
              Tell us your dates and group size — we will format and send your request straight to WhatsApp.
            </p>
            <EnquiryForm
              compact
              defaultRegion={preferredRegion}
              defaultMessage={`Interested in visiting ${destination.name}.`}
            />
          </aside>
        </div>

        <section className="space-y-6">
          <h2 className="font-serif-display text-3xl font-bold text-[var(--color-forest)]">
            Packages Covering {destination.name}
          </h2>
          {relatedPackages.length === 0 ? (
            <EmptyState
              title="Custom itineraries available"
              description={`We can include ${destination.name} in any tailor-made Jammu & Kashmir package.`}
              action={
                <Link
                  href="/plan-your-trip"
                  className="px-5 py-2.5 rounded-full bg-[var(--color-forest)] text-white text-xs font-semibold"
                >
                  Request Custom Itinerary
                </Link>
              }
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPackages.map((pkg) => (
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
          )}
        </section>
      </div>
    </div>
  );
}
