'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface SaaSProduct {
  id: string;
  title: string;
  description: string;
  url: string;
  isExternal: boolean;
  logoLight?: string;
  logoDark?: string;
  icon?: 'pharmacy' | 'invoicing';
}

const saasProducts: SaaSProduct[] = [
  {
    id: 'ginum',
    title: 'Ginum',
    description: 'Accounting & finance',
    url: 'http://ginumapps.com/',
    isExternal: true,
    logoLight: '/logos/ginum.png',
    logoDark: '/logos/ginum-dark.png',
  },
  {
    id: 'pirisahr',
    title: 'PirisaHR',
    description: 'Human resources',
    url: 'https://pirisahr.com/',
    isExternal: true,
    logoLight: '/logos/pirisahr.png',
    logoDark: '/logos/pirisahr-dark.png',
  },
  {
    id: 'anawuma',
    title: 'Anawuma',
    description: 'Order management',
    url: 'https://anawuma.com/',
    isExternal: true,
    logoLight: '/logos/anawuma.png',
    logoDark: '/logos/anawuma-dark.png',
  },
  {
    id: 'thanayama',
    title: 'Thanayama',
    description: 'Hospitality operations',
    url: 'https://thanayama.com/',
    isExternal: true,
    logoLight: '/logos/thanayama.png',
    logoDark: '/logos/thanayama-dark.png',
  },
  {
    id: 'pharmacy',
    title: 'Pharmacy',
    description: 'Pharmacy & stock',
    url: '/saas#pharmacy',
    isExternal: false,
    icon: 'pharmacy',
  },
  {
    id: 'invoicing',
    title: 'Invoicing',
    description: 'Billing administration',
    url: '/saas#invoicing',
    isExternal: false,
    icon: 'invoicing',
  },
];

