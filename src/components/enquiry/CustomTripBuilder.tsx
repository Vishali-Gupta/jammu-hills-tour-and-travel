'use client';

import { useMemo, useState } from 'react';
import { EnquiryForm } from './EnquiryForm';
import { formatINR } from '../../utils/formatCurrency';

const PLANNER_DESTS: { name: string; perNight: number }[] = [
  { name: 'Srinagar', perNight: 2600 },
  { name: 'Gulmarg', perNight: 3400 },
  { name: 'Pahalgam', perNight: 2800 },
  { name: 'Sonamarg', perNight: 2900 },
  { name: 'Katra (Vaishno Devi)', perNight: 1900 },
  { name: 'Patnitop', perNight: 2300 },
];

export function CustomTripBuilder() {
  const [nightsMap, setNightsMap] = useState<Record<string, number>>({
    Srinagar: 2,
    Gulmarg: 1,
    Pahalgam: 2,
  });
  const [stayTier, setStayTier] = useState<'budget' | 'comfort' | 'luxury'>('comfort');
  const [vehicle, setVehicle] = useState<'sedan' | 'suv' | 'tempo'>('suv');

  const toggleDest = (name: string) => {
    setNightsMap((prev) => {
      const copy = { ...prev };
      if (copy[name]) delete copy[name];
      else copy[name] = 1;
      return copy;
    });
  };

  const adjustNights = (name: string, delta: number) => {
    setNightsMap((prev) => {
      const next = (prev[name] ?? 1) + delta;
      const copy = { ...prev };
      if (next <= 0) delete copy[name];
      else copy[name] = Math.min(next, 7);
      return copy;
    });
  };

  const summary = useMemo(() => {
    const entries = Object.entries(nightsMap);
    const totalNights = entries.reduce((sum, [, n]) => sum + n, 0);
    const mult = stayTier === 'budget' ? 0.8 : stayTier === 'luxury' ? 1.45 : 1;
    const cabRate = vehicle === 'sedan' ? 2400 : vehicle === 'tempo' ? 5500 : 3500;
    const stayTotal = entries.reduce((sum, [name, n]) => {
      const found = PLANNER_DESTS.find((d) => d.name === name);
      return sum + (found?.perNight ?? 2500) * n * mult;
    }, 0);
    const estPerAdult =
      totalNights > 0 ? Math.round((stayTotal + ((totalNights + 1) * cabRate) / 2) / 100) * 100 : 0;

    const routeString =
      entries.map(([name, n]) => `${name} (${n}N)`).join(' → ') || 'No destinations selected';

    const stayTierLabel =
      stayTier === 'budget'
        ? 'Budget 3★'
        : stayTier === 'luxury'
          ? '5★ Luxury'
          : 'Comfort + Houseboat';

    const vehicleLabel =
      vehicle === 'sedan' ? 'Sedan' : vehicle === 'tempo' ? 'Tempo 12S' : 'Innova SUV';

    return {
      totalNights,
      estPerAdult,
      routeString,
      customPlan:
        totalNights > 0
          ? {
              routeString,
              totalDays: totalNights + 1,
              totalNights,
              stayTierLabel,
              vehicleLabel,
              estimatedPerAdultINR: formatINR(estPerAdult),
            }
          : undefined,
    };
  }, [nightsMap, stayTier, vehicle]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-6 space-y-5">
        <div className="bg-white rounded-2xl border border-[var(--color-border)] p-6 shadow-card space-y-4">
          <h2 className="font-serif-display text-2xl font-bold text-[var(--color-forest)]">
            1. Pick Destinations &amp; Nights
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PLANNER_DESTS.map((dest) => {
              const n = nightsMap[dest.name] ?? 0;
              const active = n > 0;
              return (
                <div
                  key={dest.name}
                  className={`flex items-center justify-between p-3 rounded-xl border ${
                    active
                      ? 'border-[var(--color-forest)] bg-[var(--color-forest)]/5'
                      : 'border-stone-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleDest(dest.name)}
                    className="text-left flex-1 cursor-pointer"
                  >
                    <div className="text-xs font-bold text-[var(--color-charcoal)]">
                      {dest.name}
                    </div>
                    <div className="text-[11px] text-[var(--color-muted)]">
                      {active ? `${n} night${n > 1 ? 's' : ''}` : 'Click to add'}
                    </div>
                  </button>
                  {active && (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => adjustNights(dest.name, -1)}
                        className="w-6 h-6 rounded-full border border-stone-300 bg-white text-xs font-bold cursor-pointer"
                      >
                        -
                      </button>
                      <span className="text-xs font-bold w-4 text-center">{n}</span>
                      <button
                        type="button"
                        onClick={() => adjustNights(dest.name, 1)}
                        className="w-6 h-6 rounded-full bg-[var(--color-forest)] text-white text-xs font-bold cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[var(--color-border)] p-6 shadow-card space-y-4">
          <h2 className="font-serif-display text-2xl font-bold text-[var(--color-forest)]">
            2. Stay Tier &amp; Transport
          </h2>
          <div className="grid grid-cols-3 gap-2.5">
            {(
              [
                ['budget', 'Budget 3★'],
                ['comfort', 'Comfort + Boat'],
                ['luxury', '5★ Luxury'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setStayTier(val)}
                className={`py-2.5 px-3 rounded-xl border text-xs font-semibold cursor-pointer ${
                  stayTier === val
                    ? 'border-[var(--color-forest)] bg-[var(--color-forest)] text-white'
                    : 'border-stone-200 text-[var(--color-charcoal)]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {(
              [
                ['sedan', 'Sedan'],
                ['suv', 'Innova SUV'],
                ['tempo', 'Tempo 12S'],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => setVehicle(val)}
                className={`py-2.5 px-3 rounded-xl border text-xs font-semibold cursor-pointer ${
                  vehicle === val
                    ? 'border-[var(--color-forest)] bg-[var(--color-forest)] text-white'
                    : 'border-stone-200 text-[var(--color-charcoal)]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="bg-[var(--color-forest)] text-white rounded-2xl p-5">
            <div className="text-[11px] uppercase tracking-widest text-[var(--color-sand)] font-semibold">
              Indicative Custom Estimate
            </div>
            <div className="font-serif-display text-2xl font-bold mt-1">
              {summary.totalNights > 0
                ? `${summary.totalNights + 1} Days / ${summary.totalNights} Nights · ${formatINR(
                    summary.estPerAdult
                  )} / adult`
                : 'Select at least 1 destination'}
            </div>
            <div className="text-xs text-white/80 mt-1.5">{summary.routeString}</div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 bg-white rounded-2xl border border-[var(--color-border)] p-6 sm:p-8 shadow-card">
        <h2 className="font-serif-display text-2xl font-bold text-[var(--color-forest)] mb-1">
          Submit Your Custom Enquiry
        </h2>
        <p className="text-xs text-[var(--color-muted)] mb-5">
          Your custom route, stay tier, and transport plan will be formatted automatically and sent to WhatsApp.
        </p>
        <EnquiryForm defaultRegion="both" customPlan={summary.customPlan} />
      </div>
    </div>
  );
}
