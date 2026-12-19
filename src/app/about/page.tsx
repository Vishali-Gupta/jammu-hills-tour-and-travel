import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { siteConfig } from '../../lib/siteConfig';

export const metadata: Metadata = {
  title: 'About Us — Local Jammu & Kashmir Travel Specialists',
  description:
    'Learn about Jammu Hills Tour and Travel — our Srinagar & Katra operations desks, verified Dal Lake houseboats, and transparent Kashmir & Vaishno Devi packages.',
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About Us' }]} />
      <div className="bg-white rounded-2xl border border-[var(--color-border)] p-7 sm:p-10 shadow-card space-y-5">
        <span className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-sand-dark)] font-semibold">
          Our Story
        </span>
        <h1 className="font-serif-display text-4xl font-bold text-[var(--color-forest)]">
          Dedicated to Jammu &amp; Kashmir Hospitality
        </h1>
        <p className="text-sm sm:text-base text-[var(--color-muted)] leading-relaxed">
          {siteConfig.brandName} was built with a single focus: designing transparent, unhurried journeys exclusively across Jammu &amp; Kashmir. With local operations desks in both Srinagar and Katra, our team personally inspects Dal Lake houseboats, coordinates hill-experienced drivers, and supports families through every season—from spring tulips to winter snowfalls.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-stone-100 text-center">
          <div className="bg-[var(--color-ivory)] rounded-xl p-4">
            <div className="font-serif-display text-2xl font-bold text-[var(--color-forest)]">10+</div>
            <div className="text-xs text-[var(--color-muted)] mt-1">J&amp;K Destinations</div>
          </div>
          <div className="bg-[var(--color-ivory)] rounded-xl p-4">
            <div className="font-serif-display text-2xl font-bold text-[var(--color-forest)]">24×7</div>
            <div className="text-xs text-[var(--color-muted)] mt-1">WhatsApp Support</div>
          </div>
          <div className="bg-[var(--color-ivory)] rounded-xl p-4">
            <div className="font-serif-display text-2xl font-bold text-[var(--color-forest)]">100%</div>
            <div className="text-xs text-[var(--color-muted)] mt-1">Transparent Quotes</div>
          </div>
        </div>
        <div className="pt-2">
          <Link
            href="/packages"
            className="inline-block bg-[var(--color-forest)] text-white px-6 py-3 rounded-full text-xs font-semibold"
          >
            Explore Curated Packages →
          </Link>
        </div>
      </div>
    </div>
  );
}
