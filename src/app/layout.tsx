import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { siteConfig } from '../lib/siteConfig';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.brandName} — Curated Jammu & Kashmir Journeys`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    'Discover curated Jammu & Kashmir tour packages across Srinagar, Gulmarg, Pahalgam, Sonamarg, Katra Vaishno Devi, and Patnitop. Customize your itinerary and enquire directly on WhatsApp.',
  keywords: [
    'Jammu Kashmir tour packages',
    'Kashmir family packages',
    'Vaishno Devi Patnitop tour',
    'Srinagar Dal Lake houseboat',
    'Gulmarg honeymoon package',
    'Jammu Hills Tour and Travel',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: siteConfig.brandName,
    title: `${siteConfig.brandName} — Curated Jammu & Kashmir Journeys`,
    description:
      'Handcrafted Jammu & Kashmir tour packages, custom itineraries, and direct WhatsApp trip support.',
    images: [{ url: '/images/destinations/hero.webp', width: 1920, height: 1080 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.brandName} — Curated Jammu & Kashmir Journeys`,
    description:
      'Handcrafted Jammu & Kashmir tour packages, custom itineraries, and direct WhatsApp trip support.',
    images: ['/images/destinations/hero.webp'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-[var(--color-ivory)] text-[var(--color-charcoal)]"
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
