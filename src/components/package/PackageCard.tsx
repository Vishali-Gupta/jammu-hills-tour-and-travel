import Link from 'next/link';
import { ArrowRight, Clock, MapPin } from 'lucide-react';
import { Badge } from '../common/Badge';
import { formatINR } from '../../utils/formatCurrency';

export interface PackageCardProps {
  slug: string;
  title: string;
  summary: string;
  regionName: string;
  durationDays: number;
  durationNights: number;
  startingPriceInr: number | null;
  coverImageUrl: string;
  category: string;
  isFeatured?: boolean;
  isCompared?: boolean;
  onToggleCompare?: () => void;
}

export function PackageCard({
  slug,
  title,
  summary,
  regionName,
  durationDays,
  durationNights,
  startingPriceInr,
  coverImageUrl,
  category,
  isFeatured,
  isCompared,
  onToggleCompare,
}: PackageCardProps) {
  return (
    <article className="bg-white rounded-2xl border border-[var(--color-border)] overflow-hidden flex flex-col justify-between shadow-card hover:shadow-xl transition group">
      <div>
        <div className="relative h-52 overflow-hidden bg-[var(--color-forest)]">
          <img
            src={coverImageUrl}
            alt={title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute top-3 left-3 flex items-center gap-1.5">
            {isFeatured && (
              <Badge tone="forest" className="!bg-[var(--color-forest)] !text-[var(--color-sand)]">
                ★ Featured
              </Badge>
            )}
            <Badge tone="neutral" className="capitalize bg-white/95 text-[var(--color-charcoal)]">
              {category}
            </Badge>
          </div>

          {onToggleCompare && (
            <button
              type="button"
              onClick={onToggleCompare}
              className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-semibold transition cursor-pointer ${
                isCompared
                  ? 'bg-[var(--color-sand)] text-[var(--color-forest-dark)]'
                  : 'bg-white/95 text-[var(--color-charcoal)] hover:bg-white'
              }`}
            >
              {isCompared ? '✓ Added' : '+ Compare'}
            </button>
          )}

          <div className="absolute bottom-3 left-3 bg-black/65 backdrop-blur-xs text-white text-[11px] font-medium px-2.5 py-1 rounded-full inline-flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>
              {durationDays}D / {durationNights}N
            </span>
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-center gap-1 text-[11px] font-medium text-[var(--color-sand-dark)]">
            <MapPin className="w-3 h-3" />
            <span>{regionName || 'Jammu & Kashmir'}</span>
          </div>
          <h3 className="font-serif-display text-xl font-bold text-[var(--color-charcoal)] mt-1 leading-snug">
            <Link href={`/packages/${slug}`} className="hover:text-[var(--color-forest)] transition">
              {title}
            </Link>
          </h3>
          <p className="text-xs text-[var(--color-muted)] mt-2 line-clamp-2 leading-relaxed">
            {summary}
          </p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            <Badge tone="success">Handcrafted</Badge>
            <Badge tone="neutral">No booking fees</Badge>
          </div>
        </div>
      </div>

      <div className="px-5 pb-4 pt-3 border-t border-stone-100 flex items-end justify-between gap-2">
        <div>
          <div className="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">
            Starting From
          </div>
          <div className="text-lg font-bold text-[var(--color-forest)]">
            {formatINR(startingPriceInr)}
          </div>
          <div className="text-[10px] text-stone-400">per person · excl. GST</div>
        </div>
        <Link
          href={`/packages/${slug}`}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--color-ivory)] hover:bg-[var(--color-forest)] text-[var(--color-forest)] hover:text-white text-xs font-semibold transition"
        >
          <span>View</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}
