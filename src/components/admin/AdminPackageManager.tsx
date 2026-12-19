'use client';

import { useState } from 'react';
import { Download, Plus, Save, Trash2 } from 'lucide-react';
import { Badge } from '../common/Badge';
import { formatINR } from '../../utils/formatCurrency';
import { toSlug } from '../../utils/slug';
import type { Destination, PackageCategory, PackageStatus, TravelPackage } from '../../types/travel';

const COVER_OPTIONS = [
  { label: 'Srinagar (Dal Lake)', url: '/images/destinations/srinagar.webp' },
  { label: 'Gulmarg (Snow & Gondola)', url: '/images/destinations/gulmarg.webp' },
  { label: 'Pahalgam (Betaab Valley)', url: '/images/destinations/pahalgam.webp' },
  { label: 'Sonamarg (Thajiwas Glacier)', url: '/images/destinations/sonamarg.webp' },
  { label: 'Doodhpathri', url: '/images/destinations/doodhpathri.webp' },
  { label: 'Yusmarg', url: '/images/destinations/yusmarg.webp' },
  { label: 'Katra / Vaishno Devi', url: '/images/destinations/katra.webp' },
  { label: 'Patnitop', url: '/images/destinations/patnitop.webp' },
  { label: 'Bhaderwah', url: '/images/destinations/bhaderwah.webp' },
  { label: 'Shiv Khori', url: '/images/destinations/shiv-khori.webp' },
];

function createEmptyPackage(): TravelPackage {
  return {
    id: `pkg-${Date.now()}`,
    title: 'New Kashmir Package',
    slug: `new-kashmir-package-${Date.now().toString().slice(-4)}`,
    summary: 'Srinagar (2N) → Gulmarg (1N) → Pahalgam (1N)',
    description: 'Handcrafted Jammu & Kashmir itinerary.',
    category: 'family',
    durationDays: 5,
    durationNights: 4,
    startingPriceInr: 18999,
    priceBasis: 'per person on twin-sharing basis (excl. GST)',
    maxGroupSize: 12,
    startLocation: 'Srinagar Airport (SXR)',
    bestSeason: 'Year-round',
    coverImageUrl: '/images/destinations/srinagar.webp',
    galleryImages: ['/images/destinations/srinagar.webp'],
    destinationIds: ['srinagar', 'gulmarg'],
    inclusions: ['Accommodation with breakfast & dinner', 'Private AC cab transfers'],
    exclusions: ['Flights / Trains', '5% GST'],
    itinerary: [
      {
        dayNumber: 1,
        title: 'Arrive Srinagar & Dal Lake',
        description: 'Airport pickup and evening Shikara ride.',
        overnightLocation: 'Srinagar Houseboat',
        meals: ['Dinner'],
      },
    ],
    isFeatured: false,
    status: 'draft',
  };
}

