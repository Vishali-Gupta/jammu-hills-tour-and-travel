import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import {
  getAllPackagesForAdmin,
  getDestinationBySlug,
  getDestinations,
  getFeaturedPackages,
  getHotels,
  getPackageBySlug,
  getPublishedPackages,
  getRegions,
  getStays,
} from '../lib/catalog';
import { formatINR } from '../utils/formatCurrency';
import { toSlug } from '../utils/slug';
import {
  buildWhatsAppEnquiryUrl,
  enquirySchema,
  formatEnquiryWhatsAppMessage,
} from '../utils/whatsapp';
import { Badge } from '../components/common/Badge';
import { BrandLogo } from '../components/common/BrandLogo';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { EmptyState } from '../components/common/EmptyState';
import { WhatsAppIcon } from '../components/common/WhatsAppIcon';
import { DestinationCard } from '../components/destination/DestinationCard';
import { RegionSection } from '../components/destination/RegionSection';
import { TripSearchForm } from '../components/home/TripSearchForm';
import { HotelShowcase } from '../components/hotel/HotelShowcase';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { ItineraryAccordion } from '../components/package/ItineraryAccordion';
import { PackageCard } from '../components/package/PackageCard';
import { PackagesExplorer } from '../components/package/PackagesExplorer';
import { CustomTripBuilder } from '../components/enquiry/CustomTripBuilder';
import { EnquiryForm } from '../components/enquiry/EnquiryForm';
import { AdminPackageManager } from '../components/admin/AdminPackageManager';
import { GET as adminGet, POST as adminPost } from '../app/api/admin/packages/route';
import robots from '../app/robots';
import sitemap from '../app/sitemap';
import { metadata as layoutMeta } from '../app/layout';
import HomePage, { metadata as homeMeta } from '../app/page';
import PackagesPage, { metadata as packagesMeta } from '../app/packages/page';
import HotelsPage, { metadata as hotelsMeta } from '../app/hotels/page';
import ContactPage, { metadata as contactMeta } from '../app/contact/page';
import AboutPage from '../app/about/page';
import DestinationsPage from '../app/destinations/page';
import PlanYourTripPage from '../app/plan-your-trip/page';
import NotFoundPage from '../app/not-found';
import { metadata as adminMeta } from '../app/admin/page';
import PackageDetailPage, { generateMetadata as generatePackageMeta } from '../app/packages/[slug]/page';
import DestinationDetailPage, { generateMetadata as generateDestMeta } from '../app/destinations/[slug]/page';

const pushMock = vi.fn();

vi.mock('next/navigation', () => ({
  usePathname: () => '/packages',
  useRouter: () => ({ push: pushMock }),
  notFound: () => {
    throw new Error('NEXT_NOT_FOUND');
  },
}));

describe('JSON Catalog & Utilities', () => {
  it('loads J&K regions, 10 destinations, 6 distinct packages <= 15000, and 2 hotels from JSON', () => {
    expect(getRegions()).toHaveLength(2);
    expect(getDestinations()).toHaveLength(10);
    expect(getDestinationBySlug('srinagar')?.name).toBe('Srinagar');
    const published = getPublishedPackages();
    expect(published).toHaveLength(6);
    for (const pkg of published) {
      expect(pkg.startingPriceInr).not.toBeNull();
      expect(pkg.startingPriceInr!).toBeLessThanOrEqual(15000);
    }
    expect(getPublishedPackages({ region: 'jammu-region' }).length).toBeGreaterThanOrEqual(2);
    expect(getPackageBySlug('kashmir-valley-explorer')?.itinerary).toHaveLength(5);
    expect(getPackageBySlug('kashmir-valley-explorer')?.startingPriceInr).toBe(11999);
    expect(getPackageBySlug('vaishno-devi-patnitop')?.startingPriceInr).toBe(6000);
    expect(getPackageBySlug('vaishno-devi-patnitop')?.durationNights).toBe(3);
    expect(getPackageBySlug('katra-kashmir-amritsar-grand')?.startingPriceInr).toBe(13999);
    expect(getPackageBySlug('katra-kashmir-amritsar-grand')?.itinerary).toHaveLength(9);
    expect(getHotels()).toHaveLength(2);
    expect(getHotels()[0]?.photos).toHaveLength(6);
    expect(getHotels()[1]?.photos).toHaveLength(5);
    expect(getStays('katra-vaishno-devi').length).toBeGreaterThanOrEqual(4);
    expect(getStays('pahalgam').length).toBeGreaterThanOrEqual(3);
  });

  it('formats INR amounts and generates URL slugs cleanly', () => {
    expect(formatINR(18999)).toBe('₹18,999');
    expect(formatINR(null)).toBe('On Request');
    expect(toSlug('Vaishno Devi & Patnitop Tour!')).toBe('vaishno-devi-patnitop-tour');
  });
});

