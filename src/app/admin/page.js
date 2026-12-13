import AdminClient from './AdminClient';
import { isAdminAuthenticated, isUsingDefaultCredentials } from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Admin Console',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  return (
    <AdminClient
      initialAuthenticated={authenticated}
      usingDefaultCredentials={isUsingDefaultCredentials()}
    />
  );
}
