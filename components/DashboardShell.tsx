'use client';

import { useState } from 'react';
import SideMenu from '@/components/SideMenu';

export default function DashboardShell({
  accountType,
  isAuthenticated,
  children,
}: {
  accountType: 'donor' | 'general';
  isAuthenticated: boolean;
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="min-h-screen bg-[var(--clr-dark-bg)]">
      <SideMenu
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        accountType={accountType}
        isAuthenticated={isAuthenticated}
      />

      <main
        className={`
          transition-all duration-300
          ${isOpen ? 'pl-64' : 'pl-16'}
        `}
      >
        {children}
      </main>
    </div>
  );
}
