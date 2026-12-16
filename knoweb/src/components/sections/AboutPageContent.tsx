'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { Calendar, Layers, Cpu, Globe, Compass, Target } from 'lucide-react';
import { z } from 'zod';
import ParticleNetworkBackground from '@/components/ui/ParticleNetworkBackground';

const PrincipleSchema = z.object({
  index: z.string(),
  title: z.string(),
  desc: z.string(),
  icon: z.enum(['sparkles', 'wrench', 'handshake', 'shield', 'refresh', 'globe']),
});

const principles = z.array(PrincipleSchema).length(6).parse([
  {
    index: '01',
    title: 'Clarity Over Complexity',
    desc: 'We design solutions that are easy to understand and operate — not impressive on paper but difficult in practice.',
    icon: 'sparkles',
  },
  {
    index: '02',
    title: 'Practical Before Theoretical',
    desc: 'Every recommendation is evaluated by whether it will work in your business — not whether it follows technology trends.',
    icon: 'wrench',
  },
  {
    index: '03',
    title: 'Long-Term Relationships',
    desc: 'We invest in relationships that outlast the initial project. Our clients stay because real value is delivered over time.',
    icon: 'handshake',
  },
  {
    index: '04',
    title: 'Accountability',
    desc: 'We own our delivery commitments, response obligations, and outcome expectations — and hold ourselves to them.',
    icon: 'shield',
  },
  {
    index: '05',
    title: 'Continuous Improvement',
    desc: 'Our platforms and practices evolve. We improve based on real client feedback and emerging business requirements.',
    icon: 'refresh',
  },
  {
    index: '06',
    title: 'Global-Ready Thinking',
    desc: 'Knoweb is built to grow internationally. Every system is designed with global standards, multi-currency, and scalable architecture in mind.',
    icon: 'globe',
  },
]);

