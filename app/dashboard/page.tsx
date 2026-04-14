'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../lib/auth-context';
import NavBar from '../../components/NavBar';

export default function Dashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/signin');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <>
      <NavBar />
      <main className="min-h-screen bg-slate-950 text-slate-100">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4">
              Welcome to your Dashboard
            </h1>
            <p className="text-xl text-slate-300 mb-8">
              Hello, {user.email}! You're successfully logged in.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 mt-12">
            <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-xl shadow-slate-950/20">
              <div className="text-3xl mb-4">🌐</div>
              <h3 className="text-xl font-semibold text-white mb-2">Website Projects</h3>
              <p className="text-slate-300">Manage your website building projects</p>
            </div>

            <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-xl shadow-slate-950/20">
              <div className="text-3xl mb-4">🎬</div>
              <h3 className="text-xl font-semibold text-white mb-2">Video Projects</h3>
              <p className="text-slate-300">Track your video editing projects</p>
            </div>

            <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-xl shadow-slate-950/20">
              <div className="text-3xl mb-4">📸</div>
              <h3 className="text-xl font-semibold text-white mb-2">Photography Sessions</h3>
              <p className="text-slate-300">View your photography bookings</p>
            </div>
          </div>

          <div className="mt-16 text-center">
            <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-8 shadow-2xl shadow-slate-950/20 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-white mb-4">Account Information</h3>
              <div className="space-y-2 text-left">
                <p className="text-slate-300">
                  <span className="font-semibold">Email:</span> {user.email}
                </p>
                <p className="text-slate-300">
                  <span className="font-semibold">User ID:</span> {user.id}
                </p>
                <p className="text-slate-300">
                  <span className="font-semibold">Last Sign In:</span> {user.last_sign_in_at ? new Date(user.last_sign_in_at).toLocaleDateString() : 'N/A'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}