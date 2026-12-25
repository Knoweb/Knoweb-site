import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Configurable ERP Software for Growing Businesses',
  description:
    'One configurable ERP connecting sales, purchasing, inventory, finance and administration. Built and supported by Knoweb. Discuss your requirement.',
  alternates: { canonical: '/erp' },
  openGraph: {
    type: 'website',
    siteName: 'Knoweb Solutions',
    url: '/erp',
    title: 'Configurable ERP Software for Growing Businesses',
    description:
      'One configurable ERP connecting sales, purchasing, inventory, finance and administration. Built and supported by Knoweb. Discuss your requirement.',
    images: ['/hero-dashboard.png'],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
