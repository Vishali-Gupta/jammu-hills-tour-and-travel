'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { PackageCard } from './PackageCard';
import { EmptyState } from '../common/EmptyState';
import { formatINR } from '../../utils/formatCurrency';
import type { PackageWithMeta } from '../../lib/catalog';
import type { PackageCategory } from '../../types/travel';

const REGIONS = [
  { value: 'all', label: 'All Jammu & Kashmir' },
  { value: 'kashmir-valley', label: 'Kashmir Valley' },
  { value: 'jammu-region', label: 'Jammu Region' },
];

const CATEGORIES: { value: PackageCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All Types' },
  { value: 'family', label: 'Family' },
  { value: 'honeymoon', label: 'Honeymoon' },
  { value: 'pilgrimage', label: 'Pilgrimage / Yatra' },
  { value: 'combined', label: 'Jammu + Kashmir' },
  { value: 'adventure', label: 'Snow & Adventure' },
  { value: 'luxury', label: 'Luxury' },
  { value: 'budget', label: 'Budget' },
];

const DURATIONS = [
  { value: 'all', label: 'Any Duration' },
  { value: '1-3', label: '1–3 Days' },
  { value: '4-6', label: '4–6 Days' },
  { value: '7+', label: '7+ Days' },
] as const;

const BUDGETS = [
  { value: 'all', label: 'Any Budget' },
  { value: 'under-15k', label: 'Under ₹15,000' },
  { value: '15k-30k', label: '₹15,000 – ₹30,000' },
  { value: '30k-plus', label: '₹30,000+' },
] as const;

