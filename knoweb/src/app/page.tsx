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
  title: { absolute: 'Knoweb | Custom Software, Websites & Business SaaS' },
  description:
    'Custom software, websites, ERP and ready-to-use SaaS for HR, accounting, hotels and restaurants. Built in Sri Lanka for businesses worldwide. Talk to Knoweb.',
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
