import type { Metadata } from 'next';
import AboutPageContent from '@/components/sections/AboutPageContent';

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  title: 'About Knoweb — Company Overview, Vision & Mission',
  description:
    'Learn about Knoweb (Pvt.) Ltd — a hybrid technology company combining SaaS platforms and custom software solutions, on a Sri Lanka-to-global growth path.',
};

export default function AboutPage() {
  return <AboutPageContent />;
}
