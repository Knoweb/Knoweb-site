'use client';

import Link from 'next/link';
import HeroLaptopShowcase from '@/components/ui/HeroLaptopShowcase';
import HeroConstellationBg from '@/components/ui/HeroConstellationBg';

export default function HeroSection() {
  return (
    <section
      className="hero-section-wrap"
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
      {/* ── 3D Particle Constellation Network Background ── */}
      <HeroConstellationBg />

      {/* ── Soft Pulsating Radial Ambient Glow 1 (Violet / Purple) ── */}
      <div
        style={{
          position: 'absolute',
          top: '18%',
          right: '8%',
          width: '680px',
          height: '680px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(168, 85, 247, 0.20) 0%, rgba(126, 34, 206, 0.09) 38%, transparent 72%)',
          pointerEvents: 'none',
          filter: 'blur(50px)',
          animation: 'heroAuraPulse 7s ease-in-out infinite',
          zIndex: 0,
        }}
      />

      {/* ── Soft Pulsating Radial Ambient Glow 2 (Electric Cyan / Royal Blue) ── */}
      <div
        style={{
          position: 'absolute',
          bottom: '12%',
          right: '22%',
          width: '460px',
          height: '460px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(0, 229, 255, 0.12) 0%, rgba(59, 130, 246, 0.08) 42%, transparent 70%)',
          pointerEvents: 'none',
          filter: 'blur(45px)',
          animation: 'heroAuraPulseSecondary 9s ease-in-out infinite alternate',
          zIndex: 0,
        }}
      />

      {/* ── Left-to-Right Dark Gradient Vignette for Guaranteed WCAG Contrast ── */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          bottom: 0,
          width: '100%',
          background:
            'linear-gradient(90deg, #050811 0%, #050811 36%, rgba(5, 8, 17, 0.88) 55%, rgba(5, 8, 17, 0.25) 80%, transparent 100%)',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />

      {/* ── Mobile Upper-Right Subtle Cyan/Blue Radial Glow ── */}
      <div
        className="block md:hidden"
        style={{
          position: 'absolute',
          top: '6%',
          right: '-5%',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(6, 182, 212, 0.18) 0%, rgba(14, 165, 233, 0.10) 45%, transparent 70%)',
          pointerEvents: 'none',
          filter: 'blur(45px)',
          animation: 'heroAuraPulseSecondary 8s ease-in-out infinite alternate',
          zIndex: 1,
        }}
      />

      {/* Mobile Protective Contrast Vignette Overlay */}
      <div
        className="block md:hidden"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            'linear-gradient(180deg, rgba(5, 8, 17, 0.72) 0%, rgba(5, 8, 17, 0.50) 45%, rgba(5, 8, 17, 0.88) 100%)',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />

      {/* ── Edge-to-edge Content Container with Left Alignment & Right 3D Showcase ── */}
      <div
        className="container-max hero-content-container"
        style={{
          position: 'relative',
          zIndex: 3,
          paddingTop: '64px',
          paddingBottom: '72px',
          width: '100%',
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-8">
          <div className="lg:col-span-1" style={{ maxWidth: '680px' }}>
            {/* Main Headline (H1): Original Sleek Inter, Light (300) */}
            <h1
              style={{
                fontFamily:
                  "var(--font-sans), 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                fontSize: 'clamp(2rem, 5.8vw, 5.25rem)',
                fontWeight: 300,
                lineHeight: 1.15,
                color: '#FFFFFF',
                letterSpacing: '-0.025em',
                marginBottom: '24px',
                wordBreak: 'break-word',
                overflowWrap: 'break-word',
              }}
            >
              Practical Software &amp; Digital Solutions
            </h1>

            {/* Description Paragraph: Inter, Regular (400), line-height 1.6, letter-spacing -0.005em */}
            <p
              style={{
                fontFamily:
                  "var(--font-sans), 'Inter', -apple-system, sans-serif",
                fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                fontWeight: 400,
                lineHeight: 1.6,
                letterSpacing: '-0.005em',
                color: '#94A3B8',
                maxWidth: '580px',
                marginBottom: '38px',
                wordBreak: 'break-word',
                overflowWrap: 'break-word',
              }}
            >
              Business software, ERP, custom development and digital services.
              Solutions for new projects and existing systems.
            </p>

            {/* Buttons: Inter, Medium (500), letter-spacing -0.01em */}
            <div
              className="hero-cta-btn-group grid grid-cols-2 gap-2.5 w-full mt-6 md:flex md:flex-wrap md:items-center md:gap-4 md:mt-0"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '16px',
              }}
            >
              {/* Primary Button: Vibrant Royal Blue */}
              <Link
                href="/solutions"
                className="w-full justify-center whitespace-nowrap text-xs sm:text-sm py-3 px-3 md:w-auto md:text-[0.98rem] md:py-[13px] md:px-[30px]"
                style={{
                  fontFamily: "var(--font-sans), 'Inter', sans-serif",
                  textDecoration: 'none',
                  borderRadius: '10px',
                  background: '#0066FF',
                  color: '#FFFFFF',
                  fontWeight: 500,
                  letterSpacing: '-0.01em',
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
                Explore Solutions &rarr;
              </Link>

              {/* Secondary Button: Dark translucent with subtle border */}
              <Link
                href="/contact"
                className="w-full justify-center whitespace-nowrap text-xs sm:text-sm py-3 px-3 md:w-auto md:text-[0.98rem] md:py-[12px] md:px-[28px]"
                style={{
                  fontFamily: "var(--font-sans), 'Inter', sans-serif",
                  textDecoration: 'none',
                  border: '1.5px solid rgba(255, 255, 255, 0.28)',
                  color: '#FFFFFF',
                  borderRadius: '10px',
                  padding: '12px 28px',
                  fontWeight: 500,
                  letterSpacing: '-0.01em',
                  fontSize: '0.98rem',
                  background: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  display: 'inline-flex',
                  alignItems: 'center',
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
                Contact Knoweb
              </Link>
            </div>
          </div>

          {/* Right Column: 3D Isometric MacBook Pro Showcase */}
          <div className="lg:col-span-1 flex items-center justify-center w-full overflow-visible">
            <HeroLaptopShowcase />
          </div>
        </div>
      </div>
    </section>
  );
}
