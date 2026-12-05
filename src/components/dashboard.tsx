'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api, ApiError, type Me } from '@/lib/api';

export function Dashboard() {
  const router = useRouter();
  const [me, setMe] = useState<Me | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    let cancelled = false;
    api<Me>('/auth/me')
      .then((data) => {
        if (!cancelled) setMe(data);
      })
      .catch((err: unknown) => {
        if (!cancelled && err instanceof ApiError && err.status === 401) router.replace('/');
      });
    return () => {
      cancelled = true;
    };
  }, [router]);

  async function signOut() {
    setSigningOut(true);
    await api('/auth/logout', { method: 'POST', body: '{}' }).catch(() => undefined);
    router.replace('/');
  }

  if (!me) {
    return (
      <main className="flex flex-1 items-center justify-center">
        <p className="text-sm text-muted" role="status">
          Loading…
        </p>
      </main>
    );
  }

  return (
    <div className="flex flex-1 flex-col">
      <header className="flex items-center justify-between border-b border-line bg-white px-6 py-4">
        <div>
          <p className="text-sm font-semibold text-brand-500">School ERP</p>
          <p className="text-lg font-semibold">{me.schoolName}</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted">{me.displayName}</span>
          <button
            type="button"
            onClick={signOut}
            disabled={signingOut}
            className="rounded-lg border border-line px-3 py-1.5 text-sm font-medium hover:bg-surface disabled:opacity-60"
          >
            {signingOut ? 'Signing out…' : 'Sign out'}
          </button>
        </div>
      </header>
      <main className="mx-auto w-full max-w-4xl px-6 py-10">
        <h1 className="text-2xl font-semibold">Welcome, {me.displayName}</h1>
        <p className="mt-1 text-muted">You are signed in to {me.schoolName}.</p>
        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          {['Students', 'Attendance', 'Fees'].map((name) => (
            <div key={name} className="rounded-2xl border border-line bg-white p-5">
              <p className="font-semibold">{name}</p>
              <p className="mt-1 text-sm text-muted">Coming in the next sprints.</p>
            </div>
          ))}
        </section>
        <p className="mt-8 text-xs text-muted">
          Access: {me.permissions.length} permissions · {me.email}
        </p>
      </main>
    </div>
  );
}
