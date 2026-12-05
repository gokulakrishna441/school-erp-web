'use client';

import { useState, type FormEvent } from 'react';
import { staffLoginSchema } from '@gokulakrishna441/school-shared';

type FieldErrors = Partial<Record<'email' | 'password', string>>;

/** Staff sign-in. Validation uses the same Zod schema as the API. Wired to the API in Sprint 2. */
export function StaffLoginForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [notice, setNotice] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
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
      setNotice(null);
      return;
    }
    setErrors({});
    setNotice('Sign-in will connect to the API in the next sprint.');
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
      <button
        type="submit"
        className="mt-2 rounded-lg bg-brand-500 px-4 py-2.5 font-semibold text-white hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
      >
        Sign in
      </button>
      {notice && (
        <p role="status" className="text-sm text-muted">
          {notice}
        </p>
      )}
    </form>
  );
}
