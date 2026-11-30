'use client';

import Link from 'next/link';
import BottomCTASection from '@/components/sections/BottomCTASection';
import { TiltStackScroll, TiltStackCard } from '@/components/ui/tilt-stack-scroll';

const serviceCards: TiltStackCard[] = [
  {
    title: 'Website Development & E-Commerce',
    subtitle: 'New websites, redesigns and high-converting online stores.',
    kicker: 'Core Digital Presence',
    description:
      'We design and engineer fast, modern, and mobile-responsive websites and online stores that establish brand authority and convert visitors into active clients.',
    image: '/card1.jpg',
    bullets: [
      'Custom corporate and brand websites with clean, crisp layouts',
      'E-commerce platforms with payment gateways (PayHere, Direct Bank)',
      'Fast-loading frontend architectures built on modern web standards',
      'Search engine friendly structure (technical SEO) and responsive design',
    ],
    tags: ['Custom Layouts', 'Payment Gateways', 'SEO Architecture', 'Next.js & React'],
    price: 'Custom Scope',
    priceNote: 'ENGAGEMENT MODEL',
    cta: 'Discuss Scope',
    href: '/contact?service=Website%20Development%20%26%20E-Commerce',
    accent: '#00E5FF',
  },
  {
    title: 'Website Takeover & Management',
    subtitle: 'Existing website revamps, updates, content management and maintenance.',
    kicker: 'Rescue & Recovery',
    description:
      'When your existing agency or developer is unreachable, unresponsive, or unable to deliver, Knoweb assumes secure management, fixes bugs, and accelerates your website.',
    image: '/card2.jpg',
    bullets: [
      'Secure credential handover and DNS/hosting transfer',
      'Plugin updates, vulnerability patching, and security audits',
      'Regular content updates, promotional banners, and copy changes',
      'Fixing broken layouts, 404 links, and slow loading speeds',
    ],
    tags: ['Secure DNS Handover', 'Security Audits', 'Bug & Layout Fixes', 'Performance Boost'],
    price: 'Managed Retainer',
    priceNote: 'ENGAGEMENT MODEL',
    cta: 'Discuss Scope',
    href: '/contact?service=Website%20Takeover%20%26%20Management',
    accent: '#38BDF8',
  },
  {
    title: 'Custom Software Development',
    subtitle: 'Business applications and tailored software solutions.',
    kicker: 'Enterprise Engineering',
    description:
      'Purpose-built business platforms, internal portals, and bespoke applications engineered strictly around your operational workflows and compliance guidelines.',
    image: '/card3.jpg',
    bullets: [
      'Internal business portals and multi-user workflow systems',
      'Custom customer portals and booking engines',
      'Scalable cloud architecture with secure database design',
      'Granular role-based permissions and complete audit histories',
    ],
    tags: ['Internal Portals', 'Booking Engines', 'Cloud Architecture', 'Role-Based Access'],
    price: 'Milestone-Based',
    priceNote: 'ENGAGEMENT MODEL',
    cta: 'Discuss Scope',
    href: '/contact?service=Custom%20Software%20Development',
    accent: '#004FEB',
  },
  {
    title: 'Existing Software Modernization',
    subtitle: 'Assessment, improvement and modernization of existing applications.',
    kicker: 'Legacy Transformation',
    description:
      'Upgrade legacy systems without discarding years of valuable enterprise data. We evaluate existing codebases and incrementally modernize UI and cloud architecture.',
    image: '/card4.jpg',
    bullets: [
      'Comprehensive codebase audit and architecture assessment',
      'Modernizing user interfaces for desktop and tablet efficiency',
      'Database performance optimization and data cleanup',
      'Refactoring high-risk legacy code to maintainable standards',
    ],
    tags: ['Codebase Audit', 'Modern UI/UX', 'Database Tuning', 'Refactoring & Scale'],
    price: 'Phase-by-Phase',
    priceNote: 'ENGAGEMENT MODEL',
    cta: 'Discuss Scope',
    href: '/contact?service=Existing%20Software%20Modernization',
    accent: '#818CF8',
  },
  {
    title: 'Regular Maintenance & Technical Support',
    subtitle: 'Troubleshooting, updates, system improvements and ongoing support.',
    kicker: 'Continuous SLA Support',
    description:
      'Dependable post-launch upkeep and preventive maintenance to eliminate costly downtime and ensure your core platforms run reliably 24/7/365.',
    image: '/card5.jpg',
    bullets: [
      'Guaranteed response times and technical troubleshooting helpdesk',
      'Regular software updates, patch application, and dependency checks',
      'Automated daily offsite backups and disaster recovery verification',
      'Continuous uptime and performance monitoring',
    ],
    tags: ['Guaranteed Response Helpdesk', 'Security Patches', 'Daily Offsite Backups', 'Uptime Audits'],
    price: 'Monthly SLA',
    priceNote: 'ENGAGEMENT MODEL',
    cta: 'Discuss Scope',
    href: '/contact?service=Regular%20Maintenance%20%26%20Technical%20Support',
    accent: '#A855F7',
  },
  {
    title: 'Digital Marketing & Social Media',
    subtitle: 'Digital content, campaigns and online presence management.',
    kicker: 'Audience Growth',
    description:
      'Targeted digital marketing strategies, technical SEO, and data-driven ad campaigns designed to increase verified inquiries and position your brand as industry leader.',
    image: '/audience.jpg',
    bullets: [
      'Search engine optimization (SEO) to rank for high-intent business terms',
      'Targeted pay-per-click (PPC) and social advertising campaigns',
      'Corporate social media content creation and audience engagement',
      'Lead tracking and campaign conversion rate optimization',
    ],
    tags: ['Technical SEO', 'High-ROI Ad Campaigns', 'Social Growth', 'Conversion Optimization'],
    price: 'Campaign Retainer',
    priceNote: 'ENGAGEMENT MODEL',
    cta: 'Discuss Scope',
    href: '/contact?service=Digital%20Marketing%20%26%20Social%20Media',
    accent: '#EC4899',
  },
  {
    title: 'System Integration & Automation',
    subtitle: 'Connecting applications and improving business workflows.',
    kicker: 'Connected Ecosystems',
    description:
      'Eliminate manual data re-entry and disconnected spreadsheets by integrating your sales, accounting, POS, and custom third-party cloud tools seamlessly.',
    image: '/solution.jpg',
    bullets: [
      'Custom API development and third-party software connectors',
      'Automated sync between POS, ERP, and accounting platforms',
      'Payment gateway and SMS/WhatsApp notification automation',
      'Automated scheduled data exports and management dashboards',
    ],
    tags: ['Custom APIs', 'POS & ERP Sync', 'SMS/WhatsApp Bots', 'Automated Workflows'],
    price: 'Sprint-Based',
    priceNote: 'ENGAGEMENT MODEL',
    cta: 'Discuss Scope',
    href: '/contact?service=System%20Integration%20%26%20Automation',
    accent: '#10B981',
  },
];

