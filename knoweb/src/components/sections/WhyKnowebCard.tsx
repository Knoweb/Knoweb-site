'use client';

import Link from 'next/link';

export default function WhyKnowebCard() {
  return (
    <section
      className="kw-section-surface"
      style={{
        paddingTop: '36px',
        paddingBottom: '36px',
        background: 'var(--bg-surface)',
        transition: 'background 0.3s ease',
      }}
    >
      <div className="container-max">
        {/* Outlined Container Box as in Wireframe Part 2 */}
        <div
          className="kw-card-container"
          style={{
            background: 'var(--bg-card)',
            borderRadius: '16px',
            border: '1px solid var(--border)',
            padding: '38px 36px',
            transition: 'all 0.25s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'rgba(0, 174, 239, 0.45)';
            e.currentTarget.style.boxShadow =
              '0 8px 30px rgba(0, 0, 0, 0.25), 0 0 15px rgba(0, 174, 239, 0.08)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--border)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          <div
            className="section-eyebrow"
            style={{
              fontFamily: "var(--font-sans), 'Inter', sans-serif",
              fontSize: '0.8125rem',
              fontWeight: 600,
              color: '#0066FF',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '8px',
            }}
          >
            WHY KNOWEB?
          </div>

          <h2
            className="kw-heading"
            style={{
              fontFamily: "var(--font-heading), 'Plus Jakarta Sans', sans-serif",
              fontSize: 'clamp(1.4rem, 2.3vw, 1.85rem)',
              fontWeight: 700,
              color: 'var(--text-primary)',
              letterSpacing: '-0.025em',
              lineHeight: 1.2,
              marginBottom: '12px',
            }}
          >
            Practical technology shaped around business requirements.
          </h2>

          <p
            className="kw-subheading"
            style={{
              fontFamily: "var(--font-sans), 'Inter', sans-serif",
              fontSize: '0.96rem',
              fontWeight: 400,
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
              letterSpacing: '-0.005em',
              maxWidth: '820px',
              marginBottom: '24px',
            }}
          >
            We focus on understanding business requirements and providing practical technology
            solutions — from ready-to-use software and customized systems to improving and supporting
            existing applications.
          </p>

          <div>
            <Link
              href="/about"
              className="kw-link"
              style={{
                fontFamily: "var(--font-sans), 'Inter', sans-serif",
                fontWeight: 500,
                letterSpacing: '-0.01em',
                fontSize: '1rem',
              }}
            >
              About Knoweb &gt;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
