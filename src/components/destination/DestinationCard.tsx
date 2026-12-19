import Link from 'next/link';
import type { DestinationWithRegion } from '../../lib/catalog';

export function DestinationCard({ destination }: { destination: DestinationWithRegion }) {
  return (
    <Link
      href={`/destinations/${destination.slug}`}
      className="group relative h-72 rounded-2xl overflow-hidden block border border-[var(--color-border)] bg-[var(--color-forest)] shadow-card"
    >
      <img
        src={destination.heroImageUrl}
        alt={`${destination.name} — ${destination.shortDescription}`}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
      <div className="absolute bottom-5 left-5 right-5 text-white">
        <div className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-sand)] font-semibold">
          {destination.region?.name || 'Jammu & Kashmir'}
        </div>
        <h3 className="font-serif-display text-2xl font-bold mt-1">{destination.name}</h3>
        <p className="text-xs text-white/85 mt-1 line-clamp-2">
          {destination.shortDescription}
        </p>
      </div>
    </Link>
  );
}