function PrincipleIcon({ type }: { type: 'sparkles' | 'wrench' | 'handshake' | 'shield' | 'refresh' | 'globe' }) {
  switch (type) {
    case 'sparkles':
      return (
        <motion.svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ scale: [1, 1.08, 1], rotate: [0, 4, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z" />
          <motion.path
            d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.svg>
      );
    case 'wrench':
      return (
        <motion.svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ rotate: [-6, 6, -6] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </motion.svg>
      );
    case 'handshake':
      return (
        <motion.svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ y: [0, -1.5, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="7" cy="12" r="3" />
          <circle cx="17" cy="12" r="3" />
          <motion.path
            d="M10 12h4"
            animate={{ opacity: [0.45, 1, 0.45] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <path d="M12 6v2M12 16v2" />
        </motion.svg>
      );
    case 'shield':
      return (
        <motion.svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <motion.path
            d="M9 12l2 2 4-4"
            initial={{ pathLength: 0.4, opacity: 0.7 }}
            animate={{ pathLength: [0.4, 1, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.svg>
      );
    case 'refresh':
      return (
        <motion.svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        >
          <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
          <path d="M16 16h5v5" />
        </motion.svg>
      );
    case 'globe':
    default:
      return (
        <motion.svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8M3.6 15h16.8" />
          <motion.path
            d="M12 3a13.5 13.5 0 0 0 0 18 13.5 13.5 0 0 0 0-18z"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.svg>
      );
  }
}

const stats = [
  { label: 'Founded', start: 2015, target: 2020, suffix: '', sub: 'Colombo, Sri Lanka', icon: 'calendar' as const },
  { label: 'Business Models', start: 0, target: 2, suffix: '', sub: 'SaaS & Custom', icon: 'layers' as const },
  { label: 'Platforms', start: 0, target: 5, suffix: '+', sub: 'Deployed in market', icon: 'cpu' as const },
  { label: 'Sectors', start: 0, target: 6, suffix: '', sub: 'Industries served', icon: 'globe' as const },
];

function StatIcon({ type }: { type: 'calendar' | 'layers' | 'cpu' | 'globe' }) {
  switch (type) {
    case 'calendar':
      return <Calendar className="w-4 h-4" />;
    case 'layers':
      return <Layers className="w-4 h-4" />;
    case 'cpu':
      return <Cpu className="w-4 h-4" />;
    case 'globe':
    default:
      return <Globe className="w-4 h-4" />;
  }
}

const VisionMissionSchema = z.object({
  index: z.string(),
  eyebrow: z.string(),
  headline: z.string(),
  body: z.string(),
  icon: z.enum(['compass', 'target']),
});

const visionMissionItems = z.array(VisionMissionSchema).parse([
  {
    index: '01',
    eyebrow: 'OUR VISION',
    headline: 'To be the trusted technology platform of choice for growing businesses across South Asia and beyond.',
    body: "Knoweb's vision is to become a recognized platform company serving businesses across multiple markets — delivering practical, reliable technology that creates measurable business improvement at scale.",
    icon: 'compass',
  },
  {
    index: '02',
    eyebrow: 'OUR MISSION',
    headline: 'To deliver practical business systems that genuinely improve how organizations operate and grow.',
    body: 'We are committed to building technology that works — not technology that impresses. Every platform, every custom system, and every support interaction must contribute to real, measurable operational improvement for our clients.',
    icon: 'target',
  },
]);

const PhaseSchema = z.object({
  stage: z.string(),
  scope: z.string(),
  title: z.string(),
  desc: z.string(),
});

const phases = z.array(PhaseSchema).length(3).parse([
  {
    stage: 'Phase 01',
    scope: 'DOMESTIC',
    title: 'Sri Lanka Market Depth',
    desc: 'Platform deployment and market penetration across core verticals.',
  },
  {
    stage: 'Phase 02',
    scope: 'REGIONAL',
    title: 'Regional Expansion',
    desc: 'South Asia market entry with adapted platform configurations.',
  },
  {
    stage: 'Phase 03',
    scope: 'INTERNATIONAL',
    title: 'Global Platform',
    desc: 'International SaaS positioning and partner channel development.',
  },
]);

function AnimatedCounter({
  start,
  target,
  suffix,
}: {
  start: number;
  target: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const motionVal = useMotionValue(start);
  const rounded = useTransform(motionVal, (latest) => Math.round(latest).toString());

  useEffect(() => {
    if (!isInView || prefersReduced) return;
    const controls = animate(motionVal, target, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [isInView, prefersReduced, motionVal, target]);

  return (
    <span ref={ref}>
      {prefersReduced ? target : <motion.span>{rounded}</motion.span>}
      {suffix}
    </span>
  );
}

export default function AboutPageContent() {
  const prefersReduced = useReducedMotion();
  const [activePhase, setActivePhase] = useState(0);
  const [phasePaused, setPhasePaused] = useState(false);

  useEffect(() => {
    if (phasePaused || prefersReduced) return;
    const timer = setInterval(() => {
      setActivePhase((prev) => (prev + 1) % phases.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [phasePaused, prefersReduced]);

  return (
    <>
      {/* ── 1. Hero Banner ── */}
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
        {/* Right-Side About Image Visual with Subtle Ken Burns Zoom */}
        <motion.div
          initial={{ scale: 1 }}
          animate={prefersReduced ? { scale: 1 } : { scale: [1, 1.06, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            bottom: 0,
            width: '64%',
            backgroundImage: `url('/hero-bg.jpg')`,
            backgroundPosition: 'center 40%',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            opacity: 0.85,
            zIndex: 0,
            transformOrigin: 'center center',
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

        {/* Content Container with Staggered Entrance */}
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
          <motion.div
            style={{ maxWidth: '680px' }}
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.12,
                },
              },
            }}
          >
            {/* Breadcrumb Pill */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: prefersReduced ? 0 : 24 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.78rem',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#00E5FF',
                marginBottom: '18px',
                fontFamily: "var(--font-sans), 'Inter', sans-serif",
              }}
            >
              <Link href="/" style={{ color: '#94A3B8', textDecoration: 'none' }}>
                HOME
              </Link>
              <span style={{ color: '#475569' }}>/</span>
              <span>ABOUT</span>
            </motion.div>

            {/* Main Headline (H1) */}
            <motion.h1
              variants={{
                hidden: { opacity: 0, y: prefersReduced ? 0 : 24 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
              }}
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
              About Knoweb (Pvt.) Ltd
            </motion.h1>

            {/* Description Paragraph */}
            <motion.p
              variants={{
                hidden: { opacity: 0, y: prefersReduced ? 0 : 24 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
              }}
              style={{
                fontFamily:
                  "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                fontSize: 'clamp(1.05rem, 1.35vw, 1.2rem)',
                fontWeight: 400,
                lineHeight: 1.65,
                color: '#94A3B8',
                maxWidth: '620px',
                margin: 0,
              }}
            >
              A hybrid technology company delivering subscription-based SaaS platforms and custom software solutions — built for growing businesses and designed for global standards.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── 2. Company Overview & Key Stats Grid ── */}
      <section className="section-pad">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: prefersReduced ? 0 : 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
            >
              <div className="tag" style={{ marginBottom: '20px' }}>
                Company Overview
              </div>
              <h2
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 'clamp(1.75rem, 3vw, 2.4rem)',
                  fontWeight: 800,
                  marginBottom: '20px',
                  color: 'var(--text-primary)',
                }}
              >
                What Knoweb Is
              </h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: '20px', fontSize: '0.95rem' }}>
                Knoweb (Pvt.) Ltd is a technology company based in Sri Lanka, operating as a hybrid platform and software services organization. We combine two core business models: subscription-based SaaS platforms for common business functions, and on-demand custom software development for complex or specialized requirements.
              </p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: '20px', fontSize: '0.95rem' }}>
                Unlike traditional IT service companies, Knoweb is structured as a platform company first. Our SaaS platforms are production-grade, commercially deployed systems — not bespoke builds repackaged as products.
              </p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75, fontSize: '0.95rem' }}>
                Our custom software division extends this capability for organizations whose requirements go beyond what available platforms can serve — designing, building, and maintaining tailored systems with long-term support commitments.
              </p>
            </motion.div>

            {/* Bento-Style Theme-Aware Stat Cards */}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-5"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.1,
                  },
                },
              }}
            >
              {stats.map((m) => (
                <motion.div
                  key={m.label}
                  variants={{
                    hidden: { opacity: 0, y: prefersReduced ? 0 : 20 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
                  }}
                  whileHover={prefersReduced ? undefined : { y: -4 }}
                  className="!p-6 sm:!p-7 !rounded-2xl flex flex-col justify-between gap-5 min-h-[156px] !bg-white dark:!bg-[#0d1424] !border !border-slate-200 dark:!border-slate-800 shadow-[0_8px_28px_rgba(15,23,42,0.06)] hover:shadow-[0_12px_35px_rgba(37,99,235,0.12)] hover:!border-blue-500/40 dark:hover:!border-blue-500/50 dark:shadow-none transition-all duration-300"
                  style={{ padding: '26px 28px', borderRadius: '18px' }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-8 h-1 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 mt-1.5" />
                    <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                      <StatIcon type={m.icon} />
                    </div>
                  </div>

                  <div>
                    <div className="text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-cyan-300 bg-clip-text text-transparent">
                      <AnimatedCounter start={m.start} target={m.target} suffix={m.suffix} />
                    </div>
                    <div className="mt-2 text-base font-semibold !text-slate-900 dark:!text-white">
                      {m.label}
                    </div>
                    <div className="mt-0.5 text-xs sm:text-sm !text-slate-500 dark:!text-slate-400">
                      {m.sub}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 3. Our Vision & Our Mission (Enterprise Split-Editorial Grid) ── */}
      <section
        className="relative overflow-hidden py-20 sm:py-24 border-y border-slate-800/80"
        style={{
          backgroundColor: '#080d19',
          backgroundImage: `linear-gradient(135deg, rgba(8, 13, 25, 0.90) 0%, rgba(15, 23, 42, 0.84) 50%, rgba(8, 13, 25, 0.92) 100%), url('/about-team.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container-max relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Sticky Header Column */}
            <motion.div
              className="lg:col-span-4 lg:sticky lg:top-28"
              initial={{ opacity: 0, y: prefersReduced ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
            >
              <span className="text-xs font-semibold tracking-[0.16em] uppercase text-blue-400">
                PURPOSE &amp; DIRECTION
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-tight !text-white mt-3"
                style={{ color: '#ffffff' }}
              >
                Our Vision &amp; Mission
              </h2>
              <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
                Guided by long-term reliability and measurable operational value across every platform we build.
              </p>
            </motion.div>

            {/* Right Column: Editorial Cards */}
            <motion.div
              className="lg:col-span-8 flex flex-col gap-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.12,
                  },
                },
              }}
            >
              {visionMissionItems.map((item) => (
                <motion.div
                  key={item.index}
                  variants={{
                    hidden: { opacity: 0, y: prefersReduced ? 0 : 20 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
                  }}
                  className="group bg-white dark:bg-[#0f172a] border border-slate-200/90 dark:border-slate-800 shadow-[0_4px_24px_rgba(15,23,42,0.04)] dark:shadow-none hover:border-blue-600/40 dark:hover:border-blue-500/40 hover:border-l-4 hover:border-l-blue-600 transition-all duration-300"
                  style={{ padding: '36px 40px', borderRadius: '20px' }}
                >
                  {/* Card Header Row */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                        {item.icon === 'compass' ? (
                          <Compass className="w-5 h-5" />
                        ) : (
                          <Target className="w-5 h-5" />
                        )}
                      </div>
                      <span className="text-xs font-bold tracking-[0.15em] uppercase text-blue-600 dark:text-blue-400">
                        {item.eyebrow}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-slate-400 dark:text-slate-500">
                      {item.index}
                    </span>
                  </div>

                  {/* Headline */}
                  <h3
                    className="text-xl sm:text-[22px] font-bold leading-snug !text-white mt-5 mb-0"
                    style={{ color: '#ffffff' }}
                  >
                    {item.headline}
                  </h3>

                  {/* Body */}
                  <p className="text-sm sm:text-[15px] leading-relaxed !text-slate-300 mt-3 mb-0">
                    {item.body}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 4. Operating Principles (3x2 Enterprise Editorial Grid) ── */}
      <section
        className="relative w-full overflow-hidden bg-white dark:bg-[#060b16] border-b border-slate-200/80 dark:border-slate-800/80"
        style={{ paddingTop: '96px', paddingBottom: '96px' }}
      >
        <ParticleNetworkBackground />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="max-w-2xl text-center"
            style={{ marginLeft: 'auto', marginRight: 'auto', marginBottom: '56px' }}
          >
            <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold tracking-[0.15em] uppercase bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-500/20">
              HOW WE OPERATE
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight !text-slate-900 dark:!text-white"
              style={{ marginTop: '16px' }}
            >
              Operating Principles
            </h2>
            <p
              className="max-w-2xl mx-auto text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed"
              style={{ marginTop: '14px' }}
            >
              The principles that guide how Knoweb builds products, delivers services, and manages relationships.
            </p>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            style={{ gap: '28px' }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.08,
                },
              },
            }}
          >
            {principles.map((p) => (
              <motion.div
                key={p.title}
                variants={{
                  hidden: { opacity: 0, y: prefersReduced ? 0 : 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
                }}
                whileHover={prefersReduced ? undefined : { y: -4 }}
                className="group !p-8 !rounded-2xl !bg-white/95 dark:!bg-[#0f172a]/95 backdrop-blur-sm !border !border-slate-200/90 dark:!border-slate-800 hover:!border-blue-500/45 shadow-[0_6px_28px_rgba(15,23,42,0.04)] hover:shadow-[0_14px_36px_rgba(37,99,235,0.08)] dark:shadow-none flex flex-col justify-between min-h-[268px] transition-all duration-300 relative overflow-hidden"
                style={{ padding: '34px 32px', borderRadius: '20px' }}
              >
                <div>
                  {/* Top Header Row */}
                  <div
                    className="flex items-center justify-between"
                    style={{ marginBottom: '24px' }}
                  >
                    <div className="w-11 h-11 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                      <PrincipleIcon type={p.icon} />
                    </div>
                    <span className="text-xs font-mono font-medium text-slate-400 dark:text-slate-500">
                      {p.index}
                    </span>
                  </div>

                  {/* Card Title */}
                  <h3
                    className="!text-slate-900 dark:!text-white text-lg font-bold tracking-tight leading-snug"
                    style={{ marginBottom: '12px' }}
                  >
                    {p.title}
                  </h3>

                  {/* Card Description */}
                  <p className="!text-slate-600 dark:!text-slate-300 text-sm leading-[1.7] m-0">
                    {p.desc}
                  </p>
                </div>

                {/* Dedicated Footer Divider & Expanding Accent Bar */}
                <div
                  className="border-t border-slate-100 dark:border-slate-800/80"
                  style={{ marginTop: '28px', paddingTop: '16px' }}
                >
                  <div className="h-[2px] w-7 group-hover:w-full rounded-full bg-blue-600 dark:bg-blue-500 transition-all duration-300" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── 5. Sri Lanka to Global — A Structured Growth Path ── */}
      <section className="py-20 sm:py-24 bg-white dark:bg-[#060b16]">
        <div className="container-max">
          <div
            className="max-w-6xl mx-auto !p-8 sm:!p-12 lg:!p-14 !rounded-3xl bg-slate-50/90 dark:bg-[#0b1222] border border-slate-200/90 dark:border-slate-800 shadow-[0_8px_32px_rgba(15,23,42,0.04)] dark:shadow-none grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
            style={{ padding: '48px 52px', borderRadius: '24px' }}
          >
            {/* Left Column — Strategic Narrative */}
            <motion.div
              className="lg:col-span-5"
              initial={{ opacity: 0, y: prefersReduced ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
            >
              <span
                className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold tracking-[0.15em] uppercase bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-500/20"
                style={{ marginBottom: '20px' }}
              >
                STRATEGIC INTENT
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug !text-slate-900 dark:!text-white"
                style={{ marginBottom: '20px' }}
              >
                Sri Lanka to Global — A Structured Growth Path
              </h2>
              <p
                className="text-sm sm:text-[15px] leading-[1.7] !text-slate-600 dark:!text-slate-300"
                style={{ marginBottom: '16px' }}
              >
                Knoweb&apos;s immediate market is Sri Lanka — building platform depth, client trust, and operational proof across multiple sectors. The architecture, standards, and positioning are global-ready from day one.
              </p>
              <p className="text-sm sm:text-[15px] leading-[1.7] !text-slate-600 dark:!text-slate-300 m-0">
                Our growth pathway targets regional expansion across South Asia, with multi-currency, multi-language, and multi-regulatory capability built into our platform roadmap — not bolted on after growth.
              </p>
            </motion.div>

            {/* Right Column — Modern Editorial Phase Timeline */}
            <motion.div
              className="lg:col-span-7 relative flex flex-col pl-6"
              style={{ gap: '18px' }}
              onMouseEnter={() => setPhasePaused(true)}
              onMouseLeave={() => setPhasePaused(false)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.14,
                  },
                },
              }}
            >
              {/* Vertical Connector Track */}
              <div className="absolute left-[7px] top-4 bottom-4 w-[2px] bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  className="w-full bg-blue-600 dark:bg-blue-500"
                  animate={{
                    height: `${((activePhase + 1) / phases.length) * 100}%`,
                  }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                />
              </div>

              {phases.map((s, idx) => {
                const isActive = activePhase === idx;
                return (
                  <motion.div
                    key={s.stage}
                    variants={{
                      hidden: { opacity: 0, x: prefersReduced ? 0 : 20 },
                      visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: 'easeOut' } },
                    }}
                    onClick={() => setActivePhase(idx)}
                    onMouseEnter={() => setActivePhase(idx)}
                    className={`relative cursor-pointer transition-all duration-300 ${
                      isActive
                        ? 'bg-white dark:bg-[#131d33] border border-blue-600/60 dark:border-blue-500/60 border-l-[3px] border-l-blue-600 shadow-[0_8px_24px_rgba(37,99,235,0.08)]'
                        : 'bg-white dark:bg-[#0f172a]/80 border border-slate-200/90 dark:border-slate-800 hover:border-blue-500/40'
                    }`}
                    style={{ padding: '22px 26px', borderRadius: '16px' }}
                  >
                    {/* Header Row */}
                    <div
                      className="flex items-center justify-between gap-3"
                      style={{ marginBottom: '8px' }}
                    >
                      <span
                        className={`text-xs font-semibold tracking-wide transition-colors duration-200 ${
                          isActive
                            ? 'text-blue-600 dark:text-blue-400'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {s.stage}
                      </span>
                      <span className="text-[11px] font-mono tracking-wider text-slate-400 dark:text-slate-500">
                        {s.scope}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold !text-slate-900 dark:!text-white m-0">
                      {s.title}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed !text-slate-600 dark:!text-slate-300 mt-1 mb-0">
                      {s.desc}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 6. Bottom CTA Banner ── */}
      <section
        className="kw-section-base"
        style={{
          paddingTop: '36px',
          paddingBottom: '64px',
          background: 'var(--bg-base)',
        }}
      >
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, scale: prefersReduced ? 1 : 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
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
            {/* Slow-breathing radial blue ambient glow */}
            <motion.div
              animate={prefersReduced ? undefined : { scale: [1, 1.15, 1], opacity: [0.22, 0.35, 0.22] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                top: '-60px',
                right: '-60px',
                width: '300px',
                height: '300px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(0, 174, 239, 0.32) 0%, transparent 70%)',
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

              <div className="bottom-cta-btn-group flex items-center gap-3 w-full">
                <motion.div
                  whileHover={prefersReduced ? undefined : { scale: 1.03 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                >
                  <Link
                    href="/contact"
                    className="group bottom-cta-btn-primary inline-flex items-center justify-center gap-2 no-underline"
                    style={{
                      fontFamily: "var(--font-sans), 'Inter', sans-serif",
                      background: '#004FEB',
                      color: '#FFFFFF',
                      fontWeight: 600,
                      letterSpacing: '-0.01em',
                      fontSize: '0.94rem',
                      padding: '12px 28px',
                      borderRadius: '8px',
                      boxShadow: '0 4px 14px rgba(0, 79, 235, 0.4)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <span>CONTACT US TODAY</span>
                    <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </Link>
                </motion.div>

                <Link
                  href="/quickassist"
                  className="bottom-cta-btn-secondary inline-flex items-center justify-center gap-1.5 no-underline"
                  style={{
                    fontFamily: "var(--font-sans), 'Inter', sans-serif",
                    color: '#F8FAFC',
                    border: '1px solid rgba(255, 255, 255, 0.25)',
                    fontWeight: 500,
                    letterSpacing: '-0.01em',
                    fontSize: '0.94rem',
                    padding: '11px 22px',
                    borderRadius: '8px',
                    background: 'rgba(255, 255, 255, 0.04)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Get QuickAssist &gt;
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
