import type { Metadata } from 'next';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { EnquiryForm } from '../../components/enquiry/EnquiryForm';
import { siteConfig } from '../../lib/siteConfig';

export const metadata: Metadata = {
  title: 'Contact Us — Jammu & Kashmir Trip Support',
  description:
    'Contact Jammu Hills Tour and Travel on WhatsApp (+91 70060 90130) or call +91 95967 87130 / Jammuhillstour@gmail.com for Kashmir, Katra & Patnitop packages.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact Us' }]} />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-5">
          <h1 className="font-serif-display text-4xl font-bold text-[var(--color-forest)]">
            Speak With Our Local Team
          </h1>
          <p className="text-sm text-[var(--color-muted)] leading-relaxed">
            Have questions about snowfall roads, Gulmarg Gondola tickets, Dal Lake houseboats, or Vaishno Devi helicopter slots? Reach out directly on WhatsApp.
          </p>

          <div className="bg-white rounded-2xl border border-[var(--color-border)] p-6 space-y-4 shadow-card text-sm">
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[var(--color-forest)] mt-1" />
              <div>
                <div className="font-semibold">Phone &amp; WhatsApp</div>
                <ul className="text-xs text-[var(--color-muted)] space-y-1 mt-0.5">
                  {siteConfig.phones.map((phone) => (
                    <li key={phone.display}>
                      <a href={phone.href} className="font-medium text-[var(--color-forest)] hover:underline">
                        {phone.display}
                      </a>{' '}
                      <span>({phone.label})</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[var(--color-forest)] mt-1" />
              <div>
                <div className="font-semibold">Email</div>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-xs text-[var(--color-forest)] hover:underline"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[var(--color-forest)] mt-1" />
              <div>
                <div className="font-semibold">Regional Desks</div>
                <ul className="text-xs text-[var(--color-muted)] space-y-1 mt-0.5">
                  {siteConfig.desks.map((desk) => (
                    <li key={desk}>{desk}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl border border-[var(--color-border)] p-6 sm:p-8 shadow-card">
          <h2 className="font-serif-display text-2xl font-bold text-[var(--color-forest)] mb-4">
            Send a Message on WhatsApp
          </h2>
          <EnquiryForm />
        </div>
      </div>
    </div>
  );
}
