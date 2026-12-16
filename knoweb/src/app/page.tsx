import type { Metadata } from 'next';
import HeroSection from '@/components/sections/HeroSection';
import NeedHelpSection from '@/components/sections/NeedHelpSection';
import SaaSProductsSection from '@/components/sections/SaaSProductsSection';
import PracticalERPSection from '@/components/sections/PracticalERPSection';
import IndustrySolutionsSection from '@/components/sections/IndustrySolutionsSection';
import ServicesSection from '@/components/sections/ServicesSection';
import WhyKnowebCard from '@/components/sections/WhyKnowebCard';
import BottomCTASection from '@/components/sections/BottomCTASection';

export const metadata: Metadata = {
  title: 'Knoweb Solutions | Custom Software & Web Development Agency Sri Lanka',
  description:
    'Custom web development agency and software development company in Sri Lanka. We build responsive SEO-friendly websites, full-stack web apps, e-commerce stores, mobile apps, and IoT solutions.',
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <NeedHelpSection />
      <SaaSProductsSection />
      <PracticalERPSection />
      <IndustrySolutionsSection />
      <ServicesSection />
      <WhyKnowebCard />
      <BottomCTASection />
    </>
  );
}
