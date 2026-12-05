import type { Metadata } from 'next';
import { Dashboard } from '@/components/dashboard';

export const metadata: Metadata = { title: 'Dashboard · School ERP' };

export default function DashboardPage() {
  return <Dashboard />;
}
