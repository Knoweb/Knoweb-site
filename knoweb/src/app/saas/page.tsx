'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import BottomCTASection from '@/components/sections/BottomCTASection';

interface ProductItem {
  id: string;
  name: string;
  tagline: string;
  summary: string;
  details: string;
  features: string[];
  url?: string;
  logoLight?: string;
  logoDark?: string;
  bgImage?: string;
  bgPosition?: string;
  accentColor: string;
}

const products: ProductItem[] = [
  {
    id: 'ginum',
    name: 'Ginum',
    tagline: 'Accounting & Finance Management',
    accentColor: '#6366F1',
    url: 'http://ginumapps.com/',
    logoLight: '/logos/ginum.png',
    logoDark: '/logos/ginum-dark.png',
    bgImage: '/ginum-dashboard-bg.jpg',
    bgPosition: 'center 35%',
    summary: 'Accounting records and financial administration.',
    details:
      'Ginum provides small and medium enterprises with dependable bookkeeping, invoicing, expense tracking, and financial statements without unnecessary complexity.',
    features: [
      'Customer invoicing and receipt generation',
      'Expense recording and cashbook management',
      'Bank reconciliation and statement import',
      'Automated Profit & Loss, Balance Sheet, and Trial Balance',
      'Tax computation and compliance schedule preparation',
      'Multi-user access control with audit trail',
    ],
  },
  {
    id: 'pirisahr',
    name: 'PirisaHR',
    tagline: 'Human Resources & Payroll',
    accentColor: '#0066FF',
    url: 'https://pirisahr.com/',
    logoLight: '/logos/pirisahr.png',
    logoDark: '/logos/pirisahr-dark.png',
    bgImage: '/pirisahr-dashboard-bg.jpg',
    bgPosition: 'center 35%',
    summary: 'Employee information, attendance and payroll administration.',
    details:
      'PirisaHR streamlines HR administration from employee onboarding and daily attendance to monthly payroll calculations and statutory compliance.',
    features: [
      'Comprehensive employee profiles and digital records',
      'Attendance tracking and biometric device integration',
      'Leave application, approval workflows, and balance tracking',
      'Automated payroll calculation with allowances and deductions',
      'EPF, ETF, and PAYE statutory report generation',
      'Multi-branch staff management and department hierarchy',
    ],
  },
  {
    id: 'anawuma',
    name: 'Anawuma',
    tagline: 'Order & Delivery Management',
    accentColor: '#10B981',
    url: 'https://anawuma.com/',
    logoLight: '/logos/anawuma.png',
    logoDark: '/logos/anawuma-dark.png',
    bgImage: '/anawuma-dashboard-bg.jpg',
    bgPosition: 'center 35%',
    summary: 'Customer orders, records and follow-up.',
    details:
      'Anawuma manages the entire order cycle from customer inquiry to delivery confirmation, ensuring zero misplaced orders and accurate order fulfilment.',
    features: [
      'Centralized order intake across sales channels',
      'Real-time order status tracking and fulfillment dispatch',
      'Inventory allocation to prevent stockouts',
      'Customer communication and delivery notifications',
      'Automated invoicing directly linked to order items',
      'Sales rep performance and customer order histories',
    ],
  },
  {
    id: 'thanayama',
    name: 'Thanayama',
    tagline: 'Hospitality & Accommodation Management',
    accentColor: '#0EA5E9',
    url: 'https://thanayama.com/',
    logoLight: '/logos/thanayama.png',
    logoDark: '/logos/thanayama-dark.png',
    bgImage: '/thanayama-dashboard-bg.jpg',
    bgPosition: 'center 38%',
    summary: 'Reservations, guest information and accommodation administration.',
    details:
      'Thanayama simplifies front desk, room reservations, billing folios, and guest communication for boutique hotels, resorts, and guest houses.',
    features: [
      'Interactive room reservation calendar and availability grid',
      'Fast guest check-in, registration, and room assignment',
      'Consolidated guest billing, food & beverage add-ons, and folios',
      'Housekeeping status updates and room readiness alerts',
      'Guest history records and preference logging',
      'Daily occupancy and revenue breakdown reports',
    ],
  },
  {
    id: 'pharmacy',
    name: 'Pharmacy Management System',
    tagline: 'Pharmacy Operations & Stock Control',
    accentColor: '#14B8A6',
    summary: 'Pharmacy operations and inventory records.',
    details:
      'Designed specifically for pharmacies and medical dispensaries to maintain strict stock control, monitor drug expiry, and process high-speed sales.',
    features: [
      'Fast barcode-enabled point of sale dispensing',
      'Batch-wise stock control and automatic expiry date alerts',
      'Prescription records and patient medication history',
      'Re-order level notifications and supplier purchase management',
      'Gross margin analysis and price adjustments',
      'Regulatory audit readiness and scheduled stock audits',
    ],
  },
  {
    id: 'invoicing',
    name: 'Invoicing Systems',
    tagline: 'Billing & Receivable Administration',
    accentColor: '#0284C7',
    summary: 'Invoice preparation and billing administration.',
    details:
      'A streamlined, lightweight billing system for service businesses, consultants, traders, and distribution operations needing prompt invoice issuance.',
    features: [
      'Rapid quotation-to-invoice conversion',
      'Custom invoice templates with brand logo and payment details',
      'Automated payment tracking and overdue balance alerts',
      'Credit note and debit note handling',
      'Direct PDF generation and email delivery to clients',
      'Customer balance statements and accounts receivable reporting',
    ],
  },
];