describe('Enquiry Schema & WhatsApp Formatter', () => {
  it('validates dates and formats custom package WhatsApp messages without Ref number', () => {
    const invalid = enquirySchema.safeParse({
      customer_name: 'Aarav Sharma',
      email: 'aarav@example.com',
      phone: '+91 98112 44120',
      travel_start_date: '2027-05-15',
      travel_end_date: '2027-05-10',
      adults: 2,
      children: 0,
      budget_range: 'under_15000',
      preferred_region: 'kashmir',
      message: '',
      consent: true,
    });
    expect(invalid.success).toBe(false);

    const msg = formatEnquiryWhatsAppMessage({
      customPlan: {
        routeString: 'Srinagar (2N) → Gulmarg (1N) → Pahalgam (2N)',
        totalDays: 6,
        totalNights: 5,
        stayTierLabel: 'Comfort + Houseboat',
        vehicleLabel: 'Innova SUV',
        estimatedPerAdultINR: '₹22,600',
      },
      values: {
        customer_name: 'Priya Sharma',
        phone: '+91 98111 22334',
        email: 'priya@example.com',
        travel_start_date: '2027-05-10',
        travel_end_date: '2027-05-15',
        adults: 2,
        children: 1,
        budget_range: 'under_15000',
        preferred_region: 'both',
        message: 'Dal Lake houseboat night 1',
      },
    });

    expect(msg).toContain('*New Custom Package Request — Jammu Hills Tour and Travel*');
    expect(msg).not.toContain('Ref:');
    expect(msg).toContain('Route: Srinagar (2N) → Gulmarg (1N) → Pahalgam (2N)');
    expect(msg).toContain('Stay Tier: Comfort + Houseboat');

    const url = buildWhatsAppEnquiryUrl('917006090130', {
      values: {
        customer_name: 'Priya Sharma',
        phone: '+91 98111 22334',
        email: 'priya@example.com',
        travel_start_date: '',
        travel_end_date: '',
        adults: 2,
        children: 0,
        budget_range: 'undecided',
        preferred_region: 'kashmir',
        message: '',
      },
    });
    expect(url.startsWith('https://wa.me/917006090130?text=')).toBe(true);
  });
});