export function AdminPackageManager({
  initialPackages,
  destinations,
}: {
  initialPackages: TravelPackage[];
  destinations: Destination[];
}) {
  const [packages, setPackages] = useState<TravelPackage[]>(initialPackages);
  const [selectedId, setSelectedId] = useState<string>(initialPackages[0]?.id ?? '');
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const selected = packages.find((p) => p.id === selectedId) ?? packages[0] ?? null;

  const updateSelected = (patch: Partial<TravelPackage>) => {
    if (!selected) return;
    setPackages((prev) =>
      prev.map((p) => (p.id === selected.id ? { ...p, ...patch } : p))
    );
  };

  const handleAddPackage = () => {
    const fresh = createEmptyPackage();
    setPackages((prev) => [fresh, ...prev]);
    setSelectedId(fresh.id);
    setNotice(null);
  };

  const handleDeleteSelected = () => {
    if (!selected) return;
    const remaining = packages.filter((p) => p.id !== selected.id);
    setPackages(remaining);
    setSelectedId(remaining[0]?.id ?? '');
    setNotice(null);
  };

  const handleSaveToJson = async () => {
    setSaving(true);
    setNotice(null);
    try {
      const res = await fetch('/api/admin/packages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(packages),
      });
      const json = (await res.json()) as { error?: string; count?: number };
      if (!res.ok) {
        setNotice({ type: 'err', text: json.error || 'Could not save packages.json' });
      } else {
        setNotice({
          type: 'ok',
          text: `Saved ${json.count} packages directly to src/data/packages.json!`,
        });
      }
    } catch {
      setNotice({ type: 'err', text: 'Failed to reach local save endpoint.' });
    } finally {
      setSaving(false);
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([`${JSON.stringify(packages, null, 2)}\n`], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'packages.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white rounded-2xl border border-[var(--color-border)] p-5 shadow-card">
        <div>
          <span className="text-[11px] uppercase tracking-widest text-[var(--color-sand-dark)] font-semibold">
            Local-Only Package Manager
          </span>
          <h1 className="font-serif-display text-3xl font-bold text-[var(--color-forest)]">
            Manage Packages (<code>src/data/packages.json</code>)
          </h1>
          <p className="text-xs text-[var(--color-muted)] mt-1">
            Only visible locally in development mode—not exposed on the live public website.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleAddPackage}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[var(--color-forest)] text-[var(--color-forest)] text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" /> New Package
          </button>
          <button
            type="button"
            onClick={handleDownloadJson}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[var(--color-ivory)] text-[var(--color-charcoal)] text-xs font-semibold cursor-pointer"
          >
            <Download className="w-4 h-4" /> Download JSON
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={handleSaveToJson}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[var(--color-forest)] text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
          >
            <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save to packages.json'}
          </button>
        </div>
      </div>

      {notice && (
        <div
          className={`rounded-xl px-4 py-3 text-xs font-medium border ${
            notice.type === 'ok'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          {notice.text}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Package List */}
        <aside className="lg:col-span-4 bg-white rounded-2xl border border-[var(--color-border)] p-4 space-y-2 shadow-card">
          <div className="text-xs font-bold text-[var(--color-forest)] px-2 pb-1">
            All Packages ({packages.length})
          </div>
          {packages.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedId(p.id)}
              className={`w-full text-left p-3 rounded-xl border transition cursor-pointer ${
                selected?.id === p.id
                  ? 'border-[var(--color-forest)] bg-[var(--color-forest)]/5'
                  : 'border-stone-100 hover:bg-[var(--color-ivory)]/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-xs text-[var(--color-charcoal)] truncate">
                  {p.title}
                </span>
                <Badge
                  tone={
                    p.status === 'published'
                      ? 'success'
                      : p.status === 'archived'
                        ? 'danger'
                        : 'neutral'
                  }
                >
                  {p.status}
                </Badge>
              </div>
              <div className="text-[11px] text-[var(--color-muted)] mt-1">
                {p.durationDays}D/{p.durationNights}N · {formatINR(p.startingPriceInr)}
              </div>
            </button>
          ))}
        </aside>

        {/* Editor */}
        {selected && (
          <div className="lg:col-span-8 bg-white rounded-2xl border border-[var(--color-border)] p-6 space-y-5 shadow-card">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h2 className="font-serif-display text-2xl font-bold text-[var(--color-forest)]">
                Editing: {selected.title}
              </h2>
              <button
                type="button"
                onClick={handleDeleteSelected}
                className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 hover:underline cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1">Title</label>
                <input
                  value={selected.title}
                  onChange={(e) =>
                    updateSelected({ title: e.target.value, slug: toSlug(e.target.value) })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">URL Slug</label>
                <input
                  value={selected.slug}
                  onChange={(e) => updateSelected({ slug: toSlug(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">Short Summary</label>
              <input
                value={selected.summary}
                onChange={(e) => updateSelected({ summary: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1">Full Description</label>
              <textarea
                rows={3}
                value={selected.description}
                onChange={(e) => updateSelected({ description: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-stone-200 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Category</label>
                <select
                  value={selected.category}
                  onChange={(e) =>
                    updateSelected({ category: e.target.value as PackageCategory })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs bg-white"
                >
                  <option value="family">Family</option>
                  <option value="honeymoon">Honeymoon</option>
                  <option value="pilgrimage">Pilgrimage</option>
                  <option value="combined">Combined</option>
                  <option value="adventure">Adventure</option>
                  <option value="luxury">Luxury</option>
                  <option value="budget">Budget</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Days</label>
                <input
                  type="number"
                  min={1}
                  value={selected.durationDays}
                  onChange={(e) => updateSelected({ durationDays: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Nights</label>
                <input
                  type="number"
                  min={0}
                  value={selected.durationNights}
                  onChange={(e) => updateSelected({ durationNights: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Price (₹ INR)</label>
                <input
                  type="number"
                  min={0}
                  value={selected.startingPriceInr ?? 0}
                  onChange={(e) =>
                    updateSelected({ startingPriceInr: Number(e.target.value) || null })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Cover Photo</label>
                <select
                  value={selected.coverImageUrl}
                  onChange={(e) =>
                    updateSelected({
                      coverImageUrl: e.target.value,
                      galleryImages: [e.target.value],
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs bg-white"
                >
                  {COVER_OPTIONS.map((opt) => (
                    <option key={opt.url} value={opt.url}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Starts From</label>
                <input
                  value={selected.startLocation}
                  onChange={(e) => updateSelected({ startLocation: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Status</label>
                <select
                  value={selected.status}
                  onChange={(e) => updateSelected({ status: e.target.value as PackageStatus })}
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs bg-white"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={selected.isFeatured}
                onChange={(e) => updateSelected({ isFeatured: e.target.checked })}
                className="accent-[var(--color-forest)]"
              />
              <span>Feature on Homepage</span>
            </label>

            <div>
              <div className="text-xs font-medium mb-2">Linked Destinations</div>
              <div className="flex flex-wrap gap-1.5">
                {destinations.map((d) => {
                  const active = selected.destinationIds.includes(d.id);
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() =>
                        updateSelected({
                          destinationIds: active
                            ? selected.destinationIds.filter((id) => id !== d.id)
                            : [...selected.destinationIds, d.id],
                        })
                      }
                      className={`px-3 py-1 rounded-full text-xs cursor-pointer ${
                        active
                          ? 'bg-[var(--color-forest)] text-white'
                          : 'bg-[var(--color-ivory)] text-[var(--color-charcoal)]'
                      }`}
                    >
                      {d.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1">Inclusions (1 per line)</label>
                <textarea
                  rows={4}
                  value={selected.inclusions.join('\n')}
                  onChange={(e) =>
                    updateSelected({
                      inclusions: e.target.value
                        .split('\n')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Exclusions (1 per line)</label>
                <textarea
                  rows={4}
                  value={selected.exclusions.join('\n')}
                  onChange={(e) =>
                    updateSelected({
                      exclusions: e.target.value
                        .split('\n')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs"
                />
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-stone-100">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[var(--color-forest)]">
                  Day-by-Day Itinerary ({selected.itinerary.length} days)
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateSelected({
                      itinerary: [
                        ...selected.itinerary,
                        {
                          dayNumber: selected.itinerary.length + 1,
                          title: '',
                          description: '',
                          overnightLocation: '',
                          meals: ['Breakfast', 'Dinner'],
                        },
                      ],
                    })
                  }
                  className="text-xs font-semibold text-[var(--color-forest)] hover:underline cursor-pointer"
                >
                  + Add Day
                </button>
              </div>
              {selected.itinerary.map((day, idx) => (
                <div key={idx} className="border border-stone-200 rounded-xl p-3 space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span>Day {idx + 1}</span>
                    <button
                      type="button"
                      onClick={() =>
                        updateSelected({
                          itinerary: selected.itinerary
                            .filter((_, i) => i !== idx)
                            .map((d, i) => ({ ...d, dayNumber: i + 1 })),
                        })
                      }
                      className="text-rose-600 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      placeholder="Day title"
                      value={day.title}
                      onChange={(e) =>
                        updateSelected({
                          itinerary: selected.itinerary.map((d, i) =>
                            i === idx ? { ...d, title: e.target.value } : d
                          ),
                        })
                      }
                      className="px-3 py-1.5 rounded-lg border border-stone-200 text-xs"
                    />
                    <input
                      placeholder="Overnight stay"
                      value={day.overnightLocation}
                      onChange={(e) =>
                        updateSelected({
                          itinerary: selected.itinerary.map((d, i) =>
                            i === idx ? { ...d, overnightLocation: e.target.value } : d
                          ),
                        })
                      }
                      className="px-3 py-1.5 rounded-lg border border-stone-200 text-xs"
                    />
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Day description"
                    value={day.description}
                    onChange={(e) =>
                      updateSelected({
                        itinerary: selected.itinerary.map((d, i) =>
                          i === idx ? { ...d, description: e.target.value } : d
                        ),
                      })
                    }
                    className="w-full px-3 py-1.5 rounded-lg border border-stone-200 text-xs"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