export default function SaaSProductsSection() {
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
        {/* Section Header */}
        <div style={{ marginBottom: '24px' }}>
          <div
            className="section-eyebrow"
            style={{
              fontFamily: "var(--font-sans), 'Inter', sans-serif",
              fontSize: '0.8125rem',
              fontWeight: 600,
              color: '#0066FF',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '6px',
            }}
          >
            BUSINESS SOFTWARE &amp; SaaS PRODUCTS
          </div>
          <h2
            className="kw-heading"
            style={{
              fontFamily: "var(--font-heading), 'Plus Jakarta Sans', sans-serif",
              fontSize: 'clamp(1.45rem, 2.5vw, 2rem)',
              fontWeight: 700,
              color: 'var(--text-primary)',
              letterSpacing: '-0.025em',
              lineHeight: 1.2,
              margin: 0,
            }}
          >
            Ready-to-use applications for everyday business operations.
          </h2>
        </div>

        {/* ── Mobile View: 2x3 App-Icon Grid (App Store / Stripe Style) ── */}
        <div
          className="grid grid-cols-2 gap-3 mb-6 md:hidden"
        >
          {saasProducts.map((product) => {
            const mobileCard = (
              <div
                className="saas-mobile-app-card kw-card"
                style={{
                  background: 'var(--bg-card)',
                  borderRadius: '12px',
                  border: '1px solid var(--border)',
                  padding: '14px 12px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '128px',
                  boxSizing: 'border-box',
                  transition: 'all 0.2s ease',
                  position: 'relative',
                }}
              >
                {/* Top: Logo/Icon + Arrow */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '10px',
                  }}
                >
                  <div style={{ height: '32px', display: 'flex', alignItems: 'center' }}>
                    {product.logoLight ? (
                      <div style={{ display: 'inline-flex', alignItems: 'center' }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={product.logoLight}
                          alt={`${product.title} logo`}
                          className="saas-logo-light"
                          style={{
                            maxHeight: '26px',
                            maxWidth: '95px',
                            width: 'auto',
                            height: 'auto',
                            objectFit: 'contain',
                          }}
                        />
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={product.logoDark}
                          alt={`${product.title} logo`}
                          className="saas-logo-dark"
                          style={{
                            maxHeight: '26px',
                            maxWidth: '95px',
                            width: 'auto',
                            height: 'auto',
                            objectFit: 'contain',
                          }}
                        />
                      </div>
                    ) : product.icon === 'pharmacy' ? (
                      <div
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '8px',
                          background: 'rgba(16, 185, 129, 0.12)',
                          color: '#059669',
                          border: '1px solid rgba(16, 185, 129, 0.25)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <svg
                          width="17"
                          height="17"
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
                          width: '32px',
                          height: '32px',
                          borderRadius: '8px',
                          background: 'rgba(0, 87, 255, 0.12)',
                          color: '#0057FF',
                          border: '1px solid rgba(0, 87, 255, 0.25)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <svg
                          width="17"
                          height="17"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect width="16" height="20" x="4" y="2" rx="2" />
                          <line x1="8" x2="16" y1="6" y2="6" />
                          <line x1="8" x2="16" y1="10" y2="10" />
                          <line x1="8" x2="12" y1="14" y2="14" />
                        </svg>
                      </div>
                    )}
                  </div>

                  <span
                    style={{
                      color: '#00AEEF',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      opacity: 0.85,
                    }}
                  >
                    ↗
                  </span>
                </div>

                {/* Bottom: Title + Tagline */}
                <div>
                  <h3
                    className="kw-heading"
                    style={{
                      fontFamily: "var(--font-heading), 'Plus Jakarta Sans', sans-serif",
                      fontSize: '0.96rem',
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                      letterSpacing: '-0.015em',
                      margin: '0 0 2px 0',
                      lineHeight: 1.25,
                    }}
                  >
                    {product.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--font-sans), 'Inter', sans-serif",
                      fontSize: '0.74rem',
                      color: 'var(--text-secondary)',
                      margin: 0,
                      lineHeight: 1.35,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {product.description}
                  </p>
                </div>
              </div>
            );

            if (product.isExternal) {
              return (
                <a
                  key={product.id}
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
                  aria-label={`Open ${product.title} website`}
                >
                  {mobileCard}
                </a>
              );
            }

            return (
              <Link
                key={product.id}
                href={product.url}
                style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
                aria-label={`View ${product.title} details`}
              >
                {mobileCard}
              </Link>
            );
          })}
        </div>

        {/* ── Desktop View: 6 Cards Grid (3x2) ── */}
        <div
          className="hidden md:grid"
          style={{
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '20px',
            marginBottom: '24px',
          }}
        >
          {saasProducts.map((product) => {
            const cardContent = (
              <div
                className="saas-product-card kw-card"
                style={{
                  background: 'var(--bg-card)',
                  borderRadius: '12px',
                  border: '1px solid var(--border)',
                  padding: '24px 22px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '172px',
                  height: '100%',
                  boxSizing: 'border-box',
                  transition: 'all 0.25s ease',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--bg-card-hover)';
                  e.currentTarget.style.borderColor = 'rgba(0, 174, 239, 0.45)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow =
                    '0 8px 24px rgba(0, 174, 239, 0.12), 0 0 15px rgba(0, 174, 239, 0.08)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'var(--bg-card)';
                  e.currentTarget.style.borderColor = 'var(--border)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div>
                  {/* Logo Container */}
                  <div
                    style={{
                      height: '42px',
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: '14px',
                    }}
                  >
                    {product.logoLight ? (
                      <div style={{ display: 'inline-flex', alignItems: 'center' }}>
                        {/* Light Mode Logo */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={product.logoLight}
                          alt={`${product.title} logo`}
                          className="saas-logo-light"
                          style={{
                            maxHeight: '34px',
                            maxWidth: '145px',
                            width: 'auto',
                            height: 'auto',
                            objectFit: 'contain',
                          }}
                        />
                        {/* Dark Mode Logo */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={product.logoDark}
                          alt={`${product.title} logo`}
                          className="saas-logo-dark"
                          style={{
                            maxHeight: '34px',
                            maxWidth: '145px',
                            width: 'auto',
                            height: 'auto',
                            objectFit: 'contain',
                          }}
                        />
                      </div>
                    ) : product.icon === 'pharmacy' ? (
                      <div
                        style={{
                          width: '38px',
                          height: '38px',
                          borderRadius: '8px',
                          background: 'rgba(16, 185, 129, 0.12)',
                          color: '#059669',
                          border: '1px solid rgba(16, 185, 129, 0.25)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <svg
                          width="20"
                          height="20"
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
                          width: '38px',
                          height: '38px',
                          borderRadius: '8px',
                          background: 'rgba(0, 87, 255, 0.12)',
                          color: '#0057FF',
                          border: '1px solid rgba(0, 87, 255, 0.25)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect width="16" height="20" x="4" y="2" rx="2" />
                          <line x1="8" x2="16" y1="6" y2="6" />
                          <line x1="8" x2="16" y1="10" y2="10" />
                          <line x1="8" x2="12" y1="14" y2="14" />
                        </svg>
                      </div>
                    )}
                  </div>

                  <h3
                    className="kw-heading"
                    style={{
                      fontFamily: "var(--font-heading), 'Plus Jakarta Sans', sans-serif",
                      fontSize: '1.25rem',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                      letterSpacing: '-0.015em',
                      lineHeight: 1.3,
                      marginBottom: '6px',
                    }}
                  >
                    {product.title}
                  </h3>
                  <p
                    className="kw-subheading"
                    style={{
                      fontFamily: "var(--font-sans), 'Inter', sans-serif",
                      fontSize: '0.92rem',
                      fontWeight: 400,
                      color: 'var(--text-secondary)',
                      margin: 0,
                      lineHeight: 1.6,
                      letterSpacing: '-0.005em',
                    }}
                  >
                    {product.description}
                  </p>
                </div>

                <div style={{ marginTop: '18px' }}>
                  <span
                    className="kw-link inline-flex items-center gap-1.5 group"
                    style={{
                      fontFamily: "var(--font-sans), 'Inter', sans-serif",
                      color: '#00AEEF',
                      fontWeight: 500,
                      letterSpacing: '-0.01em',
                      fontSize: '0.9rem',
                    }}
                  >
                    View details
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            );

            if (product.isExternal) {
              return (
                <a
                  key={product.id}
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
                  aria-label={`Open ${product.title} website in new tab`}
                >
                  {cardContent}
                </a>
              );
            }

            return (
              <Link
                key={product.id}
                href={product.url}
                style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
                aria-label={`View ${product.title} details`}
              >
                {cardContent}
              </Link>
            );
          })}
        </div>

        {/* Bottom Link */}
        <div>
          <Link
            href="/saas"
            className="kw-link"
            style={{
              color: '#00AEEF',
              fontWeight: 700,
              fontSize: '1rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'gap 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.gap = '10px';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.gap = '6px';
            }}
          >
            Explore All SaaS Products &gt;
          </Link>
        </div>
      </div>
    </section>
  );
}
