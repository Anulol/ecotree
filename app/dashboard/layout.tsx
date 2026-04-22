import { cookies } from 'next/headers';
import DashboardShell from '@/components/DashboardShell';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = cookies().get('ecotree_session')?.value;
  const accountType = cookies().get('ecotree_account_type')?.value;
  const isAuthenticated = Boolean(session);

  return (
    <DashboardShell
      accountType={accountType === 'donor' ? 'donor' : 'general'}
      isAuthenticated={isAuthenticated}
    >
      {children}
    </DashboardShell>
  );
}
