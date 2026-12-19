'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function TripSearchForm() {
  const router = useRouter();
  const [region, setRegion] = useState('all');
  const [category, setCategory] = useState('all');
  const [duration, setDuration] = useState('all');
  const [budget, setBudget] = useState('all');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (region !== 'all') params.set('region', region);
    if (category !== 'all') params.set('category', category);
    if (duration !== 'all') params.set('duration', duration);
    if (budget !== 'all') params.set('budget', budget);
    const qs = params.toString();
    router.push(qs ? `/packages?${qs}` : '/packages');
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-5xl mx-auto -mt-10 relative z-20 px-2 sm:px-4">
      <div className="bg-white rounded-2xl border border-[var(--color-border)] shadow-card p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
        <div>
          <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-semibold mb-1">
            Region
          </label>
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-xs font-medium bg-[var(--color-ivory)]/40"
          >
            <option value="all">All Jammu &amp; Kashmir</option>
            <option value="kashmir-valley">Kashmir Valley</option>
            <option value="jammu-region">Jammu Region</option>
          </select>
        </div>

        <div>
          <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-semibold mb-1">
            Travel Type
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-xs font-medium bg-[var(--color-ivory)]/40"
          >
            <option value="all">Any Experience</option>
            <option value="family">Family Trip</option>
            <option value="honeymoon">Honeymoon</option>
            <option value="pilgrimage">Vaishno Devi / Pilgrimage</option>
            <option value="combined">Combined Jammu + Kashmir</option>
            <option value="adventure">Snow &amp; Adventure</option>
            <option value="luxury">Luxury</option>
          </select>
        </div>

        <div>
          <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-semibold mb-1">
            Duration
          </label>
          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-xs font-medium bg-[var(--color-ivory)]/40"
          >
            <option value="all">Any Duration</option>
            <option value="1-3">1–3 Days</option>
            <option value="4-6">4–6 Days</option>
            <option value="7+">7+ Days</option>
          </select>
        </div>

        <div>
          <label className="block text-[10px] uppercase tracking-wider text-stone-400 font-semibold mb-1">
            Budget / Person
          </label>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-xs font-medium bg-[var(--color-ivory)]/40"
          >
            <option value="all">Any Budget</option>
            <option value="under-15k">Under ₹15,000</option>
            <option value="15k-30k">₹15,000 – ₹30,000</option>
            <option value="30k-plus">₹30,000+</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-[var(--color-forest)] hover:bg-[var(--color-forest-dark)] text-white py-2.5 px-4 rounded-xl text-xs font-semibold transition cursor-pointer"
        >
          Explore Packages →
        </button>
      </div>
    </form>
  );
}
