import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'QuickAssist: Help With Broken Software or Websites',
  description:
    'Software errors, a broken website or a developer who has gone silent? Describe the problem and a Knoweb specialist will advise on the next steps.',
  alternates: { canonical: '/quickassist' },
  openGraph: {
    type: 'website',
    siteName: 'Knoweb Solutions',
    url: '/quickassist',
    title: 'QuickAssist: Help With Broken Software or Websites',
    description:
      'Software errors, a broken website or a developer who has gone silent? Describe the problem and a Knoweb specialist will advise on the next steps.',
    images: ['/hero-dashboard.png'],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
