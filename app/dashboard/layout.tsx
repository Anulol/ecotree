'use client';

import { useState } from 'react';
import SideMenu from '@/components/SideMenu';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="min-h-screen bg-[var(--clr-dark-bg)]">
      <SideMenu isOpen={isOpen} setIsOpen={setIsOpen} />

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
