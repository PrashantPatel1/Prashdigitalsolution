'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '../lib/auth-context';

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    setMenuOpen(false);
    await signOut();
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-xl font-bold text-amber-300">
              PRASH DIGITAL SOLUTIONS
            </Link>
            <Link href="/" className="hidden text-sm font-medium text-slate-300 hover:text-amber-300 md:inline-flex">
              Home
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link href="/#services" className="text-slate-300 hover:text-amber-300 transition-colors">
              Services
            </Link>
            <Link href="/#about" className="text-slate-300 hover:text-amber-300 transition-colors">
              About
            </Link>
            <Link href="/#contact" className="text-slate-300 hover:text-amber-300 transition-colors">
              Contact
            </Link>

            {user ? (
              <div className="flex items-center space-x-4">
                <Link href="/dashboard" className="text-slate-300 hover:text-amber-300 transition-colors">
                  Dashboard
                </Link>
                <span className="text-slate-300 text-sm">
                  Welcome, {user.email?.split('@')[0]}
                </span>
                <button
                  onClick={handleSignOut}
                  className="inline-flex items-center justify-center rounded-full border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:text-white"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  href="/signin"
                  className="inline-flex items-center justify-center rounded-full border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:text-white"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className="inline-flex items-center justify-center rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-amber-300"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen((current) => !current)}
              className="text-slate-300 hover:text-amber-300"
              aria-label="Toggle menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-800 bg-slate-950/95 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-4 sm:px-10 lg:px-12">
            <Link href="/" className="block rounded-xl px-4 py-3 text-slate-200 hover:bg-slate-900 hover:text-amber-300" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
            <Link href="/#services" className="block rounded-xl px-4 py-3 text-slate-200 hover:bg-slate-900 hover:text-amber-300" onClick={() => setMenuOpen(false)}>
              Services
            </Link>
            <Link href="/#about" className="block rounded-xl px-4 py-3 text-slate-200 hover:bg-slate-900 hover:text-amber-300" onClick={() => setMenuOpen(false)}>
              About
            </Link>
            <Link href="/#contact" className="block rounded-xl px-4 py-3 text-slate-200 hover:bg-slate-900 hover:text-amber-300" onClick={() => setMenuOpen(false)}>
              Contact
            </Link>
            {user ? (
              <>
                <Link href="/dashboard" className="block rounded-xl px-4 py-3 text-slate-200 hover:bg-slate-900 hover:text-amber-300" onClick={() => setMenuOpen(false)}>
                  Dashboard
                </Link>
                <button
                  onClick={handleSignOut}
                  className="w-full rounded-xl border border-slate-700 px-4 py-3 text-left text-slate-200 hover:bg-slate-900 hover:text-amber-300"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link href="/signin" className="block rounded-xl px-4 py-3 text-slate-200 hover:bg-slate-900 hover:text-amber-300" onClick={() => setMenuOpen(false)}>
                  Sign In
                </Link>
                <Link href="/signup" className="block rounded-xl bg-amber-400 px-4 py-3 text-slate-950 hover:bg-amber-300" onClick={() => setMenuOpen(false)}>
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}