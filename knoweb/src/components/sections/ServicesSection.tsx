'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Code2, Cpu, Wrench, ArrowRight } from 'lucide-react';

interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  bullets: string[];
  tag: string;
  image: string;
  accent: string;
}

const services: ServiceItem[] = [
  {
    id: 'web-dev',
    number: '01',
    title: 'Website Development & E-Commerce',
    category: 'Core Digital Presence',
    summary: 'Custom corporate websites and high-converting online stores.',
    description: 'We design and engineer fast, modern, and mobile-responsive websites and online stores that establish credibility and convert visitors into clients.',
    bullets: ['Custom corporate layouts', 'PayHere & Direct Bank gateways', 'Technical SEO architecture'],
    tag: 'Next.js & React',
    image: '/card1.jpg',
    accent: '#0066FF',
  },
  {
    id: 'custom-dev',
    number: '02',
    title: 'Custom Software Development',
    category: 'Enterprise Engineering',
    summary: 'Tailor-made portals and multi-user workflow systems.',
    description: 'Purpose-built software created around your unique business workflows, reporting requirements, and compliance rules.',
    bullets: ['Internal workflow systems', 'Role-based access & audits', 'Scalable cloud databases'],
    tag: 'Cloud & Database',
    image: '/card3.jpg',
    accent: '#0284C7',
  },
  {
    id: 'web-takeover',
    number: '03',
    title: 'Website Takeover & Management',
    category: 'Rescue & Recovery',
    summary: 'Safe agency transition, emergency fixes, and ongoing upkeep.',
    description: 'When your existing agency or developer is unreachable, unresponsive, or unable to deliver, Knoweb assumes management safely.',
    bullets: ['Secure DNS & hosting transfer', 'Security audits & patching', 'Layout & speed optimization'],
    tag: 'Security & DNS',
    image: '/card2.jpg',
    accent: '#38BDF8',
  },
  {
    id: 'modernization',
    number: '04',
    title: 'Existing Software Modernization',
    category: 'Architecture Upgrade',
    summary: 'Upgrading legacy codebases without losing historical data.',
    description: 'Upgrade legacy systems without discarding years of business data. We evaluate codebases and incrementally modernize architecture.',
    bullets: ['Codebase architecture audit', 'Modern desktop/tablet UI', 'Database optimization'],
    tag: 'Refactoring & Scale',
    image: '/card4.jpg',
    accent: '#6366F1',
  },
  {
    id: 'maintenance',
    number: '05',
    title: 'Regular Maintenance & Support',
    category: 'Continuous SLA Support',
    summary: 'Reliable helpdesk, offsite daily backups, and preventive care.',
    description: 'Dependable post-launch support and regular upkeep to prevent costly downtime and keep your systems operating smoothly.',
    bullets: ['Guaranteed response helpdesk', 'Automated offsite backups', 'Continuous uptime monitoring'],
    tag: '24/7 Monitoring',
    image: '/card5.jpg',
    accent: '#8B5CF6',
  },
  {
    id: 'digital-marketing',
    number: '06',
    title: 'Digital Marketing & Social Media',
    category: 'Audience Growth',
    summary: 'Technical SEO, targeted PPC ads, and corporate branding.',
    description: 'Targeted digital marketing strategies designed to increase reach, generate verified inquiries, and maintain consistent brand positioning.',
    bullets: ['High-intent SEO ranking', 'Targeted PPC & social ads', 'Conversion rate optimization'],
    tag: 'SEO & Ads',
    image: '/audience.jpg',
    accent: '#EC4899',
  },
  {
    id: 'integration',
    number: '07',
    title: 'System Integration & Automation',
    category: 'Connected Ecosystems',
    summary: 'Connecting POS, ERP, CRM, and SMS/WhatsApp notification bots.',
    description: 'Eliminate manual data re-entry and fragmented spreadsheets by connecting your sales, accounting, POS, and third-party tools.',
    bullets: ['Custom API development', 'Automated POS & ERP sync', 'Automated WhatsApp bots'],
    tag: 'APIs & Webhooks',
    image: '/solution.jpg',
    accent: '#10B981',
  },
];

