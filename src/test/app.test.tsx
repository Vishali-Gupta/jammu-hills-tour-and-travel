import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import {
  getDestinationBySlug,
  getDestinations,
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
import { PackageCard } from '../components/package/PackageCard';
import { EnquiryForm } from '../components/enquiry/EnquiryForm';
import { HotelShowcase } from '../components/hotel/HotelShowcase';

describe('JSON Catalog & Utilities', () => {
  it('loads J&K regions, 10 destinations, and published packages from JSON', () => {
    expect(getRegions()).toHaveLength(2);
    expect(getDestinations()).toHaveLength(10);
    expect(getDestinationBySlug('srinagar')?.name).toBe('Srinagar');
    expect(getPublishedPackages({ region: 'jammu-region' }).length).toBeGreaterThanOrEqual(2);
    expect(getPackageBySlug('kashmir-valley-explorer')?.itinerary).toHaveLength(6);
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
      budget_range: '15000_30000',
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
        budget_range: '15000_30000',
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

describe('PackageCard & EnquiryForm Components', () => {
  it('renders PackageCard details cleanly', () => {
    render(
      <PackageCard
        slug="kashmir-valley-explorer"
        title="Kashmir Valley Explorer"
        summary="Srinagar, Gulmarg and Pahalgam"
        regionName="Kashmir Valley"
        durationDays={6}
        durationNights={5}
        startingPriceInr={18999}
        coverImageUrl="/images/destinations/srinagar.webp"
        category="family"
        isFeatured
      />
    );

    expect(screen.getByText('Kashmir Valley Explorer')).toBeInTheDocument();
    expect(screen.getByText('₹18,999')).toBeInTheDocument();
    expect(screen.getByText('6D / 5N')).toBeInTheDocument();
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

  it('renders HotelShowcase and switches gallery photos cleanly', () => {
    const hotel = getHotels()[0];
    render(<HotelShowcase hotel={hotel} />);

    expect(screen.getByText(hotel.name)).toBeInTheDocument();
    expect(screen.getByText(hotel.address)).toBeInTheDocument();

    const secondPhoto = hotel.photos[1];
    fireEvent.click(screen.getByRole('button', { name: `View ${secondPhoto.label}` }));
    expect(screen.getByText(secondPhoto.caption)).toBeInTheDocument();
  });
});
