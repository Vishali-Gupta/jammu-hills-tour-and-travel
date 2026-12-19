import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { DestinationCard } from './DestinationCard';
import type { Region } from '../../types/travel';
import type { DestinationWithRegion } from '../../lib/catalog';

export function RegionSection({
  region,
  destinations,
}: {
  region: Region;
  destinations: DestinationWithRegion[];
}) {
  if (destinations.length === 0) return null;

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-sand-dark)] font-semibold">
            {region.slug === 'kashmir-valley' ? 'Valleys, Lakes & Snow' : 'Sacred Trails & Pine Hills'}
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[var(--color-forest)] mt-1">
            {region.name}
          </h2>
          <p className="text-sm text-[var(--color-muted)] mt-1.5 max-w-2xl">
            {region.description}
          </p>
        </div>
        <Link
          href={`/packages?region=${region.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-forest)] hover:underline shrink-0"
        >
          <span>View {region.name} packages</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {destinations.map((dest) => (
          <DestinationCard key={dest.id} destination={dest} />
        ))}
      </div>
    </section>
  );
}