describe('All UI Components', () => {
  it('renders Common components (Badge, BrandLogo, Breadcrumbs, EmptyState, WhatsAppIcon)', () => {
    render(
      <div>
        <Badge tone="forest">Featured</Badge>
        <BrandLogo variant="light" />
        <BrandLogo variant="dark" />
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Hotels' }]} />
        <EmptyState title="No matches" description="Try resetting filters" action={<button>Reset</button>} />
        <WhatsAppIcon />
      </div>
    );

    expect(screen.getByText('Featured')).toBeInTheDocument();
    expect(screen.getAllByAltText('Jammu Hills Tour and Travel Logo')).toHaveLength(2);
    expect(screen.getByText('No matches')).toBeInTheDocument();
    expect(screen.getByText('Reset')).toBeInTheDocument();
  });

  it('renders Navbar & Footer and toggles mobile navigation cleanly', () => {
    render(
      <div>
        <Navbar />
        <Footer />
      </div>
    );

    expect(screen.getAllByText('Hotels').length).toBeGreaterThanOrEqual(1);
    const toggle = screen.getByRole('button', { name: /Toggle menu/i });
    fireEvent.click(toggle);
    expect(screen.getAllByText('Custom Trip').length).toBeGreaterThanOrEqual(2);
  });

  it('renders DestinationCard and RegionSection cleanly', () => {
    const regions = getRegions();
    const kashmirDests = getDestinations('kashmir-valley').slice(0, 2);

    render(<RegionSection region={regions[0]} destinations={kashmirDests} />);
    expect(screen.getAllByText('Kashmir Valley').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText('Srinagar')).toBeInTheDocument();
    expect(screen.getByText('Gulmarg')).toBeInTheDocument();

    render(<DestinationCard destination={kashmirDests[0]} />);
    expect(screen.getAllByText('Srinagar').length).toBeGreaterThanOrEqual(2);
  });

  it('submits TripSearchForm with selected filters', () => {
    pushMock.mockClear();
    render(<TripSearchForm />);

    const selects = screen.getAllByRole('combobox');
    fireEvent.change(selects[0], { target: { value: 'jammu-region' } });
    fireEvent.change(selects[1], { target: { value: 'pilgrimage' } });
    fireEvent.change(selects[3], { target: { value: 'under-15k' } });
    fireEvent.click(screen.getByRole('button', { name: /Explore Packages/i }));

    expect(pushMock).toHaveBeenCalledWith(
      '/packages?region=jammu-region&category=pilgrimage&budget=under-15k'
    );
  });

  it('renders PackageCard, ItineraryAccordion, and PackagesExplorer filters & compare modal', () => {
    const packages = getPublishedPackages();
    render(
      <div>
        <PackageCard
          slug="kashmir-valley-explorer"
          title="Srinagar & Kashmir Valley Explorer"
          summary="Srinagar (3N) → Dal Lake Houseboat (1N)"
          regionName="Kashmir Valley"
          durationDays={5}
          durationNights={4}
          startingPriceInr={11999}
          coverImageUrl="/images/destinations/srinagar.webp"
          category="family"
          isFeatured
        />
        <ItineraryAccordion days={packages[0].itinerary} />
        <ItineraryAccordion days={[]} />
        <PackagesExplorer packages={packages} />
      </div>
    );

    expect(screen.getAllByText('₹11,999').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText(/Day 1:/)).toBeInTheDocument();
    expect(screen.getByText(/Detailed day-by-day plan/)).toBeInTheDocument();

    // Toggle day 1 closed & verify description disappears
    fireEvent.click(screen.getByRole('button', { name: /Day 1:/i }));
    expect(screen.queryByText(/Meet our local coordinator/)).not.toBeInTheDocument();

    // Filter PackagesExplorer by search query
    const searchInput = screen.getByPlaceholderText(/Srinagar, Gulmarg, Katra/i);
    fireEvent.change(searchInput, { target: { value: 'Amritsar' } });
    expect(screen.getByText(/Showing 1 curated itinerary/)).toBeInTheDocument();

    // Test Compare selection + modal
    fireEvent.change(searchInput, { target: { value: '' } });
    const compareBtns = screen.getAllByRole('button', { name: /\+ Compare/i });
    fireEvent.click(compareBtns[0]);
    fireEvent.click(compareBtns[1]);
    expect(screen.getByText('2 packages selected')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /^Compare$/i }));
    expect(screen.getByText('Compare Jammu & Kashmir Packages')).toBeInTheDocument();
  });

  it('renders HotelShowcase and switches gallery photos cleanly', () => {
    const hotel = getHotels()[0];
    render(<HotelShowcase hotel={hotel} />);

    expect(screen.getByText(hotel.name)).toBeInTheDocument();
    expect(screen.getByText(hotel.address)).toBeInTheDocument();

    const secondPhoto = hotel.photos[1];
    fireEvent.click(screen.getByRole('button', { name: `View ${secondPhoto.label}` }));
    expect(screen.getByText(secondPhoto.caption)).toBeInTheDocument();
  });

  it('renders CustomTripBuilder and dynamically updates estimate & WhatsApp summary', () => {
    render(<CustomTripBuilder />);
    expect(screen.getByText(/Srinagar \(2N\) → Gulmarg \(1N\) → Pahalgam \(2N\)/)).toBeInTheDocument();

    fireEvent.click(screen.getByText('Katra (Vaishno Devi)'));
    expect(screen.getByText(/Katra \(Vaishno Devi\) \(1N\)/)).toBeInTheDocument();
  });

  it('renders AdminPackageManager and creates a draft package cleanly', () => {
    render(
      <AdminPackageManager
        initialPackages={getAllPackagesForAdmin()}
        destinations={getDestinations()}
      />
    );
    const beforeCount = screen.getAllByText(/published|draft/i).length;
    fireEvent.click(screen.getByRole('button', { name: /New Package/i }));
    expect(screen.getAllByText(/New Kashmir Package/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/published|draft/i).length).toBeGreaterThan(beforeCount);
  });

  it('submits EnquiryForm and auto-opens formatted WhatsApp URL', async () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);

    render(<EnquiryForm packageTitle="Kashmir Valley Explorer" />);

    fireEvent.change(screen.getByPlaceholderText('Your full name'), {
      target: { value: 'Rohan Verma' },
    });
    fireEvent.change(screen.getByPlaceholderText('+91 98...'), {
      target: { value: '+91 98765 43210' },
    });
    fireEvent.change(screen.getByPlaceholderText('you@example.com'), {
      target: { value: 'rohan@example.com' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Send Enquiry on WhatsApp/i }));

    expect(await screen.findByText('Enquiry Ready to Send')).toBeInTheDocument();
    expect(openSpy).toHaveBeenCalledWith(
      expect.stringContaining('https://wa.me/917006090130?text='),
      '_blank',
      'noopener,noreferrer'
    );
    openSpy.mockRestore();
  });
});

