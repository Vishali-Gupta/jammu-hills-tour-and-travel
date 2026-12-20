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
    'travel packages Jammu',
    'Jammu tour packages',
    'Kashmir family packages',
    'Vaishno Devi Patnitop Shiv Khori tour',
    'Katra Kashmir Amritsar tour package',
    'Srinagar Dal Lake houseboat',
    'Gulmarg honeymoon package',
    'Hotel Shree Shivay Residency Katra',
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
    icon: [
      { url: '/icon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/icon-48x48.png',
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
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
