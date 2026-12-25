import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Knoweb: Get a Software or Website Quote',
  description:
    'Tell Knoweb about your software, website or SaaS requirement. Send the form, WhatsApp +94 71 110 2102 or email us. We reply within one business day.',
  alternates: { canonical: '/contact' },
  openGraph: {
    type: 'website',
    siteName: 'Knoweb Solutions',
    url: '/contact',
    title: 'Contact Knoweb: Get a Software or Website Quote',
    description:
      'Tell Knoweb about your software, website or SaaS requirement. Send the form, WhatsApp +94 71 110 2102 or email us. We reply within one business day.',
    images: ['/hero-dashboard.png'],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
