'use client';

import Link from 'next/link';
import AnimatedKnowebLogo from '@/components/ui/AnimatedKnowebLogo';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useSyncExternalStore } from 'react';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'SaaS', href: '/saas' },
  { label: 'ERP', href: '/erp' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Services', href: '/services' },
  { label: 'Blogs', href: '/blogs' },
  { label: 'QuickAssist', href: '/quickassist' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const themeListeners = new Set<() => void>();

function subscribeTheme(callback: () => void) {
  themeListeners.add(callback);
  return () => {
    themeListeners.delete(callback);
  };
}

function getThemeSnapshot(): 'light' | 'dark' {
  if (typeof document === 'undefined') return 'dark';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function getThemeServerSnapshot(): 'light' | 'dark' {
  return 'dark';
}

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getThemeServerSnapshot);

  const toggleTheme = () => {
    const isDark = document.documentElement.classList.contains('dark');
    const nextTheme = isDark ? 'light' : 'dark';
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.setAttribute('data-theme', 'light');
    }
    try {
      localStorage.setItem('knoweb-theme', nextTheme);
    } catch {
      // ignore
    }
    themeListeners.forEach((listener) => listener());
  };

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 900) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      {/* ── Dark Navy Navbar matching Wireframe exactly ── */}
      <header
        className="site-header"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          background: '#0D203B',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.15)',
        }}
      >
        <div
          className="container-max"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '62px',
          }}
        >
          {/* Logo — Official Knoweb brand logo */}
          <Link
            href="/"
            className="header-logo-link"
            style={{
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              flexShrink: 0,
            }}
          >
            <AnimatedKnowebLogo
              size="md"
              width={160}
              height={37}
              priority
            />
          </Link>

          {/* Desktop Nav Links — Home, SaaS, ERP, Solutions, Services, QuickAssist, About, Contact */}
          <nav
            className="nav-desktop"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '24px',
            }}
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  style={{
                    fontFamily: "var(--font-sans), 'Inter', sans-serif",
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    fontWeight: isActive ? 600 : 500,
                    letterSpacing: '-0.01em',
                    color: isActive ? '#FFFFFF' : '#CBD5E1',
                    transition: 'color 0.18s ease',
                    position: 'relative',
                    padding: '6px 0',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#FFFFFF';
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.color = '#CBD5E1';
                    }
                  }}
                >
                  {link.label}
                  {isActive && (
                    <span
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: '2px',
                        background: '#38BDF8',
                        borderRadius: '2px',
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Header Controls (Theme Toggle & Mobile Menu) */}
          <div
            className="header-controls"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              flexShrink: 0,
            }}
          >
            {/* Theme Toggle Pill Switch (White Styled Sliding Switch) */}
            <button
              onClick={toggleTheme}
              type="button"
              role="switch"
              aria-checked={theme === 'dark'}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              style={{
                position: 'relative',
                display: 'inline-flex',
                alignItems: 'center',
                width: '48px',
                height: '26px',
                borderRadius: '999px',
                background: theme === 'dark' ? 'rgba(7, 16, 32, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                border: '1.5px solid #FFFFFF',
                padding: '2px',
                cursor: 'pointer',
                flexShrink: 0,
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: theme === 'dark'
                  ? '0 0 10px rgba(255, 255, 255, 0.2), inset 0 2px 4px rgba(0, 0, 0, 0.4)'
                  : '0 2px 8px rgba(0, 0, 0, 0.15), 0 0 12px rgba(255, 255, 255, 0.4)',
                outline: 'none',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0 16px rgba(255, 255, 255, 0.5)';
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = theme === 'dark'
                  ? '0 0 10px rgba(255, 255, 255, 0.2), inset 0 2px 4px rgba(0, 0, 0, 0.4)'
                  : '0 2px 8px rgba(0, 0, 0, 0.15), 0 0 12px rgba(255, 255, 255, 0.4)';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              {/* Sliding Circular Knob with Ring & White Icon matching reference */}
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  border: theme === 'dark' ? '2px solid #FFFFFF' : '2px solid #0D203B',
                  background: theme === 'dark' ? 'transparent' : '#0D203B',
                  color: '#FFFFFF',
                  transform: theme === 'dark' ? 'translateX(2px)' : 'translateX(22px)',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  boxShadow: theme === 'dark' ? '0 0 8px rgba(255, 255, 255, 0.5)' : '0 2px 4px rgba(0, 0, 0, 0.2)',
                }}
              >
                {theme === 'dark' ? (
                  /* White Crescent Moon */
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="#FFFFFF">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                ) : (
                  /* Sun Icon */
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="#FFFFFF">
                    <circle cx="12" cy="12" r="4" />
                    <path
                      d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              className="mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation menu"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '6px',
                color: '#FFFFFF',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                {mobileOpen ? (
                  <path
                    d="M6 18L18 6M6 6l12 12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ) : (
                  <path
                    d="M4 6h16M4 12h16M4 18h16"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          style={{
            position: 'fixed',
            top: '62px',
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.6)',
            zIndex: 999,
          }}
          onClick={() => setMobileOpen(false)}
        >
          <div
            style={{
              background: '#0D203B',
              width: '100%',
              maxHeight: 'calc(100vh - 62px)',
              overflowY: 'auto',
              padding: '20px 24px 32px',
              borderBottom: '1px solid rgba(30, 41, 59, 0.8)',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {navLinks.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    style={{
                      fontFamily: "var(--font-sans), 'Inter', sans-serif",
                      textDecoration: 'none',
                      fontSize: '1rem',
                      fontWeight: isActive ? 600 : 500,
                      letterSpacing: '-0.01em',
                      padding: '12px 14px',
                      borderRadius: '8px',
                      color: isActive ? '#38BDF8' : '#F1F5F9',
                      background: isActive ? 'rgba(56, 189, 248, 0.1)' : 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <span>{link.label}</span>
                    <span style={{ color: 'rgba(255, 255, 255, 0.4)', fontSize: '0.85rem' }}>→</span>
                  </Link>
                );
              })}
            </div>

            {/* Mobile Drawer Theme Switcher */}
            <div
              style={{
                marginTop: '16px',
                paddingTop: '16px',
                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span style={{ color: '#CBD5E1', fontSize: '0.9rem', fontWeight: 500 }}>
                Theme: <strong style={{ color: '#FFFFFF' }}>{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</strong>
              </span>
              <button
                onClick={toggleTheme}
                type="button"
                role="switch"
                aria-checked={theme === 'dark'}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                style={{
                  position: 'relative',
                  display: 'inline-flex',
                  alignItems: 'center',
                  width: '52px',
                  height: '28px',
                  borderRadius: '999px',
                  background: theme === 'dark' ? 'rgba(7, 16, 32, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                  border: '1.5px solid #FFFFFF',
                  padding: '2px',
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  boxShadow: theme === 'dark'
                    ? '0 0 10px rgba(255, 255, 255, 0.2), inset 0 2px 4px rgba(0, 0, 0, 0.4)'
                    : '0 2px 8px rgba(0, 0, 0, 0.15), 0 0 12px rgba(255, 255, 255, 0.4)',
                  outline: 'none',
                }}
              >
                <span
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    border: theme === 'dark' ? '2px solid #FFFFFF' : '2px solid #0D203B',
                    background: theme === 'dark' ? 'transparent' : '#0D203B',
                    color: '#FFFFFF',
                    transform: theme === 'dark' ? 'translateX(2px)' : 'translateX(24px)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    boxShadow: theme === 'dark' ? '0 0 8px rgba(255, 255, 255, 0.5)' : '0 2px 4px rgba(0, 0, 0, 0.2)',
                  }}
                >
                  {theme === 'dark' ? (
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="#FFFFFF">
                      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                    </svg>
                  ) : (
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="#FFFFFF">
                      <circle cx="12" cy="12" r="4" />
                      <path
                        d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
                        stroke="#FFFFFF"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header responsive styling */}
      <style>{`
        @media (max-width: 900px) {
          .nav-desktop { display: none !important; }
          .mobile-toggle { display: flex !important; }
        }
        @media (min-width: 901px) {
          .mobile-toggle { display: none !important; }
        }
        @media (max-width: 767px) {
          .site-header {
            border-bottom: 1px solid rgba(30, 41, 59, 0.8) !important;
          }
        }
        @media (max-width: 600px) {
          .header-logo-link {
            transform: scale(0.82);
            transform-origin: left center;
          }
          .header-controls {
            gap: 6px !important;
          }
        }
      `}</style>
    </>
  );
}
