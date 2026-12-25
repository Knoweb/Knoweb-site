import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Business SaaS Products: HR, Accounting, Hotel, QR Ordering',
  description:
    'Knoweb\'s cloud software: PirisaHR for HR and payroll, Ginum for accounting, Thanayama for hotels and Anawuma for restaurant QR ordering.',
  alternates: { canonical: '/saas' },
  openGraph: {
    type: 'website',
    siteName: 'Knoweb Solutions',
    url: '/saas',
    title: 'Business SaaS Products: HR, Accounting, Hotel, QR Ordering',
    description:
      'Knoweb\'s cloud software: PirisaHR for HR and payroll, Ginum for accounting, Thanayama for hotels and Anawuma for restaurant QR ordering.',
    images: ['/hero-dashboard.png'],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
