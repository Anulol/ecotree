'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Home,
  TreePine,
  ChevronLeft,
  ChevronRight,
  LogOut,
  LogIn,
  HandCoins,
} from 'lucide-react';

type MenuItem = {
  href: string;
  label: string;
  icon: any;
};

const menuItems: MenuItem[] = [
  { href: '/dashboard', label: 'Live Dashboard', icon: Home },
  { href: '/dashboard/trees', label: 'Trees', icon: TreePine },
];

export default function SideMenu({
  isOpen,
  setIsOpen,
  accountType,
  isAuthenticated,
}: {
  isOpen: boolean;
  setIsOpen: (v: boolean) => void;
  accountType: 'donor' | 'general';
  isAuthenticated: boolean;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      await fetch('/api/logout', { method: 'POST' });
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      router.push('/dashboard');
      router.refresh();
    }
  };

  const itemsToRender =
    accountType === 'donor'
      ? [
          { href: '/dashboard/donor', label: 'Donor Dashboard', icon: HandCoins },
          { href: '/dashboard/trees', label: 'My Trees', icon: TreePine },
        ]
      : menuItems;

  return (
    <motion.aside
      animate={{ width: isOpen ? 260 : 80 }}
      className="fixed left-0 top-0 z-50 h-full bg-[#0f172a] text-white shadow-2xl"
    >
      <div className="flex items-center justify-between border-b border-white/10 p-4">
        {isOpen && (
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xl font-bold tracking-tight text-white"
          >
            Eco Dashboard
          </motion.h2>
        )}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-xl p-2 transition hover:bg-white/10"
        >
          {isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
        </button>
      </div>

      <nav className="mt-6 px-2">
        <ul className="space-y-2">
          {itemsToRender.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <li key={item.href}>
                <Link href={item.href}>
                  <div
                    className={`group relative flex cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg'
                        : 'text-gray-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon size={20} />

                    {isOpen && <span className="text-sm font-medium">{item.label}</span>}

                    {!isOpen && (
                      <span className="absolute left-20 rounded bg-black px-2 py-1 text-xs text-white opacity-0 transition group-hover:opacity-100">
                        {item.label}
                      </span>
                    )}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="absolute bottom-4 w-full px-4">
        {isOpen ? (
          <div className="space-y-2">
            <div className="rounded-xl bg-white/10 p-3 text-xs text-gray-300">
              <p className="font-semibold text-white">EcoTree</p>
              <p className="text-gray-400">Track your impact</p>
            </div>
            {isAuthenticated ? (
              <button
                type="button"
                onClick={handleSignOut}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm font-medium text-white transition hover:bg-white/10"
              >
                <LogOut size={16} />
                Sign Out
              </button>
            ) : (
              <Link
                href="/login"
                className="flex w-full items-center justify-center rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Login
              </Link>
            )}
          </div>
        ) : (
          <>
            {isAuthenticated ? (
              <button
                type="button"
                onClick={handleSignOut}
                className="flex w-full justify-center rounded-lg border border-white/15 bg-white/5 py-2 text-white transition hover:bg-white/10"
                aria-label="Sign out"
                title="Sign out"
              >
                <LogOut size={16} />
              </button>
            ) : (
              <Link
                href="/login"
                className="flex w-full justify-center rounded-lg border border-white/15 bg-white/5 py-2 text-white transition hover:bg-white/10"
                aria-label="Login"
                title="Login"
              >
                <LogIn size={16} />
              </Link>
            )}
          </>
        )}
      </div>
    </motion.aside>
  );
}
