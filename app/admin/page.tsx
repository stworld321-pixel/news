import type { Metadata } from 'next';
import AdminDashboardView from '@/components/AdminDashboardView';
import AdminLoginForm from '@/components/AdminLoginForm';
import { isAdminAuthenticated } from '@/lib/admin-auth';

export const metadata: Metadata = {
  title: 'Admin Dashboard | Media For News',
  description: 'Editorial CMS for managing English and Tamil articles, categories, and daily trend publishing.',
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return <AdminLoginForm />;
  }
  return <AdminDashboardView />;
}
