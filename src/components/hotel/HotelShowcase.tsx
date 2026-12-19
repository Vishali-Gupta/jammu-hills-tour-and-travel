'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, MapPin } from 'lucide-react';
import { Badge } from '../common/Badge';
import { WhatsAppIcon } from '../common/WhatsAppIcon';
import { siteConfig } from '../../lib/siteConfig';
import type { Hotel } from '../../types/travel';

/**
 * Interactive partner hotel showcase with photo switcher and WhatsApp room enquiry CTA.
 */
export function HotelShowcase({ hotel }: { hotel: Hotel }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePhoto = hotel.photos[activeIndex] ?? hotel.photos[0];

  const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${siteConfig.brandName} team, I would like to check room availability & package rates for ${hotel.name} (${hotel.address}).`
  )}`;

  return (
    <article className="bg-white rounded-3xl border border-[var(--color-border)] shadow-card overflow-hidden grid grid-cols-1 lg:grid-cols-12">
      {/* GALLERY */}
      <div className="lg:col-span-7 p-4 sm:p-6 bg-[var(--color-ivory)]/60 flex flex-col gap-3">
        {activePhoto && (
          <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden bg-[var(--color-forest)]">
            <img
              src={activePhoto.imageUrl}
              alt={`${hotel.name} — ${activePhoto.label}`}
              decoding="async"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4 text-white">
              <div className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-sand)] font-semibold">
                {activePhoto.label} ({activeIndex + 1} / {hotel.photos.length})
              </div>
              <p className="text-xs sm:text-sm text-white/90 mt-0.5">{activePhoto.caption}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {hotel.photos.map((photo, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View ${photo.label}`}
                className={`group relative rounded-xl overflow-hidden border-2 transition cursor-pointer text-left ${
                  isSelected
                    ? 'border-[var(--color-forest)] ring-2 ring-[var(--color-forest)]/20'
                    : 'border-transparent hover:border-[var(--color-sand)]'
                }`}
              >
                <img
                  src={photo.imageUrl}
                  alt={photo.label}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-16 sm:h-20 object-cover group-hover:scale-105 transition duration-300"
                />
                <span className="block text-[10px] font-medium truncate px-1.5 py-1 bg-white text-[var(--color-charcoal)]">
                  {photo.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* DETAILS */}
      <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {hotel.isFeatured && (
              <Badge tone="forest" className="!bg-[var(--color-forest)] !text-[var(--color-sand)]">
                ★ Verified Partner Stay
              </Badge>
            )}
            <Badge tone="neutral">{hotel.category}</Badge>
          </div>

          <div>
            <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[var(--color-forest)]">
              {hotel.name}
            </h3>
            <p className="text-xs font-medium text-[var(--color-sand-dark)] mt-1">
              {hotel.tagline}
            </p>
          </div>

          <div className="flex items-start gap-2 text-xs text-[var(--color-charcoal)] bg-[var(--color-ivory)] px-3.5 py-2.5 rounded-xl">
            <MapPin className="w-4 h-4 text-[var(--color-forest)] shrink-0 mt-0.5" />
            <span>{hotel.address}</span>
          </div>

          <p className="text-xs sm:text-sm text-[var(--color-muted)] leading-relaxed">
            {hotel.description}
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            {hotel.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs text-[var(--color-charcoal)]">
                <Check className="w-3.5 h-3.5 text-[var(--color-forest)] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-stone-100">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-[var(--color-whatsapp)] hover:brightness-95 text-white px-5 py-3 rounded-full text-xs font-semibold transition"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Enquire for Stay</span>
          </a>
          <Link
            href={`/destinations/${hotel.destinationSlug}`}
            className="inline-flex items-center gap-1.5 border border-[var(--color-forest)] text-[var(--color-forest)] hover:bg-[var(--color-forest)] hover:text-white px-5 py-3 rounded-full text-xs font-semibold transition"
          >
            <span>Explore {hotel.location.split('·')[0].trim()}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
