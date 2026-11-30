'use client';

import Link from 'next/link';

export default function BottomCTASection() {
  return (
    <section
      className="kw-section-base"
      style={{
        paddingTop: '36px',
        paddingBottom: '64px',
        background: 'var(--bg-base)',
        transition: 'background 0.3s ease',
      }}
    >
      <div className="container-max">
        {/* Dark Navy Container Card as in Wireframe Part 2 */}
        <div
          style={{
            background: 'linear-gradient(145deg, #07152B 0%, #0A1B36 100%)',
            borderRadius: '16px',
            border: '1px solid rgba(0, 174, 239, 0.25)',
            boxShadow: '0 12px 40px rgba(0, 0, 0, 0.4), 0 0 20px rgba(0, 174, 239, 0.08)',
            padding: '52px 40px',
            color: '#FFFFFF',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Subtle ambient light */}
          <div
            style={{
              position: 'absolute',
              top: '-60px',
              right: '-60px',
              width: '280px',
              height: '280px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(0, 174, 239, 0.25) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />

          <div style={{ position: 'relative', zIndex: 1, maxWidth: '820px' }}>
            <h2
              style={{
                fontFamily: "var(--font-heading), 'Plus Jakarta Sans', sans-serif",
                fontSize: 'clamp(1.75rem, 3.2vw, 2.3rem)',
                fontWeight: 700,
                color: '#FFFFFF',
                letterSpacing: '-0.025em',
                marginBottom: '14px',
                lineHeight: 1.2,
              }}
            >
              LET&apos;S TALK ABOUT YOUR REQUIREMENTS
            </h2>

            <p
              style={{
                fontFamily: "var(--font-sans), 'Inter', sans-serif",
                fontSize: '1.05rem',
                fontWeight: 400,
                color: '#94A3B8',
                lineHeight: 1.6,
                letterSpacing: '-0.005em',
                marginBottom: '32px',
              }}
            >
              New software, a digital project or support for an existing system?
            </p>

            <div
              className="bottom-cta-btn-group"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                width: '100%',
              }}
            >
              {/* Primary button */}
              <Link
                href="/contact"
                className="bottom-cta-btn-primary"
                style={{
                  fontFamily: "var(--font-sans), 'Inter', sans-serif",
                  textDecoration: 'none',
                  background: '#004FEB',
                  color: '#FFFFFF',
                  fontWeight: 600,
                  letterSpacing: '-0.01em',
                  fontSize: '0.94rem',
                  padding: '12px 28px',
                  borderRadius: '8px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.25s ease',
                  boxShadow: '0 4px 14px rgba(0, 79, 235, 0.4)',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#00AEEF';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 174, 239, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#004FEB';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 14px rgba(0, 79, 235, 0.4)';
                }}
              >
                Contact Knoweb
              </Link>

              {/* Secondary CTA: Get QuickAssist > */}
              <Link
                href="/quickassist"
                className="bottom-cta-btn-secondary"
                style={{
                  fontFamily: "var(--font-sans), 'Inter', sans-serif",
                  textDecoration: 'none',
                  color: '#F8FAFC',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  fontWeight: 500,
                  letterSpacing: '-0.01em',
                  fontSize: '0.94rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  transition: 'all 0.25s ease',
                  padding: '11px 22px',
                  borderRadius: '8px',
                  background: 'rgba(255, 255, 255, 0.04)',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#00AEEF';
                  e.currentTarget.style.borderColor = '#00AEEF';
                  e.currentTarget.style.background = 'rgba(0, 174, 239, 0.08)';
                  e.currentTarget.style.gap = '10px';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#F8FAFC';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.25)';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                  e.currentTarget.style.gap = '6px';
                }}
              >
                Get QuickAssist &gt;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
