import type { Metadata } from 'next';
import ServicesFaq from '@/components/sections/ServicesFaq';

export const metadata: Metadata = {
  title: 'Custom Software & Website Development Services',
  description:
    'Custom software, websites, e-commerce, software modernization, website takeover, maintenance and system integration by Knoweb, working remotely worldwide.',
  alternates: { canonical: '/services' },
  openGraph: {
    type: 'website',
    siteName: 'Knoweb Solutions',
    url: '/services',
    title: 'Custom Software & Website Development Services',
    description:
      'Custom software, websites, e-commerce, software modernization, website takeover, maintenance and system integration by Knoweb, working remotely worldwide.',
    images: ['/hero-dashboard.png'],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ServicesFaq />
    </>
  );
}
