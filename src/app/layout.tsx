import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'School ERP',
  description: 'Admissions, attendance, fees and parent communication for schools.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
