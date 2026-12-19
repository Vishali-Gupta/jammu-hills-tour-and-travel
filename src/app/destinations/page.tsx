import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { RegionSection } from '../../components/destination/RegionSection';
import { getDestinations, getRegions } from '../../lib/catalog';

export const metadata: Metadata = {
  title: 'Jammu & Kashmir Destinations — Srinagar, Gulmarg, Pahalgam & Vaishno Devi',
  description:
    'Explore top destinations across Kashmir Valley (Srinagar, Gulmarg, Pahalgam, Sonamarg, Doodhpathri, Yusmarg) and Jammu Region (Katra Vaishno Devi, Patnitop, Bhaderwah, Shiv Khori).',
  alternates: {
    canonical: '/destinations',
  },
};

export default function DestinationsPage() {
  const regions = getRegions();
  const destinations = getDestinations();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-12">
      <div className="space-y-3">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Destinations' }]} />
        <h1 className="font-serif-display text-4xl sm:text-5xl font-bold text-[var(--color-forest)]">
          Jammu &amp; Kashmir Destinations
        </h1>
        <p className="text-sm sm:text-base text-[var(--color-muted)] max-w-2xl">
          Explore the serene lakes and alpine meadows of the Kashmir Valley alongside the sacred shrines and pine retreats of the Jammu region.
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {regions.map((r) => (
            <Link
              key={r.id}
              href={`#${r.slug}`}
              className="px-4 py-2 rounded-full text-xs font-semibold bg-white border border-[var(--color-border)] text-[var(--color-charcoal)] hover:bg-[var(--color-forest)] hover:text-white transition"
            >
              {r.name}
            </Link>
          ))}
        </div>
      </div>

      <div className="space-y-14">
        {regions.map((reg) => (
          <div key={reg.id} id={reg.slug}>
            <RegionSection
              region={reg}
              destinations={destinations.filter((d) => d.regionId === reg.id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
