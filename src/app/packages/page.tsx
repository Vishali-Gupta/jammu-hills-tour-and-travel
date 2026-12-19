import type { Metadata } from 'next';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { PackagesExplorer } from '../../components/package/PackagesExplorer';
import { getPublishedPackages } from '../../lib/catalog';

export const metadata: Metadata = {
  title: 'Jammu & Kashmir Tour Packages — Family, Honeymoon, Pilgrimage & Snow Trips',
  description:
    'Filter curated Jammu & Kashmir tour packages by region, trip type, duration, and budget. Compare itineraries side-by-side and send your quote request on WhatsApp.',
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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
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
