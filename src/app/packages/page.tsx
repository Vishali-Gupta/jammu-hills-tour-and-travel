import type { Metadata } from 'next';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { PackagesExplorer } from '../../components/package/PackagesExplorer';
import { getPublishedPackages } from '../../lib/catalog';
import { siteConfig } from '../../lib/siteConfig';

export const metadata: Metadata = {
  title: 'Jammu & Kashmir Tour Packages — Family, Honeymoon, Pilgrimage & Snow Trips',
  description:
    'Browse Jammu & Kashmir tour packages from ₹6,000 to ₹14,999 — Srinagar, Gulmarg, Pahalgam, Katra Vaishno Devi, Patnitop, Shiv Khori & Amritsar trips.',
  alternates: {
    canonical: '/packages',
  },
};

export default async function PackagesPage({
  searchParams,
}: {
  searchParams: Promise<{
    region?: string;
    category?: string;
    duration?: string;
    budget?: string;
    q?: string;
  }>;
}) {
  const sp = await searchParams;
  const packages = getPublishedPackages();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Jammu & Kashmir Tour Packages',
    itemListElement: packages.map((pkg, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      url: `${siteConfig.siteUrl}/packages/${pkg.slug}`,
      name: pkg.title,
    })),
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Tour Packages' }]} />
      <PackagesExplorer
        packages={packages}
        initialRegion={sp.region || 'all'}
        initialCategory={sp.category || 'all'}
        initialDuration={sp.duration || 'all'}
        initialBudget={sp.budget || 'all'}
        initialQuery={sp.q || ''}
      />
    </div>
  );
}
