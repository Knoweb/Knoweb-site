'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Sprout, ClipboardCheck, ThermometerSun, Server } from 'lucide-react';

function SolutionCardIcon({ id, accent }: { id: string; accent: string }) {
  const icon = (() => {
    switch (id) {
      case 'wewili':
        return <Sprout className="w-5 h-5" style={{ color: accent }} />;
      case 'inspection':
        return <ClipboardCheck className="w-5 h-5" style={{ color: accent }} />;
      case 'greenhouse':
        return <ThermometerSun className="w-5 h-5" style={{ color: accent }} />;
      case 'atm':
      default:
        return <Server className="w-5 h-5" style={{ color: accent }} />;
    }
  })();

  return (
    <motion.div
      animate={{ y: [0, -2.5, 0], scale: [1, 1.08, 1] }}
      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
    >
      {icon}
    </motion.div>
  );
}

interface SolutionBrief {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  badge: string;
  status: string;
  accent: string;
}

const solutions: SolutionBrief[] = [
  {
    id: 'wewili',
    title: 'Wewili Plantation Dashboard',
    shortTitle: 'Wewili Plantation',
    description: 'Plantation operations, field yields and management information in real-time.',
    badge: 'IoT Telemetry',
    status: 'Live Sensor Stream',
    accent: '#10B981',
  },
  {
    id: 'inspection',
    title: 'Inspection Dashboard',
    shortTitle: 'Inspection Audits',
    description: 'Digital inspection records, field observations, photographic audits and SLA follow-up.',
    badge: 'Offline Audit',
    status: 'Zero-Latency Sync',
    accent: '#0066FF',
  },
  {
    id: 'greenhouse',
    title: 'Greenhouse Monitoring',
    shortTitle: 'Greenhouse System',
    description: 'Automated environmental conditions, sensor logging, and smart climate control.',
    badge: 'Climate AI',
    status: 'Microclimate Alert',
    accent: '#06B6D4',
  },
  {
    id: 'atm',
    title: 'ATM Alarming System',
    shortTitle: 'ATM Alarming',
    description: 'Critical hardware telemetry, automated alarm triggers, and 24/7 security monitoring.',
    badge: '24/7 Uptime',
    status: 'Automated Response',
    accent: '#8B5CF6',
  },
];

