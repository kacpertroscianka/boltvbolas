'use client';

import { useState, FormEvent, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CandyLock } from '@/components/candy-lock';

export default function UnlockPage() {
  return (
    <Suspense fallback={null}>
      <UnlockForm />
    </Suspense>
  );
}

function UnlockForm() {
  const router = useRouter();
  const params = useSearchParams();
  const redirect = params.get('redirect') || '/';
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        router.replace(redirect.startsWith('/') ? redirect : '/');
        router.refresh();
      } else {
        const data = await res.json().catch(() => null);
        setError(data?.error || 'Login failed');
      }
    } catch {
      setError('Network error');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-8 py-20">
      <CandyLock className="h-16 w-16 text-primary" />
      <div className="text-center">
        <h1 className="text-2xl font-bold">Candy War Room</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Enter the war room password to continue
        </p>
      </div>
      <form onSubmit={onSubmit} className="w-full space-y-4">
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="War room password"
          autoFocus
          className="w-full rounded-md border border-input bg-card px-4 py-3 text-center outline-none ring-ring focus:ring-2"
        />
        {error && <p className="text-center text-sm text-destructive">{error}</p>}
        <button
          type="submit"
          disabled={busy || !password}
          className="w-full rounded-md bg-primary px-4 py-3 font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-50"
        >
          {busy ? 'Checking…' : 'Unlock'}
        </button>
      </form>
    </div>
  );
}
