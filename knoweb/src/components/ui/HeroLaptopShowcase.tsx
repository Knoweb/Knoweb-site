'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface LaptopSite {
  id: string;
  name: string;
  url: string;
  displayUrl: string;
  tagline: string;
  accent: string;
  gradient: string;
}

const SITES: LaptopSite[] = [
  {
    id: 'anawuma',
    name: 'Anawuma',
    url: 'https://anawuma.com/',
    displayUrl: 'anawuma.com',
    tagline: 'Enterprise Commerce & Operations Platform',
    accent: '#10B981',
    gradient: 'from-emerald-500/20 via-teal-500/10 to-slate-950',
  },
  {
    id: 'pirisahr',
    name: 'PirisaHR',
    url: 'https://pirisahr.com/',
    displayUrl: 'pirisahr.com',
    tagline: 'Smart HR, Attendance & Payroll Suite',
    accent: '#3B82F6',
    gradient: 'from-blue-500/20 via-indigo-500/10 to-slate-950',
  },
  {
    id: 'ginumapps',
    name: 'GinumApps',
    url: 'https://ginumapps.com/',
    displayUrl: 'ginumapps.com',
    tagline: 'Cloud Accounting, Inventory & POS',
    accent: '#06B6D4',
    gradient: 'from-cyan-500/20 via-sky-500/10 to-slate-950',
  },
];

// Front-facing staggered cascade slot positions (kept clear of left Hero text)
const POSITIONS = [
  { x: -145, y: 70, scale: 0.8, zIndex: 10, opacity: 0.88 },  // Slot 0: Bottom-Left
  { x: 10, y: -15, scale: 1.0, zIndex: 30, opacity: 1 },       // Slot 1: Center Featured Active
  { x: 165, y: -55, scale: 0.8, zIndex: 10, opacity: 0.88 }, // Slot 2: Top-Right
];

const SPRING_TRANSITION = {
  type: 'spring' as const,
  stiffness: 160,
  damping: 24,
  mass: 1.05,
};

