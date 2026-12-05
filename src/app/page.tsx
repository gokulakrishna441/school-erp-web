import { StaffLoginForm } from '@/components/staff-login-form';

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="w-full max-w-sm rounded-2xl border border-line bg-white p-8 shadow-sm">
        <p className="text-sm font-semibold text-brand-500">School ERP</p>
        <h1 className="mt-1 text-2xl font-semibold">Staff sign in</h1>
        <p className="mt-1 mb-6 text-sm text-muted">
          Parents and students sign in with OTP on the mobile app.
        </p>
        <StaffLoginForm />
      </div>
    </main>
  );
}