describe('Multi-User Concurrency & Production Isolation', () => {
  it('handles 30 concurrent catalog queries without mutating shared data', async () => {
    const queries = Array.from({ length: 30 }, (_, idx) =>
      Promise.resolve().then(() => {
        if (idx % 3 === 0) return getFeaturedPackages();
        if (idx % 3 === 1) return getPublishedPackages({ region: 'jammu-region' });
        return getPublishedPackages({ budget: 'under-15k', q: 'kashmir' });
      })
    );

    const results = await Promise.all(queries);
    expect(results).toHaveLength(30);
    // Mutating one caller's returned array must not affect subsequent callers
    results[0].pop();
    expect(getFeaturedPackages().length).toBeGreaterThanOrEqual(4);
  });

  it('keeps concurrent customer EnquiryForm sessions completely isolated', async () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);

    render(
      <div>
        <div data-testid="user-a">
          <EnquiryForm packageTitle="Katra Vaishno Devi, Patnitop & Shiv Khori Package" />
        </div>
        <div data-testid="user-b">
          <EnquiryForm packageTitle="Katra, Kashmir Valley & Amritsar Grand Circuit" />
        </div>
      </div>
    );

    const names = screen.getAllByPlaceholderText('Your full name');
    const phones = screen.getAllByPlaceholderText('+91 98...');
    const emails = screen.getAllByPlaceholderText('you@example.com');
    const submitBtns = screen.getAllByRole('button', { name: /Send Enquiry on WhatsApp/i });

    fireEvent.change(names[0], { target: { value: 'Amit Kumar' } });
    fireEvent.change(phones[0], { target: { value: '+91 98111 00001' } });
    fireEvent.change(emails[0], { target: { value: 'amit@example.com' } });

    fireEvent.change(names[1], { target: { value: 'Neha Singh' } });
    fireEvent.change(phones[1], { target: { value: '+91 98222 00002' } });
    fireEvent.change(emails[1], { target: { value: 'neha@example.com' } });

    await Promise.all([
      Promise.resolve(fireEvent.click(submitBtns[0])),
      Promise.resolve(fireEvent.click(submitBtns[1])),
    ]);

    expect(await screen.findAllByText('Enquiry Ready to Send')).toHaveLength(2);
    expect(openSpy).toHaveBeenCalledTimes(2);
    const urlA = decodeURIComponent(String(openSpy.mock.calls[0][0]));
    const urlB = decodeURIComponent(String(openSpy.mock.calls[1][0]));
    expect(urlA).toContain('Amit Kumar');
    expect(urlA).not.toContain('Neha Singh');
    expect(urlB).toContain('Neha Singh');
    expect(urlB).not.toContain('Amit Kumar');

    openSpy.mockRestore();
  });

  it('blocks /api/admin/packages GET and POST when not in local development mode', async () => {
    const getRes = await adminGet();
    expect(getRes.status).toBe(404);

    const postRes = await adminPost(
      new Request('https://jammuhillstour.in/api/admin/packages', {
        method: 'POST',
        body: JSON.stringify([]),
      })
    );
    expect(postRes.status).toBe(403);
  });
});