export default function ServicesPage() {
  return (
    <div style={{ background: '#F8FAFC', minHeight: '100vh', color: '#0F172A' }}>
      {/* ── Edge-to-edge Hero Section ── */}
      <section
        style={{
          position: 'relative',
          minHeight: 'calc(80vh - 68px)',
          display: 'flex',
          alignItems: 'center',
          backgroundColor: '#050811',
          overflow: 'hidden',
        }}
      >
        {/* Right-Side Services Image Visual */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            bottom: 0,
            width: '64%',
            backgroundImage: `url('/services.jpg')`,
            backgroundPosition: 'center 40%',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            opacity: 0.75,
            zIndex: 0,
          }}
        />

        {/* Ambient Pulsating Glow 1 */}
        <div
          style={{
            position: 'absolute',
            top: '18%',
            right: '8%',
            width: '680px',
            height: '680px',
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(168, 85, 247, 0.22) 0%, rgba(126, 34, 206, 0.09) 38%, transparent 72%)',
            pointerEvents: 'none',
            filter: 'blur(50px)',
            animation: 'heroAuraPulse 7s ease-in-out infinite',
            zIndex: 1,
          }}
        />

        {/* Ambient Pulsating Glow 2 */}
        <div
          style={{
            position: 'absolute',
            bottom: '12%',
            right: '24%',
            width: '460px',
            height: '460px',
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(0, 229, 255, 0.14) 0%, rgba(59, 130, 246, 0.08) 42%, transparent 70%)',
            pointerEvents: 'none',
            filter: 'blur(45px)',
            animation: 'heroAuraPulseSecondary 9s ease-in-out infinite alternate',
            zIndex: 1,
          }}
        />

        {/* Left-to-Right Dark Gradient Vignette */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(90deg, #050811 0%, #050811 38%, rgba(5, 8, 17, 0.88) 56%, rgba(5, 8, 17, 0.28) 82%, transparent 100%)',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />

        {/* Bottom smooth fade to Light Canvas */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '80px',
            background: 'linear-gradient(180deg, transparent 0%, rgba(5, 8, 17, 0.4) 40%, #F8FAFC 100%)',
            pointerEvents: 'none',
            zIndex: 4,
          }}
        />

        <div
          className="container-max"
          style={{
            position: 'relative',
            zIndex: 3,
            paddingTop: '64px',
            paddingBottom: '88px',
            width: '100%',
          }}
        >
          <div style={{ maxWidth: '720px' }}>
            {/* Top Breadcrumb */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.85rem',
                marginBottom: '24px',
              }}
            >
              <Link
                href="/"
                style={{
                  color: '#00E5FF',
                  textDecoration: 'none',
                  fontWeight: 500,
                  transition: 'color 0.2s ease',
                }}
              >
                Home
              </Link>
              <span style={{ color: 'rgba(255, 255, 255, 0.35)' }}>/</span>
              <span style={{ color: '#E2E8F0', fontWeight: 500 }}>Services</span>
            </div>

            <h1
              style={{
                fontFamily:
                  "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                fontSize: 'clamp(2.75rem, 5.8vw, 5.25rem)',
                fontWeight: 300,
                lineHeight: 1.12,
                color: '#FFFFFF',
                letterSpacing: '-0.025em',
                marginBottom: '24px',
              }}
            >
              Development, Revamps &amp; Maintenance
            </h1>

            <p
              style={{
                fontFamily:
                  "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                fontSize: 'clamp(1.05rem, 1.35vw, 1.2rem)',
                fontWeight: 400,
                lineHeight: 1.65,
                color: '#94A3B8',
                maxWidth: '620px',
                marginBottom: '38px',
              }}
            >
              New Systems. Existing Systems. Ongoing Support. Knoweb helps businesses develop,
              improve and maintain websites and software applications with disciplined project management and clear delivery scopes.
            </p>

            {/* Buttons: Exact SaaS Hero Dual Button Style */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '16px',
              }}
            >
              {/* Primary Button: Royal Blue matching SaaS & Home */}
              <a
                href="#services-deck"
                style={{
                  textDecoration: 'none',
                  borderRadius: '10px',
                  background: '#0066FF',
                  color: '#FFFFFF',
                  fontWeight: 600,
                  fontSize: '0.98rem',
                  padding: '13px 30px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.25s ease',
                  boxShadow: '0 4px 20px rgba(0, 102, 255, 0.45)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#0052CC';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow =
                    '0 8px 30px rgba(0, 102, 255, 0.65)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#0066FF';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow =
                    '0 4px 20px rgba(0, 102, 255, 0.45)';
                }}
              >
                Explore 7 Services &darr;
              </a>

              {/* Secondary Button: Dark translucent with subtle border for QuickAssist */}
              <Link
                href="/quickassist"
                style={{
                  textDecoration: 'none',
                  border: '1.5px solid rgba(255, 255, 255, 0.28)',
                  color: '#FFFFFF',
                  borderRadius: '10px',
                  padding: '12px 28px',
                  fontWeight: 600,
                  fontSize: '0.98rem',
                  background: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 0.25s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.12)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.55)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.28)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                Start with QuickAssist &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Interactive 3D Tilt Stack Services Section (Light Canvas) ── */}
      <div id="services-deck">
        <TiltStackScroll
          cards={serviceCards}
          eyebrow="CAPABILITIES & DELIVERABLES"
          heading="Our Engineering Disciplines"
          snap={false}
        />
      </div>

      <BottomCTASection />
    </div>
  );
}
