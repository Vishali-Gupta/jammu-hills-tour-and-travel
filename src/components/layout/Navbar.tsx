'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Mountain, Phone, X } from 'lucide-react';
import { siteConfig } from '../../lib/siteConfig';

const NAV_LINKS = [
  { href: '/destinations', label: 'Destinations' },
  { href: '/packages', label: 'Packages' },
  { href: '/hotels', label: 'Hotels' },
  { href: '/plan-your-trip', label: 'Custom Trip' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 px-4 sm:px-6 pt-3 pb-2">
      <div className="max-w-7xl mx-auto bg-white/95 backdrop-blur rounded-full border border-[var(--color-border)] shadow-nav px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-full bg-[var(--color-forest)] text-[var(--color-sand)] flex items-center justify-center shrink-0">
            <Mountain className="w-4 h-4" />
          </span>
          <div>
            <div className="font-serif-display text-sm sm:text-base font-bold tracking-wide text-[var(--color-forest)] leading-none">
              JAMMU HILLS TOUR &amp; TRAVEL
            </div>
            <div className="text-[9px] tracking-[0.22em] uppercase text-[var(--color-sand-dark)] mt-0.5">
              {siteConfig.shortTagline}
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition ${
                  active
                    ? 'text-[var(--color-forest)] font-semibold'
                    : 'text-[var(--color-charcoal)] hover:text-[var(--color-forest)]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a
            href={`tel:+${siteConfig.whatsappNumber}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-charcoal)] hover:text-[var(--color-forest)]"
          >
            <Phone className="w-3.5 h-3.5 text-[var(--color-forest)]" />
            <span>{siteConfig.phoneDisplay}</span>
          </a>
          <Link
            href="/plan-your-trip"
            className="bg-[var(--color-forest)] hover:bg-[var(--color-forest-dark)] text-white px-5 py-2 rounded-full text-xs font-semibold transition"
          >
            Plan Your Trip
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
          className="md:hidden p-2 rounded-full text-[var(--color-forest)] hover:bg-[var(--color-ivory)] cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden max-w-7xl mx-auto mt-2 bg-white rounded-2xl border border-[var(--color-border)] shadow-card p-4 space-y-2">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                  active
                    ? 'bg-[var(--color-forest)] text-white'
                    : 'text-[var(--color-charcoal)] hover:bg-[var(--color-ivory)]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/plan-your-trip"
            onClick={() => setMobileOpen(false)}
            className="block text-center bg-[var(--color-forest)] text-white py-2.5 rounded-full text-sm font-semibold mt-2"
          >
            Plan Your Trip
          </Link>
        </div>
      )}
    </header>
  );
}