describe('SEO Metadata, Robots & Sitemap', () => {
  it('generates valid robots.txt rules and 23-URL sitemap.xml', () => {
    const r = robots();
    expect(r.sitemap).toBe('https://jammuhillstour.in/sitemap.xml');

    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toHaveLength(23);
    expect(urls).toContain('https://jammuhillstour.in/');
    expect(urls).toContain('https://jammuhillstour.in/hotels');
    expect(urls).toContain('https://jammuhillstour.in/packages/katra-kashmir-amritsar-grand');
    expect(urls).toContain('https://jammuhillstour.in/destinations/katra-vaishno-devi');
    expect(urls.some((u) => u.includes('/admin'))).toBe(false);
  });

  it('provides canonicals, descriptions, and noindex on admin across routes', async () => {
    expect(layoutMeta.metadataBase?.toString()).toBe('https://jammuhillstour.in/');
    expect(layoutMeta.icons).toMatchObject({
      icon: expect.arrayContaining([
        expect.objectContaining({ url: '/icon-48x48.png', sizes: '48x48', type: 'image/png' }),
        expect.objectContaining({ url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' }),
      ]),
    });
    expect(homeMeta.alternates?.canonical).toBe('/');
    expect(packagesMeta.alternates?.canonical).toBe('/packages');
    expect(hotelsMeta.alternates?.canonical).toBe('/hotels');
    expect(contactMeta.alternates?.canonical).toBe('/contact');
    expect(adminMeta.robots).toEqual({ index: false, follow: false });

    const pkgMeta = await generatePackageMeta({
      params: Promise.resolve({ slug: 'katra-kashmir-amritsar-grand' }),
    });
    expect(pkgMeta.alternates?.canonical).toBe('/packages/katra-kashmir-amritsar-grand');
    expect(pkgMeta.description).toContain('₹13,999');

    const destMeta = await generateDestMeta({
      params: Promise.resolve({ slug: 'katra-vaishno-devi' }),
    });
    expect(destMeta.alternates?.canonical).toBe('/destinations/katra-vaishno-devi');

    // Verify public icon/logo assets exist on disk and static public/robots.txt is absent
    const publicDir = path.join(process.cwd(), 'public');
    expect(fs.existsSync(path.join(publicDir, 'icon-48x48.png'))).toBe(true);
    expect(fs.existsSync(path.join(publicDir, 'icon-192x192.png'))).toBe(true);
    expect(fs.existsSync(path.join(publicDir, 'apple-touch-icon.png'))).toBe(true);
    expect(fs.existsSync(path.join(publicDir, 'images', 'logo.webp'))).toBe(true);
    expect(fs.existsSync(path.join(publicDir, 'favicon.svg'))).toBe(true);
    expect(fs.existsSync(path.join(publicDir, 'robots.txt'))).toBe(false);
  });
});

describe('Edge Cases & Full Page Rendering', () => {
  it('shows EnquiryForm validation errors cleanly when submitted empty', async () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
    render(<EnquiryForm />);

    fireEvent.click(screen.getByRole('button', { name: /Send Enquiry on WhatsApp/i }));
    expect(await screen.findByText(/Please enter your full name/i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a valid email address/i)).toBeInTheDocument();
    expect(openSpy).not.toHaveBeenCalled();
    openSpy.mockRestore();
  });

  it('handles PackagesExplorer empty state reset, compare close, and CustomTripBuilder pricing tiers', () => {
    const packages = getPublishedPackages();
    render(
      <div>
        <PackagesExplorer packages={packages} />
        <CustomTripBuilder />
      </div>
    );

    // Trigger empty state via 30k+ budget filter then reset cleanly
    fireEvent.click(screen.getByRole('button', { name: '₹30,000+' }));
    expect(screen.getByText('No packages match these filters')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Clear All Filters' }));
    expect(screen.getByText(/Showing 6 curated itineraries/)).toBeInTheDocument();

    // Open & close compare modal
    const compareBtns = screen.getAllByRole('button', { name: /\+ Compare/i });
    fireEvent.click(compareBtns[0]);
    fireEvent.click(screen.getByRole('button', { name: /^Compare$/i }));
    expect(screen.getByText('Compare Jammu & Kashmir Packages')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Close comparison/i }));
    expect(screen.queryByText('Compare Jammu & Kashmir Packages')).not.toBeInTheDocument();

    // CustomTripBuilder tier, vehicle, and + night controls
    fireEvent.click(screen.getByRole('button', { name: '5★ Luxury' }));
    fireEvent.click(screen.getByRole('button', { name: 'Tempo 12S' }));
    const plusBtns = screen.getAllByRole('button', { name: '+' });
    fireEvent.click(plusBtns[0]);
    expect(screen.getByText(/7 Days \/ 6 Nights/)).toBeInTheDocument();
  });

  it('renders both featured hotels and validates WhatsApp links', () => {
    const hotels = getHotels();
    render(
      <div>
        {hotels.map((h) => (
          <HotelShowcase key={h.id} hotel={h} />
        ))}
      </div>
    );

    expect(screen.getByText('Hotel Shree Shivay Residency')).toBeInTheDocument();
    expect(screen.getByText('Kashmir Valley Pinewood Retreat')).toBeInTheDocument();
    const waLinks = screen.getAllByRole('link', { name: /Enquire for Stay/i });
    expect(waLinks).toHaveLength(2);
    for (const link of waLinks) {
      expect(link.getAttribute('href')).toContain('https://wa.me/917006090130?text=');
    }
  });

  it('renders all App Router pages and triggers notFound() on invalid slugs', async () => {
    const pagesUi = (
      <div>
        <HomePage />
        <HotelsPage />
        <ContactPage />
        <AboutPage />
        <DestinationsPage />
        <PlanYourTripPage />
        <NotFoundPage />
        {await PackagesPage({ searchParams: Promise.resolve({ region: 'jammu-region' }) })}
        {await PackageDetailPage({
          params: Promise.resolve({ slug: 'katra-kashmir-amritsar-grand' }),
        })}
        {await DestinationDetailPage({
          params: Promise.resolve({ slug: 'katra-vaishno-devi' }),
        })}
      </div>
    );

    render(pagesUi);

    expect(screen.getAllByText(/Jammuhillstour@gmail\.com/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/\+91 95967 87130/).length).toBeGreaterThanOrEqual(1);
    expect(
      screen.getAllByText(/Railway Road, Chowk, near Jij, Katra, Jammu and Kashmir 182301/).length
    ).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Golden Temple/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/This mountain path doesn't exist/i)).toBeInTheDocument();

    await expect(
      PackageDetailPage({ params: Promise.resolve({ slug: 'non-existent-slug' }) })
    ).rejects.toThrow('NEXT_NOT_FOUND');

    await expect(
      DestinationDetailPage({ params: Promise.resolve({ slug: 'non-existent-dest' }) })
    ).rejects.toThrow('NEXT_NOT_FOUND');
  });
});
