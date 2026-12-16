'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { Calendar, Layers, Cpu, Globe } from 'lucide-react';

const principles = [
  {
    title: 'Clarity Over Complexity',
    desc: 'We design solutions that are easy to understand and operate — not impressive on paper but difficult in practice.',
  },
  {
    title: 'Practical Before Theoretical',
    desc: 'Every recommendation is evaluated by whether it will work in your business — not whether it follows technology trends.',
  },
  {
    title: 'Long-Term Relationships',
    desc: 'We invest in relationships that outlast the initial project. Our clients stay because real value is delivered over time.',
  },
  {
    title: 'Accountability',
    desc: 'We own our delivery commitments, response obligations, and outcome expectations — and hold ourselves to them.',
  },
  {
    title: 'Continuous Improvement',
    desc: 'Our platforms and practices evolve. We improve based on real client feedback and emerging business requirements.',
  },
  {
    title: 'Global-Ready Thinking',
    desc: 'Knoweb is built to grow internationally. Every system is designed with global standards, multi-currency, and scalable architecture in mind.',
  },
];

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

const phases = [
  {
    stage: 'Phase 1',
    title: 'Sri Lanka Market Depth',
    desc: 'Platform deployment and market penetration across core verticals.',
  },
  {
    stage: 'Phase 2',
    title: 'Regional Expansion',
    desc: 'South Asia market entry with adapted platform configurations.',
  },
  {
    stage: 'Phase 3',
    title: 'Global Platform',
    desc: 'International SaaS positioning and partner channel development.',
  },
];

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
    }, 3200);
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

      {/* ── 3. Our Vision & Our Mission Cards ── */}
      <section
        style={{
          backgroundColor: '#071224',
          backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(0, 229, 255, 0.06) 0%, transparent 65%)',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          padding: '80px 0',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Our Vision Card */}
            <motion.div
              initial={{ opacity: 0, x: prefersReduced ? 0 : -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="group card-dark border border-slate-700/50 hover:border-blue-500/50 hover:shadow-[0_12px_40px_rgba(37,99,235,0.12)] transition-all duration-300"
            >
              <motion.div
                className="transition-transform duration-300 group-hover:scale-110"
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg,#0057FF,#00C6FF)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px',
                  boxShadow: '0 4px 16px rgba(0, 198, 255, 0.3)',
                }}
              >
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <circle cx="11" cy="11" r="9" stroke="white" strokeWidth="1.5" />
                  <circle cx="11" cy="11" r="3" stroke="white" strokeWidth="1.5" />
                  <path d="M11 2v2M11 18v2M2 11h2M18 11h2" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </motion.div>
              <div
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: '#00C6FF',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: '12px',
                }}
              >
                Our Vision
              </div>
              <h3
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 800,
                  fontSize: '1.2rem',
                  color: '#fff',
                  marginBottom: '14px',
                }}
              >
                To be the trusted technology platform of choice for growing businesses across South Asia and beyond.
              </h3>
              <p style={{ color: '#CBD5E1', lineHeight: 1.7, fontSize: '0.9rem', margin: 0 }}>
                Knoweb&apos;s vision is to become a recognized platform company serving businesses across multiple markets — delivering practical, reliable technology that creates measurable business improvement at scale.
              </p>
            </motion.div>

            {/* Our Mission Card */}
            <motion.div
              initial={{ opacity: 0, x: prefersReduced ? 0 : 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="group card-dark border border-slate-700/50 hover:border-blue-500/50 hover:shadow-[0_12px_40px_rgba(37,99,235,0.12)] transition-all duration-300"
            >
              <motion.div
                className="transition-transform duration-300 group-hover:scale-110"
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg,#0057FF,#00C6FF)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px',
                  boxShadow: '0 4px 16px rgba(0, 198, 255, 0.3)',
                }}
              >
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                  <path
                    d="M11 2L13.5 8.5H20L14.5 12.5L16.5 19L11 15L5.5 19L7.5 12.5L2 8.5H8.5L11 2Z"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.div>
              <div
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: '#00C6FF',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: '12px',
                }}
              >
                Our Mission
              </div>
              <h3
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 800,
                  fontSize: '1.2rem',
                  color: '#fff',
                  marginBottom: '14px',
                }}
              >
                To deliver practical business systems that genuinely improve how organizations operate and grow.
              </h3>
              <p style={{ color: '#CBD5E1', lineHeight: 1.7, fontSize: '0.9rem', margin: 0 }}>
                We are committed to building technology that works — not technology that impresses. Every platform, every custom system, and every support interaction must contribute to real, measurable operational improvement for our clients.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 4. Operating Principles (6-Card Grid) ── */}
      <section className="section-pad">
        <div className="container-max">
          <div className="section-header centered">
            <div className="tag" style={{ marginBottom: '16px', display: 'inline-flex' }}>
              How We Operate
            </div>
            <h2 style={{ color: 'var(--text-primary)' }}>Operating Principles</h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              The principles that guide how Knoweb builds products, delivers services, and manages relationships.
            </p>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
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
                  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
                }}
                whileHover={prefersReduced ? undefined : { y: -5 }}
                className="group rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 hover:border-blue-500/60 shadow-sm hover:shadow-md dark:shadow-none p-6 transition-all duration-300"
              >
                <div className="h-[3px] w-8 group-hover:w-16 bg-blue-600 dark:bg-blue-500 rounded-full mb-4 transition-all duration-300" />
                <h3 className="font-semibold text-base text-slate-900 dark:text-white mb-2.5">
                  {p.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed m-0">
                  {p.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── 5. Sri Lanka to Global — A Structured Growth Path ── */}
      <section className="section-pad">
        <div className="container-max">
          <div
            className="rounded-2xl p-8 md:p-12 lg:p-14 text-white grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center"
            style={{
              background: 'linear-gradient(135deg,#06142E,#0A1F4E)',
              border: '1px solid rgba(59, 130, 246, 0.2)',
            }}
          >
            <div>
              <div className="tag-dark" style={{ marginBottom: '20px' }}>
                Strategic Intent
              </div>
              <h2
                style={{
                  color: '#fff',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
                  fontWeight: 800,
                  marginBottom: '16px',
                }}
              >
                Sri Lanka to Global — A Structured Growth Path
              </h2>
              <p
                style={{
                  color: 'rgba(255,255,255,0.75)',
                  lineHeight: 1.7,
                  fontSize: '0.95rem',
                  marginBottom: '16px',
                }}
              >
                Knoweb&apos;s immediate market is Sri Lanka — building platform depth, client trust, and operational proof across multiple sectors. The architecture, standards, and positioning are global-ready from day one.
              </p>
              <p style={{ color: '#CBD5E1', lineHeight: 1.7, fontSize: '0.9rem', margin: 0 }}>
                Our growth pathway targets regional expansion across South Asia, with multi-currency, multi-language, and multi-regulatory capability built into our platform roadmap — not bolted on after growth.
              </p>
            </div>

            {/* Interactive Phase Progression with Vertical Connector */}
            <motion.div
              className="relative flex flex-col gap-4 pl-5"
              onMouseEnter={() => setPhasePaused(true)}
              onMouseLeave={() => setPhasePaused(false)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.15,
                  },
                },
              }}
            >
              {/* Animated Vertical Progress Connector Line */}
              <div className="absolute left-[7px] top-4 bottom-4 w-[2px] bg-slate-700/60 rounded-full overflow-hidden">
                <motion.div
                  className="w-full bg-gradient-to-b from-blue-500 to-cyan-400"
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
                      hidden: { opacity: 0, x: prefersReduced ? 0 : 24 },
                      visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: 'easeOut' } },
                    }}
                    onClick={() => setActivePhase(idx)}
                    onMouseEnter={() => setActivePhase(idx)}
                    className={`relative cursor-pointer rounded-xl p-4 sm:p-5 flex gap-4 items-start transition-all duration-300 ${
                      isActive
                        ? 'bg-white/10 border border-blue-500/40 border-l-2 border-l-blue-500 shadow-[0_8px_28px_rgba(37,99,235,0.18)]'
                        : 'bg-white/[0.05] border border-white/10 hover:bg-white/[0.08]'
                    }`}
                  >
                    <div
                      className="text-white text-[11px] font-bold px-2.5 py-1 rounded-md shrink-0 whitespace-nowrap transition-transform duration-200"
                      style={{
                        background: isActive
                          ? 'linear-gradient(135deg,#0057FF,#00C6FF)'
                          : 'rgba(59, 130, 246, 0.25)',
                        boxShadow: isActive ? '0 0 12px rgba(0, 198, 255, 0.45)' : 'none',
                      }}
                    >
                      {s.stage}
                    </div>
                    <div>
                      <div className="font-bold text-white text-sm mb-1">{s.title}</div>
                      <div className="text-slate-300 text-xs leading-relaxed">{s.desc}</div>
                    </div>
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
