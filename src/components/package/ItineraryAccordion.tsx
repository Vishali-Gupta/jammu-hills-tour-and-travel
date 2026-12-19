'use client';

import { useState } from 'react';
import { BedDouble, ChevronDown, Utensils } from 'lucide-react';
import type { ItineraryDay } from '../../types/travel';

export function ItineraryAccordion({ days }: { days: ItineraryDay[] }) {
  const [openDays, setOpenDays] = useState<number[]>(() => days.map((d) => d.dayNumber));

  const toggleDay = (dayNum: number) => {
    setOpenDays((prev) =>
      prev.includes(dayNum) ? prev.filter((n) => n !== dayNum) : [...prev, dayNum]
    );
  };

  if (days.length === 0) {
    return (
      <p className="text-sm text-[var(--color-muted)]">
        Detailed day-by-day plan will be customized and shared directly on WhatsApp with your quotation.
      </p>
    );
  }

  return (
    <div className="relative pl-6 space-y-4 before:content-[''] before:absolute before:left-[13px] before:top-3 before:bottom-3 before:w-[2px] before:bg-[var(--color-sand)]">
      {days.map((day) => {
        const isOpen = openDays.includes(day.dayNumber);
        return (
          <div key={day.dayNumber} className="relative">
            <div className="absolute -left-6 top-3 w-7 h-7 rounded-full bg-[var(--color-forest)] text-white text-xs font-bold flex items-center justify-center shadow">
              {day.dayNumber}
            </div>
            <div className="bg-white rounded-2xl border border-[var(--color-border)] ml-2 overflow-hidden shadow-xs">
              <button
                type="button"
                onClick={() => toggleDay(day.dayNumber)}
                className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 cursor-pointer hover:bg-[var(--color-ivory)]/40 transition"
              >
                <span className="font-semibold text-sm sm:text-base text-[var(--color-charcoal)]">
                  Day {day.dayNumber}: {day.title}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[var(--color-forest)] shrink-0 transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-4 pt-1 border-t border-stone-100 space-y-3">
                  <p className="text-xs sm:text-sm text-[var(--color-muted)] leading-relaxed">
                    {day.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {day.meals.length > 0 && (
                      <span className="inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800">
                        <Utensils className="w-3 h-3" />
                        {day.meals.join(', ')}
                      </span>
                    )}
                    {day.overnightLocation && (
                      <span className="inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full bg-amber-50 text-amber-900">
                        <BedDouble className="w-3 h-3" />
                        {day.overnightLocation}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