export function PackagesExplorer({
  packages,
  initialRegion = 'all',
  initialCategory = 'all',
  initialDuration = 'all',
  initialBudget = 'all',
  initialQuery = '',
}: {
  packages: PackageWithMeta[];
  initialRegion?: string;
  initialCategory?: string;
  initialDuration?: string;
  initialBudget?: string;
  initialQuery?: string;
}) {
  const [region, setRegion] = useState(initialRegion);
  const [category, setCategory] = useState(initialCategory);
  const [duration, setDuration] = useState(initialDuration);
  const [budget, setBudget] = useState(initialBudget);
  const [search, setSearch] = useState(initialQuery);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const filtered = useMemo(() => {
    return packages.filter((pkg) => {
      if (category !== 'all' && pkg.category !== category) return false;
      if (region !== 'all' && !pkg.regionSlugs.includes(region)) return false;
      if (duration === '1-3' && !(pkg.durationDays >= 1 && pkg.durationDays <= 3)) return false;
      if (duration === '4-6' && !(pkg.durationDays >= 4 && pkg.durationDays <= 6)) return false;
      if (duration === '7+' && pkg.durationDays < 7) return false;
      if (budget !== 'all') {
        if (pkg.startingPriceInr === null) return false;
        if (budget === 'under-15k' && pkg.startingPriceInr >= 15000) return false;
        if (budget === '15k-30k' && (pkg.startingPriceInr < 15000 || pkg.startingPriceInr > 30000)) {
          return false;
        }
        if (budget === '30k-plus' && pkg.startingPriceInr <= 30000) return false;
      }
      if (search.trim()) {
        const needle = search.trim().toLowerCase();
        const hay = `${pkg.title} ${pkg.summary} ${pkg.destinationNames.join(' ')}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [packages, region, category, duration, budget, search]);

  const resetFilters = () => {
    setRegion('all');
    setCategory('all');
    setDuration('all');
    setBudget('all');
    setSearch('');
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const comparedPackages = packages.filter((p) => compareIds.includes(p.id));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-bold text-[var(--color-forest)]">
            Jammu &amp; Kashmir Tour Packages
          </h1>
          <p className="text-sm text-[var(--color-muted)] mt-1">
            Showing {filtered.length} curated {filtered.length === 1 ? 'itinerary' : 'itineraries'} · Indicative twin-sharing rates
          </p>
        </div>
        <Link
          href="/plan-your-trip"
          className="px-5 py-2.5 rounded-full bg-[var(--color-sand)] text-[var(--color-charcoal)] text-xs font-semibold hover:brightness-95 transition"
        >
          Build Custom Trip →
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-3 lg:sticky lg:top-24 bg-white rounded-2xl border border-[var(--color-border)] p-5 space-y-5 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="font-serif-display text-lg font-bold text-[var(--color-forest)]">
              Filters
            </h2>
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-semibold text-[var(--color-forest)] hover:underline cursor-pointer"
            >
              Clear all
            </button>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-stone-400 font-semibold mb-2">
              Search
            </label>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Srinagar, Gulmarg, Katra..."
              className="w-full px-3.5 py-2 rounded-xl border border-stone-200 text-xs focus:outline-none focus:border-[var(--color-forest)]"
            />
          </div>

          <div className="pt-4 border-t border-stone-100">
            <div className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold mb-2">
              Region
            </div>
            <div className="flex flex-wrap lg:flex-col gap-1.5">
              {REGIONS.map((r) => (
                <button
                  key={r.value}
                  type="button"
                  onClick={() => setRegion(r.value)}
                  className={`text-left px-3 py-2 rounded-full text-xs font-medium transition cursor-pointer ${
                    region === r.value
                      ? 'bg-[var(--color-forest)] text-white'
                      : 'hover:bg-[var(--color-ivory)] text-[var(--color-charcoal)]'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-stone-100">
            <div className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold mb-2">
              Trip Type
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => setCategory(c.value)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                    category === c.value
                      ? 'bg-[var(--color-forest)] text-white'
                      : 'bg-[var(--color-ivory)] text-[var(--color-charcoal)] hover:bg-[var(--color-ivory-dark)]'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-stone-100">
            <div className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold mb-2">
              Duration
            </div>
            <div className="flex flex-wrap gap-1.5">
              {DURATIONS.map((d) => (
                <button
                  key={d.value}
                  type="button"
                  onClick={() => setDuration(d.value)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                    duration === d.value
                      ? 'bg-[var(--color-forest)] text-white'
                      : 'bg-[var(--color-ivory)] text-[var(--color-charcoal)] hover:bg-[var(--color-ivory-dark)]'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-stone-100">
            <div className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold mb-2">
              Indicative Budget
            </div>
            <div className="flex flex-wrap lg:flex-col gap-1.5">
              {BUDGETS.map((b) => (
                <button
                  key={b.value}
                  type="button"
                  onClick={() => setBudget(b.value)}
                  className={`text-left px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                    budget === b.value
                      ? 'bg-[var(--color-forest)] text-white'
                      : 'hover:bg-[var(--color-ivory)] text-[var(--color-charcoal)]'
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <EmptyState
              title="No packages match these filters"
              description="Try clearing a filter or build your own custom Jammu & Kashmir route."
              action={
                <>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="px-5 py-2.5 rounded-full border border-[var(--color-forest)] text-[var(--color-forest)] text-xs font-semibold cursor-pointer"
                  >
                    Clear All Filters
                  </button>
                  <Link
                    href="/plan-your-trip"
                    className="px-5 py-2.5 rounded-full bg-[var(--color-forest)] text-white text-xs font-semibold"
                  >
                    Request Custom Trip
                  </Link>
                </>
              }
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((pkg) => (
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
                  isCompared={compareIds.includes(pkg.id)}
                  onToggleCompare={() => toggleCompare(pkg.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {compareIds.length > 0 && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 bg-[var(--color-forest-dark)] text-white px-5 py-2.5 rounded-full shadow-2xl border border-[var(--color-sand)]/40 flex items-center gap-3 text-xs">
          <span>
            {compareIds.length} package{compareIds.length > 1 ? 's' : ''} selected
          </span>
          <button
            type="button"
            onClick={() => setCompareOpen(true)}
            className="bg-[var(--color-sand)] text-[var(--color-forest-dark)] font-semibold px-3.5 py-1.5 rounded-full cursor-pointer"
          >
            Compare
          </button>
          <button
            type="button"
            onClick={() => setCompareIds([])}
            className="text-white/75 hover:text-white cursor-pointer"
          >
            Clear
          </button>
        </div>
      )}

      {compareOpen && comparedPackages.length > 0 && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full p-6 shadow-2xl max-h-[85vh] overflow-y-auto border border-[var(--color-border)]">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <span className="text-[11px] uppercase tracking-widest text-[var(--color-sand-dark)] font-semibold">
                  Side-by-Side Comparison
                </span>
                <h3 className="font-serif-display text-2xl font-bold text-[var(--color-forest)]">
                  Compare Jammu &amp; Kashmir Packages
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCompareOpen(false)}
                aria-label="Close comparison"
                className="p-1.5 rounded-full text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse min-w-[540px]">
                <thead>
                  <tr className="border-b border-stone-200 text-left">
                    <th className="py-3 pr-4 text-stone-400 font-semibold">Attribute</th>
                    {comparedPackages.map((p) => (
                      <th
                        key={p.id}
                        className="py-3 px-3 font-serif-display text-base font-bold text-[var(--color-forest)]"
                      >
                        {p.title}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  <tr>
                    <td className="py-2.5 pr-4 font-medium text-stone-500">Regions</td>
                    {comparedPackages.map((p) => (
                      <td key={p.id} className="py-2.5 px-3">
                        {p.regionNames.join(', ') || 'Jammu & Kashmir'}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-medium text-stone-500">Duration</td>
                    {comparedPackages.map((p) => (
                      <td key={p.id} className="py-2.5 px-3 font-semibold">
                        {p.durationDays} Days / {p.durationNights} Nights
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-medium text-stone-500">Destinations</td>
                    {comparedPackages.map((p) => (
                      <td key={p.id} className="py-2.5 px-3">
                        {p.destinationNames.join(' → ')}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-medium text-stone-500">Starts From</td>
                    {comparedPackages.map((p) => (
                      <td key={p.id} className="py-2.5 px-3">
                        {p.startLocation}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-medium text-stone-500">Indicative Price</td>
                    {comparedPackages.map((p) => (
                      <td key={p.id} className="py-2.5 px-3 font-bold text-[var(--color-forest)]">
                        {formatINR(p.startingPriceInr)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4" />
                    {comparedPackages.map((p) => (
                      <td key={p.id} className="py-3 px-3">
                        <Link
                          href={`/packages/${p.slug}`}
                          onClick={() => setCompareOpen(false)}
                          className="inline-block px-4 py-2 rounded-full bg-[var(--color-forest)] text-white font-semibold"
                        >
                          View Itinerary
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