export default function IndustrySolutionsSection() {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const handleScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const cardWidth = el.offsetWidth * 0.85 + 12;
    const index = Math.round(el.scrollLeft / cardWidth);
    setActiveSlide(Math.min(Math.max(index, 0), solutions.length - 1));
  };

  const scrollToSlide = (idx: number) => {
    const el = carouselRef.current;
    if (!el) return;
    const cardWidth = el.offsetWidth * 0.85 + 12;
    el.scrollTo({ left: idx * cardWidth, behavior: 'smooth' });
    setActiveSlide(idx);
  };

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
        {/* Outlined Container Box (Desktop only; borderless on mobile) */}
        <div
          className="kw-card-container border-0 p-0 bg-transparent shadow-none md:bg-[var(--bg-card)] md:rounded-2xl md:border md:border-[var(--border)] md:p-9 transition-all duration-250"
          onMouseEnter={(e) => {
            if (window.innerWidth >= 768) {
              e.currentTarget.style.borderColor = 'rgba(0, 174, 239, 0.45)';
              e.currentTarget.style.boxShadow =
                '0 8px 30px rgba(0, 0, 0, 0.25), 0 0 15px rgba(0, 174, 239, 0.08)';
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--border)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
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
              INDUSTRY &amp; OPERATIONAL SOLUTIONS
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
              Specialized applications and monitoring systems.
            </h2>
          </div>

          {/* ── Mobile View: Snap-Scroll Spotlight Cards Carousel (< 768px) ── */}
          <div className="block md:hidden mb-6">
            <div
              ref={carouselRef}
              onScroll={handleScroll}
              className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-3 no-scrollbar"
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
                WebkitOverflowScrolling: 'touch',
                paddingLeft: '2px',
                paddingRight: '2px',
              }}
            >
              {solutions.map((item, idx) => (
                <div
                  key={item.id}
                  className="w-[85%] shrink-0 snap-start rounded-none relative overflow-hidden shadow-sm"
                  style={{
                    padding: '2px',
                    borderRadius: 0,
                    minHeight: '205px',
                    boxSizing: 'border-box',
                  }}
                >
                  {/* Animated Colorful Rotating Border */}
                  <div
                    className="animate-border-spin pointer-events-none"
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      width: '200%',
                      height: '200%',
                      background: `conic-gradient(from 0deg, ${item.accent}, #00AEEF, #6366F1, ${item.accent})`,
                      zIndex: 0,
                    }}
                  />

                  {/* Inner Card Content */}
                  <div
                    className="relative z-10 w-full h-full rounded-none bg-white flex flex-col justify-between"
                    style={{
                      padding: '20px',
                      borderRadius: 0,
                      minHeight: '201px',
                      boxSizing: 'border-box',
                    }}
                  >
                  <div>
                    {/* Top Header Row with Animated Icon & Index */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <SolutionCardIcon id={item.id} accent={item.accent} />

                      <span
                        style={{
                          fontSize: '0.74rem',
                          fontWeight: 700,
                          color: 'var(--text-secondary)',
                          fontFamily: "var(--font-sans), 'Inter', sans-serif",
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        0{idx + 1} / 0{solutions.length}
                      </span>
                    </div>

                    {/* Title */}
                    <h3
                      style={{
                        fontFamily: "var(--font-heading), 'Plus Jakarta Sans', sans-serif",
                        fontSize: '1.18rem',
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                        letterSpacing: '-0.015em',
                        lineHeight: 1.3,
                        marginBottom: '6px',
                      }}
                    >
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p
                      style={{
                        fontFamily: "var(--font-sans), 'Inter', sans-serif",
                        fontSize: '0.86rem',
                        fontWeight: 400,
                        color: 'var(--text-secondary)',
                        lineHeight: 1.5,
                        letterSpacing: '-0.005em',
                        margin: 0,
                      }}
                    >
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom Action Link */}
                  <div style={{ marginTop: '18px' }}>
                    <Link
                      href={`/solutions#${item.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 no-underline"
                    >
                      <span>View system</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Animated Pill Pagination Dots */}
            <div className="flex items-center justify-center gap-1.5 mt-3 mb-4">
              {solutions.map((item, idx) => {
                const isCurrent = activeSlide === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    style={{
                      height: '6px',
                      width: isCurrent ? '24px' : '6px',
                      borderRadius: '9999px',
                      background: isCurrent ? '#0066FF' : 'rgba(148, 163, 184, 0.35)',
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                );
              })}
            </div>
          </div>

          {/* ── Desktop View: 4 Cards (2x2 Grid) (>= 768px) ── */}
          <div
            className="hidden md:grid"
            style={{
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '20px',
              marginBottom: '26px',
            }}
          >
            {solutions.map((item) => (
              <div
                key={item.id}
                className="kw-card"
                style={{
                  background: 'var(--bg-card-alt)',
                  borderRadius: '12px',
                  border: '1px solid var(--border)',
                  padding: '24px 22px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '120px',
                  transition: 'all 0.25s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--bg-card-hover)';
                  e.currentTarget.style.borderColor = 'rgba(0, 174, 239, 0.45)';
                  e.currentTarget.style.boxShadow =
                    '0 8px 24px rgba(0, 0, 0, 0.25), 0 0 15px rgba(0, 174, 239, 0.1)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'var(--bg-card-alt)';
                  e.currentTarget.style.borderColor = 'var(--border)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div>
                  <h3
                    className="kw-heading"
                    style={{
                      fontFamily: "var(--font-heading), 'Plus Jakarta Sans', sans-serif",
                      fontSize: '1.2rem',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                      letterSpacing: '-0.015em',
                      lineHeight: 1.3,
                      marginBottom: '4px',
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="kw-subheading"
                    style={{
                      fontFamily: "var(--font-sans), 'Inter', sans-serif",
                      fontSize: '0.88rem',
                      fontWeight: 400,
                      color: 'var(--text-secondary)',
                      margin: 0,
                      lineHeight: 1.6,
                      letterSpacing: '-0.005em',
                    }}
                  >
                    {item.description}
                  </p>
                </div>

                <div style={{ marginTop: '14px' }}>
                  <Link
                    href={`/solutions#${item.id}`}
                    className="kw-link"
                    style={{
                      fontFamily: "var(--font-sans), 'Inter', sans-serif",
                      fontWeight: 500,
                      letterSpacing: '-0.01em',
                      fontSize: '0.9rem',
                    }}
                  >
                    Explore solution &gt;
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Link inside Container */}
          {/* Mobile Bottom Outlined CTA Button */}
          <div className="block md:hidden mt-4">
            <Link
              href="/solutions"
              className="w-full py-3 px-4 rounded-xl border border-slate-200 bg-white text-slate-900 text-sm font-semibold flex items-center justify-between no-underline"
              style={{ padding: '12px 16px' }}
            >
              <span>Explore All Industry Solutions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Desktop Bottom Link */}
          <div className="hidden md:block pb-2">
            <Link
              href="/solutions"
              className="kw-link inline-flex items-center gap-1.5 group"
              style={{
                fontFamily: "var(--font-sans), 'Inter', sans-serif",
                fontWeight: 600,
                letterSpacing: '-0.01em',
                fontSize: '1rem',
                color: '#00AEEF',
              }}
            >
              <span>Explore Industry Solutions</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