export default function SaaSPage() {
  return (
    <div className="kw-section-base" style={{ background: 'var(--bg-base)', transition: 'background 0.3s ease' }}>
      {/* ── Edge-to-edge Hero Section matching Home Page Design & Typography ── */}
      <section
        style={{
          position: 'relative',
          minHeight: 'calc(100vh - 68px)',
          display: 'flex',
          alignItems: 'center',
          backgroundColor: '#050811',
          overflow: 'hidden',
          borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >
        {/* Right-Side SaaS Hero Image Visual */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            bottom: 0,
            width: '64%',
            backgroundImage: `url('/saas-hero.jpeg')`,
            backgroundPosition: 'center 40%',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            opacity: 0.85,
            zIndex: 0,
          }}
        />

        {/* Ambient Pulsating Glow 1 (Violet / Purple) */}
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

        {/* Ambient Pulsating Glow 2 (Electric Cyan / Royal Blue) */}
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

        {/* Left-to-Right Dark Gradient Vignette for Guaranteed WCAG Contrast */}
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

        {/* Mobile Top-to-Bottom Vignette Overlay */}
        <div
          className="block md:hidden"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, #050811 0%, #050811 40%, rgba(5, 8, 17, 0.70) 70%, rgba(5, 8, 17, 0.15) 100%)',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />

        {/* Edge-to-edge Content Container with Generous Left Alignment matching Home */}
        <div
          className="container-max"
          style={{
            position: 'relative',
            zIndex: 3,
            paddingTop: '64px',
            paddingBottom: '72px',
            width: '100%',
          }}
        >
          <div style={{ maxWidth: '680px' }}>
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
              <span style={{ color: '#E2E8F0', fontWeight: 500 }}>SaaS Products</span>
            </div>

            {/* Main Headline (H1): Exact styling as Home Hero (Light 300 weight, pure white) */}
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
              Business Software &amp; SaaS Products
            </h1>

            {/* Description Paragraph: Exact styling as Home Hero (400 weight, #94A3B8, max-width ~600px) */}
            <p
              style={{
                fontFamily:
                  "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                fontSize: 'clamp(1.05rem, 1.35vw, 1.2rem)',
                fontWeight: 400,
                lineHeight: 1.65,
                color: '#94A3B8',
                maxWidth: '580px',
                marginBottom: '38px',
              }}
            >
              Ready-to-use business applications designed to help manage essential activities.
              Deploy immediately without heavy upfront development.
            </p>

            {/* Buttons: Exact styling as Home Hero */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '16px',
              }}
            >
              {/* Primary Button: Royal Blue matching Home */}
              <a
                href="#ginum"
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
                Explore 6 Platforms &darr;
              </a>

              {/* Secondary Button: Dark translucent with subtle border matching Home */}
              <Link
                href="/contact"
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
                  gap: '6px',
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
                Request a Demo &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Product List with Brand Color Animated Rotating Borders ── */}
      <section className="kw-section-base" style={{ paddingTop: '56px', paddingBottom: '32px', background: 'var(--bg-base)' }}>
        <div className="container-max">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '42px' }}>
            {products.map((product) => (
              <motion.div
                key={product.id}
                id={product.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="saas-card-wrapper"
                style={{
                  position: 'relative',
                  borderRadius: '20px',
                  padding: '2px',
                  overflow: 'hidden',
                  scrollMarginTop: '110px',
                  boxShadow: `0 8px 30px rgba(0, 0, 0, 0.04), 0 0 30px ${product.accentColor}18`,
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = `0 18px 45px rgba(0, 0, 0, 0.08), 0 0 40px ${product.accentColor}32`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = `0 8px 30px rgba(0, 0, 0, 0.04), 0 0 30px ${product.accentColor}18`;
                }}
              >
                {/* Continuous Rotating Animated Border Beam Matching Project Color */}
                <div
                  className="saas-border-spinner"
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    width: '2400px',
                    height: '2400px',
                    background: `conic-gradient(from 0deg, transparent 0deg 220deg, ${product.accentColor}25 260deg, ${product.accentColor} 310deg, #FFFFFF 345deg, ${product.accentColor} 360deg)`,
                    animation: 'spinBorder 7s linear infinite',
                    zIndex: 1,
                    pointerEvents: 'none',
                  }}
                />

                {/* Inner Card Surface */}
                <div
                  className="saas-product-card kw-card"
                  style={{
                    position: 'relative',
                    zIndex: 2,
                    background: 'var(--bg-card)',
                    borderRadius: '18px',
                    padding: '36px 32px',
                    overflow: 'hidden',
                    height: '100%',
                    boxSizing: 'border-box',
                  }}
                >
                  {/* ── Background UI Visual (Ginum & SaaS Platforms) ── */}
                {product.bgImage && (
                  <div
                    className="saas-card-bg-wrap"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      pointerEvents: 'none',
                      zIndex: 0,
                      overflow: 'hidden',
                    }}
                  >
                    {/* Dashboard Mockup Layer */}
                    <div
                      className="saas-card-bg-image"
                      style={{
                        position: 'absolute',
                        inset: '-2%',
                        width: '104%',
                        height: '104%',
                        backgroundImage: `url(${product.bgImage})`,
                        backgroundPosition: product.bgPosition || 'center 35%',
                        backgroundSize: 'cover',
                        backgroundRepeat: 'no-repeat',
                        opacity: 0.38,
                        filter: 'contrast(1.05) saturate(1.10)',
                        transition:
                          'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease',
                      }}
                    />

                    {/* Left-to-Right Protective Gradient: Light Mode (100% Crisp Content Readability) */}
                    <div
                      className="saas-card-vignette-light"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background:
                          'linear-gradient(90deg, #FFFFFF 0%, #FFFFFF 28%, rgba(255, 255, 255, 0.94) 50%, rgba(255, 255, 255, 0.65) 75%, rgba(255, 255, 255, 0.15) 100%)',
                        pointerEvents: 'none',
                      }}
                    />

                    {/* Left-to-Right Protective Gradient: Dark Mode (High Contrast Dark Slate) */}
                    <div
                      className="saas-card-vignette-dark"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background:
                          'linear-gradient(90deg, rgba(11, 18, 33, 0.95) 0%, rgba(11, 18, 33, 0.88) 35%, rgba(11, 18, 33, 0.85) 65%, rgba(11, 18, 33, 0.70) 100%)',
                        pointerEvents: 'none',
                      }}
                    />
                  </div>
                )}

                {/* ── Foreground Content Layer (Guaranteed Crisp Readability) ── */}
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      marginBottom: '14px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      {product.logoLight ? (
                        <div style={{ display: 'inline-flex', alignItems: 'center' }}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={product.logoLight}
                            alt={`${product.name} logo`}
                            className="saas-logo-light"
                            style={{ maxHeight: '36px', maxWidth: '140px', objectFit: 'contain' }}
                          />
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={product.logoDark}
                            alt={`${product.name} logo`}
                            className="saas-logo-dark"
                            style={{
                              maxHeight: '36px',
                              maxWidth: '140px',
                              objectFit: 'contain',
                            }}
                          />
                        </div>
                      ) : product.id === 'pharmacy' ? (
                        <div
                          style={{
                            width: '42px',
                            height: '42px',
                            borderRadius: '10px',
                            background: 'rgba(16, 185, 129, 0.15)',
                            color: '#10B981',
                            border: '1px solid rgba(16, 185, 129, 0.3)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          <svg
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
                            <path d="m8.5 8.5 7 7" />
                          </svg>
                        </div>
                      ) : (
                        <div
                          style={{
                            width: '42px',
                            height: '42px',
                            borderRadius: '10px',
                            background: 'rgba(0, 174, 239, 0.15)',
                            color: '#00AEEF',
                            border: '1px solid rgba(0, 174, 239, 0.3)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          <svg
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                            <polyline points="14 2 14 8 20 8" />
                            <line x1="16" y1="13" x2="8" y2="13" />
                            <line x1="16" y1="17" x2="8" y2="17" />
                            <polyline points="10 9 9 9 8 9" />
                          </svg>
                        </div>
                      )}
                      <h2
                        className="kw-heading saas-product-title"
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '1.65rem',
                          fontWeight: 800,
                          color: 'var(--text-primary)',
                          margin: 0,
                        }}
                      >
                        {product.name}
                      </h2>
                    </div>
                    <span
                      className="saas-tagline-badge"
                      style={{
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        color: product.accentColor,
                        background: `${product.accentColor}12`,
                        backdropFilter: 'blur(8px)',
                        WebkitBackdropFilter: 'blur(8px)',
                        border: `1px solid ${product.accentColor}35`,
                        padding: '5px 14px',
                        borderRadius: '6px',
                        boxShadow: `0 2px 6px ${product.accentColor}15`,
                      }}
                    >
                      {product.tagline}
                    </span>
                  </div>

                  <p
                    className="saas-card-summary kw-heading"
                    style={{
                      fontSize: '1.05rem',
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                      marginBottom: '8px',
                    }}
                  >
                    {product.summary}
                  </p>

                  <p
                    className="saas-card-details kw-subheading"
                    style={{
                      fontSize: '0.96rem',
                      lineHeight: 1.65,
                      color: 'var(--text-secondary)',
                      fontWeight: 500,
                      marginBottom: '24px',
                      maxWidth: '740px',
                    }}
                  >
                    {product.details}
                  </p>

                  <h4
                    className="kw-heading"
                    style={{
                      fontSize: '0.9rem',
                      fontWeight: 800,
                      color: 'var(--text-primary)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                      marginBottom: '14px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <span style={{ width: '4px', height: '14px', background: product.accentColor, borderRadius: '2px' }}></span>
                    Key Capabilities
                  </h4>

                  {/* ── Option 1: Modern Glassmorphic Glow Chips (Symmetrical 3x2 Grid) ── */}
                  <div
                    className="saas-capabilities-grid"
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
                      gap: '12px',
                      marginBottom: '32px',
                    }}
                  >
                    {product.features.map((feature, i) => (
                      <motion.div
                        key={i}
                        className="saas-capability-chip"
                        initial={{ opacity: 0, y: 18, scale: 0.96 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, margin: '-20px' }}
                        transition={{
                          duration: 0.45,
                          delay: i * 0.08,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          fontSize: '0.91rem',
                          color: '#0F172A',
                          fontWeight: 600,
                          background: 'rgba(255, 255, 255, 0.82)',
                          backdropFilter: 'blur(12px)',
                          WebkitBackdropFilter: 'blur(12px)',
                          padding: '13px 18px',
                          borderRadius: '12px',
                          border: `1.5px solid rgba(0, 0, 0, 0.06)`,
                          boxShadow: `0 3px 12px rgba(0, 0, 0, 0.03), 0 0 0 1px ${product.accentColor}12`,
                          transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                          cursor: 'default',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = 'translateY(-2px)';
                          e.currentTarget.style.background = '#FFFFFF';
                          e.currentTarget.style.borderColor = `${product.accentColor}55`;
                          e.currentTarget.style.boxShadow = `0 10px 24px -4px ${product.accentColor}25, 0 0 16px ${product.accentColor}18`;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.82)';
                          e.currentTarget.style.borderColor = 'rgba(0, 0, 0, 0.06)';
                          e.currentTarget.style.boxShadow = `0 3px 12px rgba(0, 0, 0, 0.03), 0 0 0 1px ${product.accentColor}12`;
                        }}
                      >
                        {/* Luminous Glowing Node Badge */}
                        <div
                          style={{
                            width: '24px',
                            height: '24px',
                            borderRadius: '7px',
                            background: `${product.accentColor}14`,
                            border: `1px solid ${product.accentColor}35`,
                            color: product.accentColor,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            boxShadow: `0 0 10px ${product.accentColor}22`,
                          }}
                        >
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </div>
                        <span style={{ lineHeight: 1.45, color: '#0F172A' }}>{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', alignItems: 'center' }}>
                    {product.url && (
                      <a
                        href={product.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="saas-btn-primary"
                      >
                        Visit {product.name} ↗
                      </a>
                    )}

                    <Link
                      href={`/contact?product=${encodeURIComponent(product.name)}`}
                      className={product.url ? 'saas-btn-secondary' : 'saas-btn-primary'}
                    >
                      Request Demo &gt;
                    </Link>

                    <Link
                      href="/quickassist"
                      className="saas-btn-outline"
                    >
                      Replacing an existing system?
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
            ))}
          </div>
        </div>
      </section>

      <BottomCTASection />

      <style jsx global>{`
        @keyframes spinBorder {
          0% {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          100% {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