function MacBookProMockup({
  site,
  isActive,
  mountIframes,
}: {
  site: LaptopSite;
  isActive: boolean;
  mountIframes: boolean;
}) {
  const [iframeFailed, setIframeFailed] = useState(false);

  return (
    <div
      className="relative select-none w-[352px] sm:w-[404px]"
      style={{
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Multi-layered ambient drop shadow */}
      <div
        className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 w-[92%] h-12 rounded-full blur-2xl transition-opacity duration-500"
        style={{
          background: isActive
            ? 'radial-gradient(ellipse at center, rgba(59, 130, 246, 0.38) 0%, rgba(0, 0, 0, 0.8) 65%, transparent 100%)'
            : 'radial-gradient(ellipse at center, rgba(0, 0, 0, 0.65) 0%, transparent 75%)',
          opacity: isActive ? 0.95 : 0.6,
        }}
      />

      {/* ── Display Lid ── */}
      <div
        className="relative mx-auto rounded-t-[15px] overflow-hidden w-[340px] sm:w-[390px] h-[215px] sm:h-[248px] border border-slate-500/45"
        style={{
          background: '#0b0d12',
          boxShadow:
            'inset 0 0 0 1px rgba(255, 255, 255, 0.06), 0 22px 44px -12px rgba(0, 0, 0, 0.85)',
          padding: '7px 7px 6px 7px',
        }}
      >
        {/* Top Camera Notch */}
        <div
          className="absolute top-[6px] left-1/2 -translate-x-1/2 z-30 flex items-center justify-center rounded-b-[4px]"
          style={{
            width: '44px',
            height: '9px',
            background: '#0b0d12',
          }}
        >
          <span
            className="rounded-full"
            style={{
              width: '3.5px',
              height: '3.5px',
              background: '#1e293b',
              boxShadow: 'inset 0 0 1px rgba(56, 189, 248, 0.5)',
            }}
          />
        </div>

        {/* Inner Screen with subtle rim */}
        <div
          className="relative w-full h-full rounded-[9px] overflow-hidden bg-[#070a13] border border-slate-500/20"
        >
          {/* Dark Frosted macOS Browser Top Bar */}
          <div
            className="relative z-20 flex items-center justify-between px-3"
            style={{
              height: '20px',
              background: 'rgba(15, 23, 42, 0.9)',
              backdropFilter: 'blur(8px)',
              borderBottom: '1px solid rgba(255, 255, 255, 0.09)',
            }}
          >
            {/* Traffic Light Dots */}
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#ff5f56]" />
              <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
              <span className="w-2 h-2 rounded-full bg-[#27c93f]" />
            </div>

            {/* Clean URL Pill */}
            <div
              className="flex items-center justify-center rounded-full px-2.5"
              style={{
                height: '12px',
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                fontSize: '8px',
                color: '#e2e8f0',
                letterSpacing: '0.02em',
                fontFamily: "var(--font-sans), 'Inter', sans-serif",
              }}
            >
              {site.displayUrl}
            </div>

            <div className="w-6" />
          </div>

          {/* Screen Viewport: Branded Fallback + Scaled 1280x800 Iframe */}
          <div className="relative w-full h-[calc(100%-20px)] overflow-hidden bg-[#070a13]">
            {/* Branded Fallback UI Card */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${site.gradient} flex flex-col justify-between p-5`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{
                      background: site.accent,
                      boxShadow: `0 0 10px ${site.accent}`,
                    }}
                  />
                  <span className="text-xs font-semibold text-white tracking-tight">
                    {site.name}
                  </span>
                </div>
                <span className="text-[9px] px-2 py-0.5 rounded bg-white/10 text-slate-200">
                  Live Cloud
                </span>
              </div>

              <div>
                <div className="text-sm font-semibold text-white mb-1">
                  {site.name} Platform
                </div>
                <div className="text-[11px] text-slate-300 leading-snug">
                  {site.tagline}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="h-6 rounded bg-white/10 border border-white/10" />
                <div className="h-6 rounded bg-white/10 border border-white/10" />
                <div className="h-6 rounded bg-white/10 border border-white/10" />
              </div>
            </div>

            {/* Live Scaled Desktop 1280x800 Iframe (deferred after initial paint) */}
            {mountIframes && !iframeFailed && (
              <iframe
                src={site.url}
                title={site.name}
                loading="lazy"
                sandbox="allow-scripts allow-same-origin"
                onError={() => setIframeFailed(true)}
                className="pointer-events-none absolute top-0 left-0 border-0 bg-white w-[1280px] h-[800px] origin-top-left scale-[0.255] sm:scale-[0.295]"
              />
            )}
          </div>

          {/* Diagonal Glass Reflection */}
          <div
            className="pointer-events-none absolute inset-0 z-30"
            style={{
              background:
                'linear-gradient(125deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.03) 36%, transparent 52%)',
            }}
          />
        </div>
      </div>

      {/* ── Brushed Dark-Titanium Aluminum Unibody Base ── */}
      <div
        className="relative mx-auto w-[352px] sm:w-[404px] rounded-b-[14px] rounded-t-[3px] bg-gradient-to-b from-[#2b3140] via-[#1b1f29] to-[#11141c] border border-slate-500/30 border-t border-t-slate-400/35"
        style={{
          height: '104px',
          boxShadow:
            '0 22px 42px -8px rgba(0, 0, 0, 0.88), inset 0 1px 0 rgba(255, 255, 255, 0.18)',
          transform: 'rotateX(48deg)',
          transformOrigin: 'top center',
        }}
      >
        {/* Dark Hinge Clutch Bar */}
        <div
          className="mx-auto rounded-b-[3px]"
          style={{
            width: '260px',
            height: '7px',
            background: '#0a0c12',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        />

        {/* Keyboard Deck Row: Speaker Grilles + Recessed Chiclet Keyboard */}
        <div className="flex items-center justify-between px-5 mt-2">
          {/* Left Speaker Grille */}
          <div
            className="rounded-[2px]"
            style={{
              width: '22px',
              height: '52px',
              backgroundImage:
                'radial-gradient(rgba(255,255,255,0.22) 0.65px, transparent 0.65px)',
              backgroundSize: '3.5px 3.5px',
              opacity: 0.6,
            }}
          />

          {/* Recessed Backlit Chiclet Keyboard Grid */}
          <div
            className="rounded-[5px] p-1.5 grid grid-cols-12 gap-[2.5px] w-[258px] sm:w-[296px]"
            style={{
              height: '54px',
              background: '#0b0e14',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              boxShadow: 'inset 0 1px 4px rgba(0, 0, 0, 0.9)',
            }}
          >
            {Array.from({ length: 48 }).map((_, i) => (
              <div
                key={i}
                className="rounded-[2px]"
                style={{
                  background: '#1c212e',
                  borderTop: '0.5px solid rgba(255, 255, 255, 0.14)',
                  boxShadow: '0 0.5px 0 rgba(0, 0, 0, 0.85)',
                }}
              />
            ))}
          </div>

          {/* Right Speaker Grille */}
          <div
            className="rounded-[2px]"
            style={{
              width: '22px',
              height: '52px',
              backgroundImage:
                'radial-gradient(rgba(255,255,255,0.22) 0.65px, transparent 0.65px)',
              backgroundSize: '3.5px 3.5px',
              opacity: 0.6,
            }}
          />
        </div>

        {/* Force Touch Glass Trackpad */}
        <div
          className="rounded-[5px] border border-slate-400/20"
          style={{
            margin: '8px auto 0 auto',
            width: '120px',
            height: '28px',
            background: 'linear-gradient(180deg, #212633 0%, #191d28 100%)',
            boxShadow: 'inset 0 1px 2px rgba(0, 0, 0, 0.55)',
          }}
        />

        {/* Chamfered Front Lip with Thumb Notch */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[6px] rounded-b-[14px] flex justify-center"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(0,0,0,0.45) 100%)',
          }}
        >
          <div
            className="rounded-b-full"
            style={{
              width: '52px',
              height: '3.5px',
              background: '#090b10',
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default function HeroLaptopShowcase() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [mountIframes, setMountIframes] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMountIframes(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SITES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const getSlotForSite = (siteIdx: number) => {
    const offset = (siteIdx - activeIndex + 1 + SITES.length) % SITES.length;
    return POSITIONS[offset];
  };

  return (
    <div
      className="relative w-full h-[460px] sm:h-[540px] lg:h-[620px] flex flex-col items-center justify-center bg-transparent overflow-visible"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Ambient Backdrop Glow behind center laptop */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[460px] h-[460px] rounded-full bg-blue-500/10 blur-[120px]" />

      {/* Responsive 3D Stage */}
      <div
        className="relative flex items-center justify-center scale-[0.72] sm:scale-[0.82] xl:scale-[0.92] overflow-visible"
        style={{
          width: '500px',
          height: '360px',
          perspective: '1800px',
        }}
      >
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{
            transformStyle: 'preserve-3d',
            transform: 'rotateX(0deg) rotateY(0deg) rotateZ(0deg)',
          }}
        >
          {SITES.map((site, idx) => {
            const slot = getSlotForSite(idx);
            const isCenter = idx === activeIndex;

            return (
              <motion.div
                key={site.id}
                onClick={() => setActiveIndex(idx)}
                animate={{
                  x: slot.x,
                  y: slot.y,
                  scale: slot.scale,
                  opacity: slot.opacity,
                  zIndex: slot.zIndex,
                }}
                transition={SPRING_TRANSITION}
                className="absolute cursor-pointer"
                style={{
                  transformStyle: 'preserve-3d',
                }}
              >
                <MacBookProMockup site={site} isActive={isCenter} mountIframes={mountIframes} />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Minimal Indicator Dots */}
      <div className="relative z-20 flex items-center justify-center gap-2 mt-6">
        {SITES.map((site, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={site.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Focus ${site.name}`}
              className="rounded-full transition-all duration-300 cursor-pointer"
              style={{
                width: isCurrent ? '22px' : '7px',
                height: '7px',
                background: isCurrent ? '#38BDF8' : 'rgba(148, 163, 184, 0.35)',
                boxShadow: isCurrent ? '0 0 10px rgba(56, 189, 248, 0.6)' : 'none',
                border: 'none',
                padding: 0,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
