import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/ui/WhatsAppButton';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-heading',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.knowebsolutions.com'),
  title: {
    default: 'Knoweb Solutions | Custom Software & Web Development Agency Sri Lanka',
    template: '%s | Knoweb',
  },
  description:
    'Knoweb Solutions is a custom software and web development company based in Sri Lanka, working with clients worldwide on web applications, ERP, e-commerce, SaaS and system integration.',
  keywords: [
    'custom web development agency sri lanka',
    'custom software development company sri lanka',
    'responsive seo friendly business website design',
    'bespoke web application development company',
    'full stack web app development services',
    'scalable enterprise software solutions provider',
    'custom e-commerce website development agency',
    'iot system integration and development company',
    'cross platform mobile app developers sri lanka',
    'results driven digital marketing agency sri lanka',
    'Knoweb Solutions',
  ],
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png' },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    siteName: 'Knoweb Solutions',
    type: 'website',
    url: 'https://www.knowebsolutions.com',
    images: ['/hero-dashboard.png'],
    title: 'Knoweb Solutions | Custom Software & Web Development Agency Sri Lanka',
    description:
      'Custom software development, responsive SEO-friendly websites, e-commerce platforms, mobile apps, and industrial IoT integration in Sri Lanka and globally.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': ['ProfessionalService', 'LocalBusiness'],
                  name: 'Knoweb Solutions',
                  url: 'https://www.knowebsolutions.com',
                  logo: 'https://www.knowebsolutions.com/knoweblogo.png',
                  image: 'https://www.knowebsolutions.com/knoweblogo.png',
                  description:
                    'Digital solutions provider offering custom software development, web application development, mobile apps, e-commerce platforms, and IoT system integration.',
                  address: {
                    '@type': 'PostalAddress',
                    streetAddress: 'No. 11/1/2, 1st Floor, Udugama Road, Makuluwa',
                    addressLocality: 'Galle',
                    addressRegion: 'Southern Province',
                    postalCode: '80000',
                    addressCountry: 'LK',
                  },
                  geo: {
                    '@type': 'GeoCoordinates',
                    latitude: '6.0428',
                    longitude: '80.2186',
                  },
                  telephone: '+94711102102',
                  email: 'info@knowebsolutions.com',
                  priceRange: '$$',
                  openingHoursSpecification: {
                    '@type': 'OpeningHoursSpecification',
                    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                    opens: '08:30',
                    closes: '17:30',
                  },
                  areaServed: ['Sri Lanka', 'Global'],
                  knowsAbout: [
                    'Custom Software Development',
                    'Web Application Development',
                    'Mobile App Development',
                    'IoT System Integration',
                    'E-commerce Development',
                  ],
                },
                {
                  '@type': 'Organization',
                  name: 'Knoweb Solutions',
                  url: 'https://www.knowebsolutions.com',
                  logo: 'https://www.knowebsolutions.com/knoweblogo.png',
                },
              ],
            }),
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('knoweb-theme');
                  var theme = stored ? stored : 'dark';
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                    document.documentElement.setAttribute('data-theme', 'dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                    document.documentElement.setAttribute('data-theme', 'light');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body>
        <Header />
        <main style={{ paddingTop: '68px' }}>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
