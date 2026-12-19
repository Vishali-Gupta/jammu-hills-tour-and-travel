import { notFound } from 'next/navigation';
import { AdminPackageManager } from '../../components/admin/AdminPackageManager';
import { getAllPackagesForAdmin, getDestinations } from '../../lib/catalog';

export const dynamic = 'force-dynamic';

export default function AdminPage() {
  if (process.env.NODE_ENV !== 'development') {
    notFound();
  }

  const packages = getAllPackagesForAdmin();
  const destinations = getDestinations();

  return <AdminPackageManager initialPackages={packages} destinations={destinations} />;
}
