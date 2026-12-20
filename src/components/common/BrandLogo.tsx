import { siteConfig } from '../../lib/siteConfig';

/**
 * Heritage Seal brand emblem + wordmark for light Navbar and dark Footer.
 */
export function BrandLogo({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  const isDarkSurface = variant === 'dark';

  return (
    <div className="flex items-center gap-2.5">
      <img
        src="/images/logo.webp"
        alt="Jammu Hills Tour and Travel Logo"
        width={44}
        height={44}
        decoding="async"
        className="w-11 h-11 shrink-0 rounded-full object-cover shadow-xs"
      />

      <div>
        <div
          className={`font-serif-display text-sm sm:text-base font-bold tracking-wide leading-none ${
            isDarkSurface ? 'text-white' : 'text-[var(--color-forest)]'
          }`}
        >
          JAMMU HILLS TOUR &amp; TRAVEL
        </div>
        <div
          className={`text-[9px] tracking-[0.22em] uppercase mt-0.5 ${
            isDarkSurface ? 'text-[var(--color-sand)]' : 'text-[var(--color-sand-dark)]'
          }`}
        >
          {siteConfig.shortTagline}
        </div>
      </div>
    </div>
  );
}