export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState<string>('web-dev');
  const [mobileExpandedService, setMobileExpandedService] = useState<string>('web-dev');
  const [activeCategory, setActiveCategory] = useState<'core' | 'support'>('core');
  const activeService = services.find((s) => s.id === activeTab) || services[0];

  const coreServices = services.filter((s) => ['web-dev', 'custom-dev', 'modernization', 'integration'].includes(s.id));
  const supportServices = services.filter((s) => ['web-takeover', 'maintenance', 'digital-marketing'].includes(s.id));
  const visibleMobileServices = activeCategory === 'core' ? coreServices : supportServices;

  return (
    <section
      className="kw-section-base"
      style={{
        paddingTop: '64px',
        paddingBottom: '72px',
        background: 'var(--bg-base)',
        transition: 'background 0.3s ease',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="container-max" style={{ position: 'relative', zIndex: 2 }}>
        {/* Section Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '20px',
            marginBottom: '36px',
          }}
        >
          <div>
            <div
              className="section-eyebrow"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.8125rem',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#0066FF',
                marginBottom: '8px',
                fontFamily: "var(--font-sans), 'Inter', sans-serif",
              }}
            >
              <Code2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              DEVELOPMENT, REVAMPS &amp; MAINTENANCE
            </div>
            <h2
              className="kw-heading"
              style={{
                fontFamily: "var(--font-heading), 'Plus Jakarta Sans', sans-serif",
                fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                fontWeight: 700,
                color: 'var(--text-primary)',
                letterSpacing: '-0.025em',
                lineHeight: 1.2,
                margin: '0 0 6px',
              }}
            >
              Specialized Engineering Services
            </h2>
            <p
              className="kw-subheading hidden md:block"
              style={{
                fontFamily: "var(--font-sans), 'Inter', sans-serif",
                fontSize: '1rem',
                fontWeight: 400,
                lineHeight: 1.6,
                letterSpacing: '-0.005em',
                color: 'var(--text-secondary)',
                margin: 0,
                maxWidth: '560px',
              }}
            >
              Select any capability on the left to inspect architecture, deliverables, and implementation blueprints in real time.
            </p>
            <p
              className="kw-subheading block md:hidden"
              style={{
                fontFamily: "var(--font-sans), 'Inter', sans-serif",
                fontSize: '0.95rem',
                fontWeight: 400,
                lineHeight: 1.55,
                letterSpacing: '-0.005em',
                color: 'var(--text-secondary)',
                margin: 0,
              }}
            >
              Tap any capability below to inspect architecture, deliverables, and implementation blueprints.
            </p>
          </div>

          <Link
            href="/services"
            className="hidden md:inline-flex"
            style={{
              textDecoration: 'none',
              alignItems: 'center',
              gap: '8px',
              fontWeight: 600,
              fontSize: '0.92rem',
              color: '#0066FF',
              padding: '10px 20px',
              borderRadius: '999px',
              background: 'rgba(0, 102, 255, 0.08)',
              border: '1px solid rgba(0, 102, 255, 0.2)',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#0066FF';
              e.currentTarget.style.color = '#FFFFFF';
              e.currentTarget.style.transform = 'translateX(4px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(0, 102, 255, 0.08)';
              e.currentTarget.style.color = '#0066FF';
              e.currentTarget.style.transform = 'translateX(0)';
            }}
          >
            <span>Explore All 7 Services</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </Link>
        </div>

        {/* ── Mobile View: Tabs + Interactive Accordion List ── */}
        <div className="block md:hidden mb-6">
          {/* Underline Category Tabs */}
          <div className="grid grid-cols-2 border-b border-slate-200 mb-4">
            <button
              type="button"
              onClick={() => {
                setActiveCategory('core');
                setMobileExpandedService('web-dev');
              }}
              className={`flex items-center justify-center gap-1.5 py-2.5 text-xs sm:text-sm whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                activeCategory === 'core'
                  ? 'border-b-2 border-blue-600 text-blue-600 font-semibold'
                  : 'text-slate-500 font-medium'
              }`}
              style={{ background: 'transparent' }}
            >
              <Cpu className="w-4 h-4 shrink-0" />
              <span>Core Engineering</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('support');
                setMobileExpandedService('web-takeover');
              }}
              className={`flex items-center justify-center gap-1.5 py-2.5 text-xs sm:text-sm whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                activeCategory === 'support'
                  ? 'border-b-2 border-blue-600 text-blue-600 font-semibold'
                  : 'text-slate-500 font-medium'
              }`}
              style={{ background: 'transparent' }}
            >
              <Wrench className="w-4 h-4 shrink-0" />
              <span>Maintenance &amp; Support</span>
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {visibleMobileServices.map((item) => {
              const isExpanded = mobileExpandedService === item.id;

              return (
                <div
                  key={item.id}
                  style={{
                    background: 'var(--bg-card)',
                    borderRadius: '14px',
                    border: isExpanded ? `1.5px solid ${item.accent}` : '1px solid var(--border)',
                    overflow: 'hidden',
                    transition: 'all 0.25s ease',
                    boxShadow: isExpanded ? `0 8px 24px -4px ${item.accent}25` : 'none',
                  }}
                >
                  {/* Accordion Row Header */}
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpandedService(isExpanded ? '' : item.id)
                    }
                    style={{
                      width: '100%',
                      padding: '15px 16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      background: 'none',
                      border: 'none',
                      textAlign: 'left',
                      cursor: 'pointer',
                      gap: '12px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                      <span
                        style={{
                          fontSize: '0.86rem',
                          fontWeight: 700,
                          fontFamily: "var(--font-sans), 'Inter', sans-serif",
                          fontVariantNumeric: 'tabular-nums',
                          color: isExpanded ? item.accent : 'var(--text-secondary)',
                        }}
                      >
                        {item.number}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--font-heading), 'Plus Jakarta Sans', sans-serif",
                          fontSize: '0.94rem',
                          fontWeight: 600,
                          color: 'var(--text-primary)',
                          letterSpacing: '-0.015em',
                          lineHeight: 1.3,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {item.title}
                      </span>
                    </div>

                    {/* Toggle Chevron */}
                    <div
                      style={{
                        width: '26px',
                        height: '26px',
                        borderRadius: '50%',
                        background: isExpanded ? item.accent : 'var(--bg-card-alt)',
                        color: isExpanded ? '#FFFFFF' : 'var(--text-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        style={{
                          transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.25s ease',
                        }}
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </div>
                  </button>

                  {/* Collapsible Content */}
                  {isExpanded && (
                    <div
                      style={{
                        padding: '0 16px 18px',
                        borderTop: '1px solid var(--border)',
                        paddingTop: '14px',
                      }}
                    >
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '4px 10px',
                          borderRadius: '999px',
                          background: 'rgba(0, 102, 255, 0.08)',
                          color: item.accent,
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                          marginBottom: '10px',
                        }}
                      >
                        <span
                          style={{
                            width: '5px',
                            height: '5px',
                            borderRadius: '50%',
                            background: item.accent,
                          }}
                        />
                        {item.category}
                      </div>

                      <p
                        style={{
                          fontFamily: "var(--font-sans), 'Inter', sans-serif",
                          fontSize: '0.88rem',
                          fontWeight: 400,
                          lineHeight: 1.55,
                          color: 'var(--text-secondary)',
                          margin: '0 0 14px',
                        }}
                      >
                        {item.description}
                      </p>

                      {/* Bullets List */}
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '6px',
                          marginBottom: '18px',
                        }}
                      >
                        {item.bullets.map((b, idx) => (
                          <div
                            key={idx}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '8px',
                              fontSize: '0.84rem',
                              color: 'var(--text-primary)',
                            }}
                          >
                            <svg
                              width="12"
                              height="12"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke={item.accent}
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              style={{ flexShrink: 0 }}
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>

                      {/* Action Button */}
                      <Link
                        href={`/services#${item.id}`}
                        style={{
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px',
                          padding: '11px 18px',
                          borderRadius: '8px',
                          background: item.accent,
                          color: '#FFFFFF',
                          fontWeight: 600,
                          fontSize: '0.86rem',
                          boxShadow: `0 4px 14px ${item.accent}40`,
                          width: '100%',
                          boxSizing: 'border-box',
                        }}
                      >
                        <span>Discuss {item.title}</span>
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}

            {/* If Support tab is active, show the Notice callout card right below the support services */}
            {activeCategory === 'support' && (
              <div
                style={{
                  padding: '14px 16px',
                  background: 'rgba(0, 102, 255, 0.05)',
                  borderRadius: '12px',
                  border: '1px solid rgba(0, 102, 255, 0.18)',
                  fontSize: '0.84rem',
                  color: 'var(--text-secondary)',
                  marginTop: '4px',
                }}
              >
                <div style={{ marginBottom: '8px', lineHeight: 1.5 }}>
                  <strong style={{ color: 'var(--text-primary)' }}>Notice regarding existing systems:</strong> Existing-system work is subject to technical assessment, access and agreed scope.
                </div>
                <Link
                  href="/quickassist"
                  style={{
                    textDecoration: 'none',
                    color: '#0066FF',
                    fontWeight: 700,
                    fontSize: '0.84rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <span>Start with QuickAssist &gt;</span>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Bottom Outlined CTA Button */}
          <Link
            href="/services"
            className="md:hidden mt-4 w-full py-3 px-4 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 text-sm font-semibold flex items-center justify-between no-underline"
            style={{ padding: '12px 16px' }}
          >
            <span>Explore All 7 Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* ── Desktop View: Modern Interactive Showcase with Animated Glowing Border ── */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(320px, 1.15fr) minmax(360px, 1.25fr)',
            gap: '24px',
            marginBottom: '28px',
            alignItems: 'stretch',
          }}
          className="showcase-grid-layout hidden md:grid"
        >
          {/* Left Column: Interactive Navigation Cards List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {services.map((item) => {
              const isActive = activeTab === item.id;

              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setActiveTab(item.id)}
                  onClick={() => setActiveTab(item.id)}
                  className={`service-tab-card ${isActive ? 'is-active-tab' : ''}`}
                  style={{
                    position: 'relative',
                    borderRadius: '16px',
                    padding: isActive ? '2px' : '1px',
                    cursor: 'pointer',
                    transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                    transform: isActive ? 'translateX(6px)' : 'translateX(0)',
                    background: isActive ? 'transparent' : 'var(--border)',
                    boxShadow: isActive
                      ? `0 12px 30px -8px rgba(0, 102, 255, 0.2), 0 0 20px ${item.accent}25`
                      : 'none',
                    overflow: isActive ? 'hidden' : 'visible',
                  }}
                >
                  {/* Animated Continuous Rotating Gradient Border for Active Card */}
                  {isActive && (
                    <div
                      className="animated-border-spinner"
                      style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        width: '650px',
                        height: '650px',
                        background: `conic-gradient(from 0deg, transparent 0deg 200deg, ${item.accent}30 250deg, ${item.accent} 310deg, #60A5FA 345deg, #FFFFFF 355deg, ${item.accent} 360deg)`,
                        animation: 'spinBorder 3.5s linear infinite',
                        zIndex: 1,
                        pointerEvents: 'none',
                      }}
                    />
                  )}

                  {/* Inner Content Card (clipped over the animated border) */}
                  <div
                    style={{
                      position: 'relative',
                      zIndex: 2,
                      padding: '16px 20px',
                      borderRadius: isActive ? '14px' : '15px',
                      background: 'var(--bg-card)',
                      height: '100%',
                      boxSizing: 'border-box',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      borderLeft: isActive ? `3.5px solid ${item.accent}` : 'none',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span
                        style={{
                          fontSize: '0.85rem',
                          fontWeight: 600,
                          fontFamily: "var(--font-sans), 'Inter', sans-serif",
                          fontVariantNumeric: 'tabular-nums',
                          color: isActive ? item.accent : 'var(--text-secondary)',
                          opacity: isActive ? 1 : 0.6,
                        }}
                      >
                        {item.number}
                      </span>

                      <div>
                        <h4
                          style={{
                            fontFamily: "var(--font-heading), 'Plus Jakarta Sans', sans-serif",
                            fontSize: '0.98rem',
                            fontWeight: 600,
                            letterSpacing: '-0.015em',
                            lineHeight: 1.3,
                            color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                            margin: 0,
                            transition: 'color 0.2s',
                          }}
                        >
                          {item.title}
                        </h4>
                        <p
                          style={{
                            fontFamily: "var(--font-sans), 'Inter', sans-serif",
                            fontSize: '0.82rem',
                            fontWeight: 400,
                            lineHeight: 1.6,
                            letterSpacing: '-0.005em',
                            color: 'var(--text-secondary)',
                            margin: '3px 0 0',
                            opacity: isActive ? 0.9 : 0.7,
                          }}
                        >
                          {item.summary}
                        </p>
                      </div>
                    </div>

                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 600,
                        padding: '3px 10px',
                        borderRadius: '999px',
                        background: isActive ? `${item.accent}15` : 'rgba(0,0,0,0.03)',
                        color: isActive ? item.accent : 'var(--text-secondary)',
                        whiteSpace: 'nowrap',
                        border: '1px solid var(--border)',
                      }}
                    >
                      {item.tag}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Floating 3D Glassmorphic Visual Stage with Animated Glowing Border */}
          <div
            style={{
              position: 'relative',
              borderRadius: '24px',
              padding: '2px',
              overflow: 'hidden',
              boxShadow: `0 30px 60px -15px rgba(0, 0, 0, 0.4), 0 0 30px ${activeService.accent}25`,
              display: 'flex',
            }}
          >
            {/* Animated Continuous Rotating Gradient Border for the Stage */}
            <div
              key={`stage-border-${activeService.id}`}
              className="animated-stage-spinner"
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: '1400px',
                height: '1400px',
                background: `conic-gradient(from 0deg, transparent 0deg 220deg, ${activeService.accent}30 260deg, ${activeService.accent} 310deg, #60A5FA 345deg, #FFFFFF 355deg, ${activeService.accent} 360deg)`,
                animation: 'spinBorder 4.5s linear infinite',
                zIndex: 1,
                pointerEvents: 'none',
              }}
            />

            {/* Inner Glassmorphic Visual Stage */}
            <div
              style={{
                position: 'relative',
                zIndex: 2,
                borderRadius: '22px',
                overflow: 'hidden',
                background: '#0B1120',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: 'clamp(28px, 3.5vw, 42px)',
                minHeight: '480px',
                width: '100%',
                boxSizing: 'border-box',
              }}
            >
              {/* Background Floating Art Image */}
              <div
                key={activeService.id}
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: `url(${activeService.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  filter: 'brightness(0.65) contrast(1.1)',
                  animation: 'zoomFloat 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
                  transition: 'all 0.5s ease',
                }}
              />

              {/* Glassmorphic Gradient Overlay */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(11,17,32,0.55) 0%, rgba(11,17,32,0.85) 60%, rgba(11,17,32,0.98) 100%)',
                  pointerEvents: 'none',
                }}
              />

              {/* Top Pill & Category */}
              <div style={{ position: 'relative', zIndex: 3 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '20px',
                  }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '6px 14px',
                      borderRadius: '999px',
                      background: 'rgba(255, 255, 255, 0.1)',
                      backdropFilter: 'blur(12px)',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      color: '#FFFFFF',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                    }}
                  >
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: activeService.accent }} />
                    {activeService.category}
                  </div>

                  <div
                    style={{
                      fontSize: '1rem',
                      fontWeight: 700,
                      fontFamily: "var(--font-sans), 'Inter', sans-serif",
                      fontVariantNumeric: 'tabular-nums',
                      color: activeService.accent,
                    }}
                  >
                    {activeService.number} / 07
                  </div>
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontFamily: "var(--font-heading), 'Plus Jakarta Sans', sans-serif",
                    fontSize: 'clamp(1.5rem, 2.5vw, 2.1rem)',
                    fontWeight: 600,
                    letterSpacing: '-0.015em',
                    lineHeight: 1.3,
                    color: '#FFFFFF',
                    margin: '0 0 14px',
                    textShadow: '0 2px 10px rgba(0,0,0,0.5)',
                  }}
                >
                  {activeService.title}
                </h3>

                {/* Description */}
                <p
                  style={{
                    fontFamily: "var(--font-sans), 'Inter', sans-serif",
                    fontSize: '0.98rem',
                    fontWeight: 400,
                    lineHeight: 1.6,
                    letterSpacing: '-0.005em',
                    color: '#CBD5E1',
                    margin: '0 0 24px',
                    maxWidth: '540px',
                  }}
                >
                  {activeService.description}
                </p>

                {/* Bullets Grid */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    marginBottom: '32px',
                  }}
                >
                  {activeService.bullets.map((b, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        fontSize: '0.92rem',
                        color: '#F1F5F9',
                        background: 'rgba(255, 255, 255, 0.08)',
                        backdropFilter: 'blur(10px)',
                        padding: '10px 16px',
                        borderRadius: '10px',
                        border: '1px solid rgba(255, 255, 255, 0.12)',
                      }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={activeService.accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom CTA Button */}
              <div
                style={{
                  position: 'relative',
                  zIndex: 3,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '16px',
                  paddingTop: '20px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.12)',
                }}
              >
                <div style={{ fontSize: '0.86rem', color: '#94A3B8' }}>
                  Delivery Scope &amp; Architecture Ready
                </div>

                <Link
                  href={`/services#${activeService.id}`}
                  style={{
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px 26px',
                    borderRadius: '999px',
                    background: activeService.accent,
                    color: '#FFFFFF',
                    fontWeight: 700,
                    fontSize: '0.92rem',
                    boxShadow: `0 6px 20px ${activeService.accent}60`,
                    transition: 'all 0.2s ease',
                  }}
                >
                  <span>Discuss {activeService.title}</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Notice bottom callout (Desktop) */}
        <div
          className="hidden md:flex"
          style={{
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            padding: '14px 20px',
            background: 'rgba(0, 102, 255, 0.04)',
            borderRadius: '12px',
            border: '1px solid rgba(0, 102, 255, 0.15)',
            fontSize: '0.88rem',
            color: 'var(--text-secondary)',
          }}
        >
          <div>
            <strong style={{ color: 'var(--text-primary)' }}>Notice regarding existing systems:</strong> Existing-system work is subject to technical assessment, access and agreed scope.
          </div>
          <Link
            href="/quickassist"
            style={{
              textDecoration: 'none',
              color: '#0066FF',
              fontWeight: 700,
              fontSize: '0.88rem',
              whiteSpace: 'nowrap',
            }}
          >
            Start with QuickAssist &gt;
          </Link>
        </div>
      </div>

      <style jsx global>{`
        @keyframes spinBorder {
          0% {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          100% {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        @keyframes zoomFloat {
          0% {
            opacity: 0.6;
            transform: scale(1.08);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }

        @media (max-width: 900px) {
          .showcase-grid-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
