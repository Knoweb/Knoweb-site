import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Industry Software: Plantation, Inspection & Monitoring',
  description:
    'Plantation management, digital inspection, greenhouse monitoring and ATM alarm systems. Specialized operational software and dashboards by Knoweb.',
  alternates: { canonical: '/solutions' },
  openGraph: {
    type: 'website',
    siteName: 'Knoweb Solutions',
    url: '/solutions',
    title: 'Industry Software: Plantation, Inspection & Monitoring',
    description:
      'Plantation management, digital inspection, greenhouse monitoring and ATM alarm systems. Specialized operational software and dashboards by Knoweb.',
    images: ['/hero-dashboard.png'],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
