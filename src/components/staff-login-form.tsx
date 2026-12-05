'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { staffLoginSchema } from '@gokulakrishna441/school-shared';
import { api, ApiError } from '@/lib/api';

type FieldErrors = Partial<Record<'email' | 'password', string>>;

function messageFor(err: unknown): string {
  if (err instanceof ApiError) {
    if (err.status === 401) return 'Email or password is incorrect.';
    if (err.status === 423) return err.message;
    if (err.status === 429) return 'Too many attempts. Wait a minute and try again.';
    if (err.status === 409) return 'This email is used in more than one school. Contact support.';
    if (err.status === 404) return 'Sign-in service is not connected yet.';
  }
  return 'Could not reach the server. Check your connection and try again.';
}

/** Staff sign-in. Validates with the same Zod schema as the API, then calls it. */
export function StaffLoginForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const result = staffLoginSchema.safeParse(data);
    if (!result.success) {
      const next: FieldErrors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0];
        if ((key === 'email' || key === 'password') && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      setFormError(null);
      return;
    }
    setErrors({});
    setFormError(null);
    setBusy(true);
    try {
      await api('/auth/login', { method: 'POST', body: JSON.stringify(result.data) });
      router.replace('/dashboard');
    } catch (err) {
      setFormError(messageFor(err));
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <label className="flex flex-col gap-1 text-sm font-medium">
        Email
        <input
          name="email"
          type="email"
          autoComplete="username"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
          className="rounded-lg border border-line bg-white px-3 py-2 text-base outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-50"
        />
        {errors.email && (
          <span id="email-error" className="text-sm text-danger">
            {errors.email}
          </span>
        )}
      </label>
      <label className="flex flex-col gap-1 text-sm font-medium">
        Password
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? 'password-error' : undefined}
          className="rounded-lg border border-line bg-white px-3 py-2 text-base outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-50"
        />
        {errors.password && (
          <span id="password-error" className="text-sm text-danger">
            {errors.password}
          </span>
        )}
      </label>
      {formError && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-danger">
          {formError}
        </p>
      )}
      <button
        type="submit"
        disabled={busy}
        className="mt-2 rounded-lg bg-brand-500 px-4 py-2.5 font-semibold text-white hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 disabled:opacity-60"
      >
        {busy ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  );
}
