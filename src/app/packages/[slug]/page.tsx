import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check, X } from 'lucide-react';
import { WhatsAppIcon } from '../../../components/common/WhatsAppIcon';
import { Breadcrumbs } from '../../../components/common/Breadcrumbs';
import { Badge } from '../../../components/common/Badge';
import { ItineraryAccordion } from '../../../components/package/ItineraryAccordion';
import { EnquiryForm } from '../../../components/enquiry/EnquiryForm';
import {
  getDestinations,
  getPackageBySlug,
  getPublishedPackages,
} from '../../../lib/catalog';
import { siteConfig } from '../../../lib/siteConfig';
import { formatINR } from '../../../utils/formatCurrency';

export function generateStaticParams() {
  return getPublishedPackages().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) {
    return { title: 'Package Not Found' };
  }

  return {
    title: `${pkg.title} (${pkg.durationDays}D/${pkg.durationNights}N)`,
    description: `${pkg.summary} Starting from ${formatINR(pkg.startingPriceInr)} ${pkg.priceBasis}.`,
    alternates: {
      canonical: `/packages/${pkg.slug}`,
    },
    openGraph: {
      title: `${pkg.title} — ${siteConfig.brandName}`,
      description: pkg.summary,
      images: [{ url: pkg.coverImageUrl }],
    },
  };
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) {
    notFound();
  }

  const allDestinations = getDestinations();
  const linkedDestinations = pkg.destinationIds
    .map((id) => allDestinations.find((d) => d.id === id))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  const uniqueGalleryImages = Array.from(new Set(pkg.galleryImages)).filter(
    (imgUrl) => imgUrl !== pkg.coverImageUrl
  );

  const preferredRegion =
    pkg.regionSlugs.includes('jammu-region') && !pkg.regionSlugs.includes('kashmir-valley')
      ? 'jammu'
      : pkg.regionSlugs.length > 1
        ? 'both'
        : 'kashmir';

  const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${siteConfig.brandName}, I would like a quote for "${pkg.title}" (${pkg.durationDays}D/${pkg.durationNights}N).`
  )}`;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristTrip',
      name: pkg.title,
      url: `${siteConfig.siteUrl}/packages/${pkg.slug}`,
      description: pkg.description,
      image: `${siteConfig.siteUrl}${pkg.coverImageUrl}`,
      touristType: pkg.category,
      offers: pkg.startingPriceInr
        ? {
            '@type': 'Offer',
            price: pkg.startingPriceInr,
            priceCurrency: 'INR',
            availability: 'https://schema.org/InStock',
          }
        : undefined,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.siteUrl },
        { '@type': 'ListItem', position: 2, name: 'Tour Packages', item: `${siteConfig.siteUrl}/packages` },
        { '@type': 'ListItem', position: 3, name: pkg.title, item: `${siteConfig.siteUrl}/packages/${pkg.slug}` },
      ],
    },
  ];

  return (
    <div className="space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section>
        <div className="h-64 sm:h-80 relative overflow-hidden bg-[var(--color-forest)]">
          <img
            src={pkg.coverImageUrl}
            alt={pkg.title}
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/35" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-20 relative z-10">
          <div className="bg-white rounded-2xl border border-[var(--color-border)] p-6 sm:p-8 shadow-card">
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Packages', href: '/packages' },
                { label: pkg.title },
              ]}
            />

            <div className="flex flex-wrap gap-2 mt-4">
              <Badge tone="forest" className="capitalize">
                {pkg.category}
              </Badge>
              {pkg.isFeatured && <Badge tone="sand">★ Featured</Badge>}
            </div>

            <h1 className="font-serif-display text-3xl sm:text-4xl font-bold text-[var(--color-forest)] mt-2">
              {pkg.title}
            </h1>
            <p className="text-sm text-[var(--color-muted)] mt-1.5">{pkg.summary}</p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-6 pt-5 border-t border-stone-100">
              <div>
                <div className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">
                  Duration
                </div>
                <div className="text-sm font-bold mt-0.5">
                  {pkg.durationDays} Days / {pkg.durationNights} Nights
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">
                  Starts From
                </div>
                <div className="text-sm font-bold mt-0.5">{pkg.startLocation}</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">
                  Best Season
                </div>
                <div className="text-sm font-bold mt-0.5">{pkg.bestSeason}</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">
                  Starting From
                </div>
                <div className="text-2xl font-bold text-[var(--color-forest)]">
                  {formatINR(pkg.startingPriceInr)}
                </div>
                <div className="text-[10px] text-stone-400">{pkg.priceBasis}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white rounded-2xl border border-[var(--color-border)] p-6 shadow-card">
              <h2 className="font-serif-display text-2xl font-bold text-[var(--color-forest)]">
                Trip Overview
              </h2>
              <p className="text-sm text-[var(--color-muted)] mt-3 leading-relaxed">
                {pkg.description}
              </p>

              {linkedDestinations.length > 0 && (
                <div className="mt-5 pt-4 border-t border-stone-100 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-[var(--color-charcoal)]">
                    Destinations covered:
                  </span>
                  {linkedDestinations.map((d) => (
                    <Link
                      key={d.id}
                      href={`/destinations/${d.slug}`}
                      className="text-xs px-3 py-1 rounded-full bg-[var(--color-ivory)] text-[var(--color-forest)] font-medium hover:bg-[var(--color-forest)] hover:text-white transition"
                    >
                      {d.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {uniqueGalleryImages.length > 0 && (
              <div className="space-y-3">
                <h2 className="font-serif-display text-2xl font-bold text-[var(--color-forest)]">
                  Journey &amp; Stay Gallery
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {uniqueGalleryImages.map((imgUrl, idx) => (
                    <div
                      key={`${imgUrl}-${idx}`}
                      className="h-44 rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-forest)]"
                    >
                      <img
                        src={imgUrl}
                        alt={`${pkg.title} photo ${idx + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif-display text-2xl font-bold text-[var(--color-forest)]">
                  Day-by-Day Itinerary
                </h2>
                <span className="text-xs text-[var(--color-muted)]">
                  {pkg.itinerary.length} days detailed
                </span>
              </div>
              <ItineraryAccordion days={pkg.itinerary} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5">
                <h3 className="font-bold text-emerald-900 text-sm mb-3">What&apos;s Included</h3>
                <ul className="space-y-2 text-xs text-emerald-950">
                  {pkg.inclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-rose-50/70 border border-rose-200 rounded-2xl p-5">
                <h3 className="font-bold text-rose-900 text-sm mb-3">What&apos;s Not Included</h3>
                <ul className="space-y-2 text-xs text-rose-950">
                  {pkg.exclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <X className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
            <div className="bg-white rounded-2xl border border-[var(--color-border)] p-6 shadow-card">
              <h3 className="font-serif-display text-2xl font-bold text-[var(--color-forest)]">
                Request a Trip Quote
              </h3>
              <p className="text-xs text-[var(--color-muted)] mt-1 mb-4">
                Indicative price {formatINR(pkg.startingPriceInr)} · {pkg.priceBasis}.
              </p>
              <EnquiryForm
                compact
                packageTitle={pkg.title}
                defaultRegion={preferredRegion}
              />
            </div>

            <div className="bg-[var(--color-forest)] text-white rounded-2xl p-5 text-center">
              <div className="text-xs text-[var(--color-sand)]">Prefer direct chat?</div>
              <div className="text-sm font-semibold mt-1">Speak with our J&amp;K specialists</div>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-2 bg-[var(--color-whatsapp)] text-white px-5 py-2.5 rounded-full text-xs font-semibold hover:brightness-95 transition"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Chat on WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
