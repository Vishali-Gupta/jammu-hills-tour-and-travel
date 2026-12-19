import Link from 'next/link';
import { WhatsAppIcon } from '../common/WhatsAppIcon';
import { siteConfig } from '../../lib/siteConfig';

export function Footer() {
  const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${siteConfig.brandName} team, I would like to enquire about a Jammu & Kashmir trip.`
  )}`;

  return (
    <footer className="bg-[var(--color-forest-dark)] text-[var(--color-ivory)] mt-16 pt-12 pb-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-white/15">
          <div>
            <div className="font-serif-display text-xl font-bold text-white">
              JAMMU HILLS TOUR &amp; TRAVEL
            </div>
            <p className="text-xs text-white/75 mt-2.5 leading-relaxed">
              Dedicated Jammu &amp; Kashmir travel planners with local ground coordinators in Srinagar, Katra, and Jammu.
            </p>
            <p className="text-xs text-[var(--color-sand)] mt-3">{siteConfig.offices}</p>
          </div>

          <div>
            <div className="text-[11px] uppercase tracking-widest text-[var(--color-sand)] font-semibold mb-3">
              Kashmir Valley
            </div>
            <ul className="space-y-2 text-xs text-white/80">
              <li><Link href="/destinations/srinagar" className="hover:text-white">Srinagar &amp; Dal Lake</Link></li>
              <li><Link href="/destinations/gulmarg" className="hover:text-white">Gulmarg &amp; Gondola</Link></li>
              <li><Link href="/destinations/pahalgam" className="hover:text-white">Pahalgam Valley</Link></li>
              <li><Link href="/destinations/sonamarg" className="hover:text-white">Sonamarg Glacier</Link></li>
              <li><Link href="/destinations/doodhpathri" className="hover:text-white">Doodhpathri &amp; Yusmarg</Link></li>
            </ul>
          </div>

          <div>
            <div className="text-[11px] uppercase tracking-widest text-[var(--color-sand)] font-semibold mb-3">
              Jammu &amp; Packages
            </div>
            <ul className="space-y-2 text-xs text-white/80">
              <li><Link href="/destinations/katra-vaishno-devi" className="hover:text-white">Katra / Vaishno Devi</Link></li>
              <li><Link href="/destinations/patnitop" className="hover:text-white">Patnitop Hill Retreat</Link></li>
              <li><Link href="/packages?category=family" className="hover:text-white">Family Packages</Link></li>
              <li><Link href="/packages?category=honeymoon" className="hover:text-white">Honeymoon Packages</Link></li>
              <li><Link href="/packages?category=pilgrimage" className="hover:text-white">Vaishno Devi Yatra</Link></li>
            </ul>
          </div>

          <div>
            <div className="text-[11px] uppercase tracking-widest text-[var(--color-sand)] font-semibold mb-3">
              Plan &amp; Support
            </div>
            <ul className="space-y-2 text-xs text-white/80">
              <li><Link href="/hotels" className="hover:text-white">Partner Hotels &amp; Stays</Link></li>
              <li><Link href="/plan-your-trip" className="hover:text-white">Build Custom Package</Link></li>
              <li><Link href="/about" className="hover:text-white">About &amp; Local Team</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact &amp; FAQs</Link></li>
            </ul>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 bg-[var(--color-whatsapp)] text-white px-4 py-2 rounded-full text-xs font-semibold hover:brightness-95 transition"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-white/60">
          <span>© 2026 {siteConfig.brandName}. Curated Journeys Across Jammu &amp; Kashmir.</span>
          <span>All sample prices are indicative · Subject to season &amp; occupancy · Excl. GST</span>
        </div>
      </div>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-30 w-14 h-14 rounded-full bg-[#25D366] shadow-xl flex items-center justify-center hover:scale-105 transition"
      >
        <WhatsAppIcon className="w-10 h-10" />
      </a>
    </footer>
  );
}
