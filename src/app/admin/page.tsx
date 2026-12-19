import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AdminPackageManager } from '../../components/admin/AdminPackageManager';
import { getAllPackagesForAdmin, getDestinations } from '../../lib/catalog';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Catalog Editor',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  if (process.env.NODE_ENV !== 'development') {
    notFound();
  }

  const packages = getAllPackagesForAdmin();
  const destinations = getDestinations();

  return <AdminPackageManager initialPackages={packages} destinations={destinations} />;
}
