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

// Angle 3 — Side-Profile Cascade slot configurations
const SLOTS = [
  { x: -175, y: -40, scale: 0.84, zIndex: 10, opacity: 0.75 }, // Slot 0: Back-Left
  { x: 0, y: 15, scale: 1.06, zIndex: 30, opacity: 1 },       // Slot 1: Center Featured Active
  { x: 175, y: 70, scale: 0.84, zIndex: 10, opacity: 0.75 },  // Slot 2: Front-Right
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
}: {
  site: LaptopSite;
  isActive: boolean;
}) {
  const [iframeFailed, setIframeFailed] = useState(false);

  return (
    <div
      className="relative select-none"
      style={{
        width: '340px',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Multi-layered ambient drop shadow */}
      <div
        className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 w-[92%] h-10 rounded-full blur-2xl transition-opacity duration-500"
        style={{
          background: isActive
            ? 'radial-gradient(ellipse at center, rgba(59, 130, 246, 0.35) 0%, rgba(0, 0, 0, 0.75) 65%, transparent 100%)'
            : 'radial-gradient(ellipse at center, rgba(0, 0, 0, 0.6) 0%, transparent 75%)',
          opacity: isActive ? 0.95 : 0.55,
        }}
      />

      {/* ── Display Lid ── */}
      <div
        className="relative mx-auto rounded-t-[14px] overflow-hidden"
        style={{
          width: '316px',
          height: '204px',
          background: '#0b0d12',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          boxShadow:
            'inset 0 0 0 1px rgba(255, 255, 255, 0.05), 0 18px 36px -10px rgba(0, 0, 0, 0.8)',
          padding: '6px 6px 5px 6px',
        }}
      >
        {/* Top Camera Notch */}
        <div
          className="absolute top-[5px] left-1/2 -translate-x-1/2 z-30 flex items-center justify-center rounded-b-[4px]"
          style={{
            width: '38px',
            height: '8px',
            background: '#0b0d12',
          }}
        >
          <span
            className="rounded-full"
            style={{
              width: '3px',
              height: '3px',
              background: '#1e293b',
              boxShadow: 'inset 0 0 1px rgba(56, 189, 248, 0.45)',
            }}
          />
        </div>

        {/* Inner Screen */}
        <div
          className="relative w-full h-full rounded-[8px] overflow-hidden bg-[#070a13]"
          style={{
            border: '1px solid rgba(255, 255, 255, 0.06)',
          }}
        >
          {/* Dark Frosted macOS Browser Top Bar */}
          <div
            className="relative z-20 flex items-center justify-between px-2.5"
            style={{
              height: '18px',
              background: 'rgba(15, 23, 42, 0.88)',
              backdropFilter: 'blur(8px)',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            {/* Traffic Light Dots */}
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff5f56]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#ffbd2e]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#27c93f]" />
            </div>

            {/* Clean URL Pill */}
            <div
              className="flex items-center justify-center rounded-full px-2"
              style={{
                height: '11px',
                background: 'rgba(255, 255, 255, 0.07)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                fontSize: '7px',
                color: '#cbd5e1',
                letterSpacing: '0.02em',
                fontFamily: "var(--font-sans), 'Inter', sans-serif",
              }}
            >
              {site.displayUrl}
            </div>

            <div className="w-5" />
          </div>

          {/* Screen Viewport: Branded Fallback + Scaled 1280x800 Iframe */}
          <div className="relative w-full h-[calc(100%-18px)] overflow-hidden bg-[#070a13]">
            {/* Branded Fallback UI Card */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${site.gradient} flex flex-col justify-between p-4`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{
                      background: site.accent,
                      boxShadow: `0 0 8px ${site.accent}`,
                    }}
                  />
                  <span className="text-[10px] font-semibold text-white tracking-tight">
                    {site.name}
                  </span>
                </div>
                <span className="text-[8px] px-1.5 py-0.5 rounded bg-white/10 text-slate-300">
                  Live Cloud
                </span>
              </div>

              <div>
                <div className="text-xs font-semibold text-white mb-1">
                  {site.name} Platform
                </div>
                <div className="text-[9px] text-slate-300 leading-snug">
                  {site.tagline}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1.5">
                <div className="h-5 rounded bg-white/10 border border-white/10" />
                <div className="h-5 rounded bg-white/10 border border-white/10" />
                <div className="h-5 rounded bg-white/10 border border-white/10" />
              </div>
            </div>

            {/* Live Scaled Desktop 1280x800 Iframe */}
            {!iframeFailed && (
              <iframe
                src={site.url}
                title={site.name}
                loading="lazy"
                sandbox="allow-scripts allow-same-origin"
                onError={() => setIframeFailed(true)}
                className="pointer-events-none absolute top-0 left-0 border-0 bg-white"
                style={{
                  width: '1280px',
                  height: '800px',
                  transform: 'scale(0.236)',
                  transformOrigin: 'top left',
                }}
              />
            )}
          </div>

          {/* Diagonal Glass Reflection */}
          <div
            className="pointer-events-none absolute inset-0 z-30"
            style={{
              background:
                'linear-gradient(125deg, rgba(255, 255, 255, 0.11) 0%, rgba(255, 255, 255, 0.03) 36%, transparent 52%)',
            }}
          />
        </div>
      </div>

      {/* ── Space Black Unibody Base ── */}
      <div
        className="relative mx-auto rounded-b-[12px] rounded-t-[3px]"
        style={{
          width: '340px',
          height: '92px',
          background:
            'linear-gradient(180deg, #1b1e26 0%, #14171f 55%, #0d0f15 100%)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderTop: '1px solid rgba(255, 255, 255, 0.2)',
          boxShadow:
            '0 18px 34px -8px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
          transform: 'rotateX(68deg)',
          transformOrigin: 'top center',
        }}
      >
        {/* Dark Hinge Clutch Bar */}
        <div
          className="mx-auto rounded-b-[3px]"
          style={{
            width: '210px',
            height: '6px',
            background: '#080a0f',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        />

        {/* Keyboard Deck Row: Speaker Grilles + Recessed Chiclet Keyboard */}
        <div className="flex items-center justify-between px-4 mt-1.5">
          {/* Left Speaker Grille */}
          <div
            className="rounded-[2px]"
            style={{
              width: '18px',
              height: '44px',
              backgroundImage:
                'radial-gradient(rgba(255,255,255,0.18) 0.6px, transparent 0.6px)',
              backgroundSize: '3px 3px',
              opacity: 0.55,
            }}
          />

          {/* Recessed Backlit Chiclet Keyboard Grid */}
          <div
            className="rounded-[4px] p-1 grid grid-cols-12 gap-[2px]"
            style={{
              width: '246px',
              height: '46px',
              background: '#090b10',
              border: '1px solid rgba(255, 255, 255, 0.06)',
              boxShadow: 'inset 0 1px 3px rgba(0, 0, 0, 0.9)',
            }}
          >
            {Array.from({ length: 48 }).map((_, i) => (
              <div
                key={i}
                className="rounded-[1.5px]"
                style={{
                  background: '#161922',
                  borderTop: '0.5px solid rgba(255, 255, 255, 0.1)',
                  boxShadow: '0 0.5px 0 rgba(0, 0, 0, 0.8)',
                }}
              />
            ))}
          </div>

          {/* Right Speaker Grille */}
          <div
            className="rounded-[2px]"
            style={{
              width: '18px',
              height: '44px',
              backgroundImage:
                'radial-gradient(rgba(255,255,255,0.18) 0.6px, transparent 0.6px)',
              backgroundSize: '3px 3px',
              opacity: 0.55,
            }}
          />
        </div>

        {/* Force Touch Glass Trackpad */}
        <div
          className="mx-auto mt-1.5 rounded-[4px]"
          style={{
            width: '94px',
            height: '24px',
            background: 'linear-gradient(180deg, #151821 0%, #11141c 100%)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            boxShadow: 'inset 0 1px 2px rgba(0, 0, 0, 0.6)',
          }}
        />

        {/* Chamfered Front Lip with Thumb Notch */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[5px] rounded-b-[12px] flex justify-center"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0.5) 100%)',
          }}
        >
          <div
            className="rounded-b-full"
            style={{
              width: '42px',
              height: '3px',
              background: '#07090d',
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

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SITES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused]);

  // Map each site index to its current slot (0 = Back-Left, 1 = Center Active, 2 = Front-Right)
  const getSlotForSite = (siteIdx: number) => {
    const offset = (siteIdx - activeIndex + 1 + SITES.length) % SITES.length;
    return SLOTS[offset];
  };

  return (
    <div
      className="relative w-full flex flex-col items-center justify-center bg-transparent py-4 md:py-0"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Subtle Blue / Indigo Ambient Radial Glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(59, 130, 246, 0.22) 0%, rgba(99, 102, 241, 0.14) 45%, transparent 72%)',
        }}
      />

      {/* Responsive 3D Stage */}
      <div
        className="relative flex items-center justify-center scale-[0.72] sm:scale-[0.82] xl:scale-[0.9]"
        style={{
          width: '440px',
          height: '320px',
          perspective: '1800px',
        }}
      >
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{
            transformStyle: 'preserve-3d',
            transform: 'rotateX(34deg) rotateY(-38deg) rotateZ(20deg)',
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
                <MacBookProMockup site={site} isActive={isCenter} />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Minimal Indicator Dots */}
      <div className="relative z-20 flex items-center justify-center gap-2 mt-2">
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
