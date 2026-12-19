import type { Metadata } from 'next';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { CustomTripBuilder } from '../../components/enquiry/CustomTripBuilder';

export const metadata: Metadata = {
  title: 'Custom Jammu & Kashmir Trip Planner — Build Your Itinerary',
  description:
    'Pick your destinations (Srinagar, Gulmarg, Pahalgam, Sonamarg, Katra, Patnitop), nights, stay tier, and cab—get an instant estimate and send directly on WhatsApp.',
  alternates: {
    canonical: '/plan-your-trip',
  },
};

export default function PlanYourTripPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="space-y-2">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Plan Your Trip' }]} />
        <h1 className="font-serif-display text-4xl sm:text-5xl font-bold text-[var(--color-forest)]">
          Plan Your Jammu &amp; Kashmir Trip
        </h1>
        <p className="text-sm text-[var(--color-muted)] max-w-2xl">
          Customize your route below for an indicative estimate, then send your complete request straight to our team on WhatsApp.
        </p>
      </div>
      <CustomTripBuilder />
    </div>
  );
}
