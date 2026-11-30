'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, PanInfo } from 'framer-motion';

export interface ErpPillarItem {
  id: string;
  pillarNumber: string;
  shortTitle: string;
  title: string;
  summary: string;
  points: string[];
  icon: React.ReactNode;
  accentColor: string;
  lightBg: string;
  image: string;
}

export const ERP_PILLARS_DATA: ErpPillarItem[] = [
  {
    id: 'sales',
    pillarNumber: '01',
    shortTitle: 'Sales & Distrib.',
    title: 'Sales & Distribution',
    summary:
      'Quotations, sales orders, delivery dispatch notes, and receivables tracking across all sales channels.',
    points: [
      'Multi-channel order capture & approvals',
      'Flexible price lists, discounts & promotions',
      'Delivery scheduling & fulfillment tracking',
      'Customer credit limits & aging analyses',
    ],
    accentColor: '#0284C7',
    lightBg: 'rgba(2, 132, 199, 0.08)',
    image: '/card1.jpg',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="20" x2="12" y2="10" />
        <line x1="18" y1="20" x2="18" y2="4" />
        <line x1="6" y1="20" x2="6" y2="16" />
      </svg>
    ),
  },
  {
    id: 'purchasing',
    pillarNumber: '02',
    shortTitle: 'Purchasing',
    title: 'Purchasing & Procurement',
    summary:
      'Standardized purchase requests, supplier quotations, purchase orders, and goods receipt verification.',
    points: [
      'Purchase requisitions & multi-level sign-offs',
      'Vendor price comparison & purchase orders',
      'Goods Receipt Notes (GRN) & 3-way matching',
      'Supplier payment tracking & credit control',
    ],
    accentColor: '#4F46E5',
    lightBg: 'rgba(79, 70, 229, 0.08)',
    image: '/card2.jpg',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
  },
  {
    id: 'inventory',
    pillarNumber: '03',
    shortTitle: 'Inventory',
    title: 'Inventory & Warehouse',
    summary:
      'Complete inventory visibility across warehouses, retail locations, and transit hubs.',
    points: [
      'Real-time multi-location stock balances',
      'Batch numbers, serial tracking & expiry dates',
      'Inter-branch stock transfers & transit records',
      'Automated re-order levels & stock valuation (FIFO/Weighted Avg)',
    ],
    accentColor: '#0052FF',
    lightBg: 'rgba(0, 82, 255, 0.08)',
    image: '/card3.jpg',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
  },
  {
    id: 'finance',
    pillarNumber: '04',
    shortTitle: 'Financial Mgmt',
    title: 'Financial Management',
    summary:
      'Automated accounting entries linked directly to sales, purchases, payroll, and banking operations.',
    points: [
      'General ledger, accounts payable & receivable',
      'Bank reconciliation & cash flow tracking',
      'Real-time P&L, balance sheets & tax reports',
      'Multi-currency transactions & audit logging',
    ],
    accentColor: '#0D9488',
    lightBg: 'rgba(13, 148, 136, 0.08)',
    image: '/card4.jpg',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <line x1="12" y1="8" x2="12" y2="16" />
        <line x1="8" y1="12" x2="16" y2="12" />
      </svg>
    ),
  },
  {
    id: 'governance',
    pillarNumber: '05',
    shortTitle: 'Governance',
    title: 'Administration & Governance',
    summary:
      'Granular security roles, approval hierarchies, and executive dashboards for complete operational control.',
    points: [
      'Role-based permissions & secure audit trails',
      'Custom approval workflows for high-value actions',
      'Automated daily/weekly executive summary alerts',
      'Configurable report generator for audits',
    ],
    accentColor: '#7C3AED',
    lightBg: 'rgba(124, 58, 237, 0.08)',
    image: '/card5.jpg',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
];

interface ErpPillarsCoverflowProps {
  items?: ErpPillarItem[];
  autoPlayInterval?: number;
  title?: string;
  subtitle?: string;
}

export default function ErpPillarsCoverflow({
  items = ERP_PILLARS_DATA,
  autoPlayInterval = 3500,
  title = 'The 5 Connected Pillars',
  subtitle = 'Configured to your business structure so your departments operate on one single source of truth.',
}: ErpPillarsCoverflowProps) {
  // Center on Inventory & Warehouse (Index 2) by default
  const [activeIndex, setActiveIndex] = useState(2);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [windowWidth, setWindowWidth] = useState(1200);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);
  const dragStartY = useRef<number | null>(null);
  const dragMovedRef = useRef<boolean>(false);
  const count = items.length;

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const nextCard = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  const prevCard = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  // Continuous auto swipe functionality:
  // Automatically advances every 3.5s, pauses smoothly when mouse hovers over cards, and resumes when mouse leaves.
  useEffect(() => {
    if (isHovered || isDragging) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, autoPlayInterval);

    return () => clearInterval(timer);
  }, [isHovered, isDragging, activeIndex, autoPlayInterval, count]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        prevCard();
      } else if (e.key === 'ArrowRight') {
        nextCard();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextCard, prevCard]);

  // Framer Motion Drag handling for desktop mouse
  const handleDragEnd = (_e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 30;
    const velocityThreshold = 160;
    if (info.offset.x < -threshold || info.velocity.x < -velocityThreshold) {
      nextCard();
    } else if (info.offset.x > threshold || info.velocity.x > velocityThreshold) {
      prevCard();
    }
    setTimeout(() => {
      dragMovedRef.current = false;
      setIsDragging(false);
    }, 80);
  };

  // Native Touch Swipe Handlers for guaranteed mobile touchscreen swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    dragStartX.current = e.touches[0].clientX;
    dragStartY.current = e.touches[0].clientY;
    dragMovedRef.current = false;
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (dragStartX.current === null) return;
    const diffX = e.touches[0].clientX - dragStartX.current;
    if (Math.abs(diffX) > 10) {
      dragMovedRef.current = true;
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (dragStartX.current !== null) {
      const diffX = e.changedTouches[0].clientX - dragStartX.current;
      const diffY = e.changedTouches[0].clientY - (dragStartY.current ?? 0);
      // If primarily horizontal and exceeds 30px threshold
      if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 30) {
        if (diffX < 0) {
          nextCard();
        } else {
          prevCard();
        }
      }
    }
    dragStartX.current = null;
    dragStartY.current = null;
    setTimeout(() => {
      dragMovedRef.current = false;
      setIsDragging(false);
    }, 80);
  };

  /**
   * Calculate 3D cylindrical transform along the curved cylindrical arc.
   * - Diff represents relative distance from active center card (-2, -1, 0, 1, 2)
   * - Center card: scale(1.04), rotateY(0deg), translateZ(40px), opacity 1, sharp focus
   * - Inactive cards: curved outward along Y-axis up to 35deg, translated back in Z-axis, with depth-of-field blur
   */
  const getCardTransform = (index: number) => {
    let diff = index - activeIndex;

    // Wrap around for seamless circular carousel
    if (diff > 2) diff -= count;
    if (diff < -2) diff += count;

    const isCenter = diff === 0;
    const absDiff = Math.abs(diff);

    // Cylindrical arc mathematics:
    // Inward Y-axis perspective rotation up to 28 degrees
    const rotateY = diff * -28;
    // Spacing along the horizontal cylindrical arc, adapted to viewport width to prevent awkward overlap
    const spacing = windowWidth < 640 ? 280 : windowWidth < 1024 ? 320 : 350;
    const translateX = diff * spacing;
    // Deep Z-axis recession bending cards into the background cylinder
    const translateZ = isCenter ? 50 : -absDiff * 130;
    // Scale down inactive cards smoothly, keeping active center card prominent
    const scale = isCenter ? 1.05 : Math.max(0.78, 1 - absDiff * 0.13);
    // Smooth opacity falloff
    const opacity = isCenter ? 1 : Math.max(0.50, 0.88 - absDiff * 0.22);
    // Depth-of-field blur distortion
    const blur = isCenter ? 0 : absDiff === 1 ? 1.5 : 3.5;
    // Z-index hierarchy
    const zIndex = 30 - absDiff * 8;

    return {
      rotateY,
      translateX,
      translateZ,
      scale,
      opacity,
      blur,
      zIndex,
      isCenter,
      diff,
    };
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-hidden select-none py-20 md:py-24"
      style={{
        background: 'linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 45%, #F8FAFC 100%)',
        borderTop: '1px solid #E2E8F0',
        borderBottom: '1px solid #E2E8F0',
      }}
    >
      {/* ── Crisp Studio Light Atmosphere (Radial Soft Lighting) ── */}
      <div
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full blur-[110px] opacity-60"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(0, 82, 255, 0.08) 0%, rgba(2, 132, 199, 0.04) 40%, transparent 70%)',
        }}
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[650px] h-[260px] rounded-full blur-[90px] opacity-40"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(124, 58, 237, 0.06) 0%, transparent 70%)',
        }}
      />

      <div
        className="relative z-10 w-full max-w-[1240px] mx-auto px-4 flex flex-col items-center"
        style={{
          marginLeft: 'auto',
          marginRight: 'auto',
        }}
      >
        {/* ── Section Header (Apple-Style Pure Minimalist Luxury) ── */}
        <div
          className="relative w-full flex flex-col items-center justify-center text-center mx-auto mb-14 sm:mb-18 md:mb-20"
          style={{
            maxWidth: '780px',
            marginLeft: 'auto',
            marginRight: 'auto',
            textAlign: 'center',
          }}
        >
          {/* Subtle Ambient Radial Lighting Behind Header */}
          <div
            className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-[620px] h-[260px] rounded-full blur-[80px] opacity-70"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(0, 82, 255, 0.08) 0%, rgba(99, 102, 241, 0.04) 50%, transparent 70%)',
            }}
          />

          {/* Luxury Glassmorphic Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '6px 18px',
              borderRadius: '999px',
              background: 'rgba(0, 82, 255, 0.05)',
              border: '1px solid rgba(0, 82, 255, 0.16)',
              backdropFilter: 'blur(12px)',
              boxShadow: '0 2px 10px rgba(0, 82, 255, 0.05)',
              color: '#0052FF',
              fontSize: '0.76rem',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: '18px',
              marginLeft: 'auto',
              marginRight: 'auto',
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: '#0052FF',
                boxShadow: '0 0 8px rgba(0, 82, 255, 0.8)',
              }}
            />
            Unified ERP Architecture
          </div>

          {/* Heading with Authoritative Typography */}
          <h2
            style={{
              fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
              fontSize: 'clamp(2.2rem, 3.8vw, 3.2rem)',
              fontWeight: 800,
              letterSpacing: '-0.035em',
              lineHeight: 1.15,
              color: '#0A192F',
              textAlign: 'center',
              margin: '0 0 16px',
              width: '100%',
            }}
          >
            {title}
          </h2>

          {/* Subtitle with High-Legibility Editorial Spacing */}
          <p
            style={{
              fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
              fontSize: 'clamp(1rem, 1.25vw, 1.12rem)',
              fontWeight: 400,
              color: '#475569',
              lineHeight: 1.65,
              letterSpacing: '-0.01em',
              maxWidth: '620px',
              margin: '0 auto',
              textAlign: 'center',
              width: '100%',
            }}
          >
            {subtitle}
          </p>
        </div>

        {/* ── 3D Cylindrical Carousel Stage ── */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative w-full h-[515px] sm:h-[530px] md:h-[545px] flex items-center justify-center pt-2"
          style={{
            perspective: '1400px',
            perspectiveOrigin: 'center center',
          }}
        >
          {/* Floating Left Arrow Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              prevCard();
            }}
            aria-label="Previous Pillar"
            className="absolute left-2 sm:left-4 md:left-6 top-1/2 -translate-y-1/2 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 hover:bg-white border border-slate-200/90 shadow-md flex items-center justify-center text-slate-700 hover:text-[#0052FF] hover:border-blue-400 active:scale-95 transition-all backdrop-blur-sm cursor-pointer"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {/* Floating Right Arrow Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              nextCard();
            }}
            aria-label="Next Pillar"
            className="absolute right-2 sm:right-4 md:right-6 top-1/2 -translate-y-1/2 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 hover:bg-white border border-slate-200/90 shadow-md flex items-center justify-center text-slate-700 hover:text-[#0052FF] hover:border-blue-400 active:scale-95 transition-all backdrop-blur-sm cursor-pointer"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          {/* Framer Motion Gesture Drag Surface with Dual Touch/Pointer Swipe Support */}
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            dragSnapToOrigin={true}
            onDragStart={() => {
              dragMovedRef.current = true;
              setIsDragging(true);
            }}
            onDragEnd={handleDragEnd}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className="relative w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {items.map((pillar, index) => {
              const { rotateY, translateX, translateZ, scale, opacity, blur, zIndex, isCenter, diff } =
                getCardTransform(index);

              return (
                <motion.div
                  key={pillar.id}
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  onClick={() => {
                    if (!dragMovedRef.current) {
                      setActiveIndex(index);
                    }
                  }}
                  animate={{
                    x: translateX,
                    z: translateZ,
                    rotateY: rotateY,
                    scale: scale,
                    opacity: opacity,
                    filter: `blur(${blur}px)`,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 220,
                    damping: 24,
                    mass: 0.85,
                  }}
                  className={`absolute top-1/2 -translate-y-1/2 w-[335px] sm:w-[365px] md:w-[390px] h-[465px] sm:h-[475px] rounded-2xl overflow-hidden flex flex-col transition-shadow duration-300 ${isCenter
                    ? 'cursor-default ring-1 ring-blue-500/20'
                    : 'cursor-pointer hover:shadow-lg'
                    }`}
                  style={{
                    zIndex,
                    transformStyle: 'preserve-3d',
                    willChange: 'transform, opacity, filter',
                    // Center card: Solid Crisp White. Side cards: Frosted paper texture
                    background: isCenter
                      ? '#FFFFFF'
                      : 'rgba(255, 255, 255, 0.94)',
                    backdropFilter: isCenter ? 'none' : 'blur(12px)',
                    // Active center card gets a crisp 2px blue accent border (#0052FF)
                    border: isCenter
                      ? '2px solid #0052FF'
                      : '1px solid rgba(226, 232, 240, 0.95)',
                    // High-fidelity studio drop shadow with inertial pop
                    boxShadow: isCenter
                      ? '0 30px 60px -12px rgba(15, 23, 42, 0.18), 0 0 0 1px rgba(0, 82, 255, 0.15), 0 12px 30px -4px rgba(0, 82, 255, 0.14)'
                      : '0 10px 25px -6px rgba(15, 23, 42, 0.06), 0 2px 6px -1px rgba(15, 23, 42, 0.04)',
                  }}
                >
                  {/* Subtle Cylindrical Shading Overlay (Simulates cylindrical curved lighting) */}
                  {!isCenter && (
                    <div
                      className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 z-30"
                      style={{
                        background:
                          diff < 0
                            ? 'linear-gradient(90deg, rgba(15, 23, 42, 0.07) 0%, transparent 45%)'
                            : 'linear-gradient(270deg, rgba(15, 23, 42, 0.07) 0%, transparent 45%)',
                      }}
                    />
                  )}

                  {/* ── Top Visual Header with Prominent High-Resolution Card Graphic ── */}
                  <div className="relative w-full h-[155px] sm:h-[165px] overflow-hidden bg-slate-100 shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={pillar.image}
                      alt={pillar.title}
                      className={`w-full h-full object-cover object-center transition-transform duration-500 ${isCenter ? 'scale-100' : 'scale-105 filter brightness-95'
                        }`}
                      loading="eager"
                    />

                    {/* Gradient Overlay for Text & Badge Legibility */}
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(10, 25, 47, 0.35) 0%, transparent 45%, rgba(10, 25, 47, 0.50) 100%)',
                      }}
                    />

                    {/* Top Icon Floating Over Image */}
                    <div className="absolute top-3.5 left-3.5 z-10 pointer-events-none">
                      {/* Frosted Glass Icon */}
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center backdrop-blur-md shadow-md transition-all duration-300"
                        style={{
                          background: isCenter ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.85)',
                          border: isCenter ? `1.5px solid ${pillar.accentColor}` : '1px solid rgba(255, 255, 255, 0.8)',
                          color: isCenter ? pillar.accentColor : '#334155',
                        }}
                      >
                        {pillar.icon}
                      </div>
                    </div>
                  </div>

                  {/* ── Card Body Content: Natural, Cohesive Flow (No Giant White Void) ── */}
                  <div className="px-5 sm:px-6 pt-3.5 pb-4 flex-1 flex flex-col justify-start items-center text-center relative z-10 w-full">
                    {/* Header info */}
                    <div className="w-full flex flex-col items-center mb-2.5">
                      <h3
                        className="text-[18px] sm:text-[20px] font-extrabold text-[#0A192F] tracking-tight leading-snug mb-1 text-center"
                        style={{
                          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                          letterSpacing: '-0.02em',
                        }}
                      >
                        {pillar.title}
                      </h3>

                      <p className="text-slate-500 text-xs sm:text-[12.5px] leading-relaxed text-center max-w-[325px] mx-auto">
                        {pillar.summary}
                      </p>
                    </div>

                    {/* 4 Structured Capability Rows with Balanced Spacing */}
                    <div className="w-full flex flex-col gap-2">
                      {pillar.points.map((point, idx) => (
                        <div
                          key={idx}
                          className="w-full flex items-center gap-2.5 px-3 py-2 sm:py-2.5 rounded-xl transition-all duration-200 text-left shadow-sm"
                          style={{
                            background: isCenter ? '#F8FAFC' : 'rgba(248, 250, 252, 0.85)',
                            border: isCenter ? '1px solid #E2E8F0' : '1px solid rgba(226, 232, 240, 0.6)',
                          }}
                        >
                          <span
                            className="w-[20px] h-[20px] rounded-md flex items-center justify-center shrink-0"
                            style={{
                              background: isCenter ? `${pillar.accentColor}14` : '#F1F5F9',
                              border: isCenter ? `1px solid ${pillar.accentColor}35` : '1px solid #E2E8F0',
                              color: isCenter ? pillar.accentColor : '#94A3B8',
                            }}
                          >
                            <svg
                              width="11"
                              height="11"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          </span>
                          <span className="text-[12px] sm:text-[12.5px] font-semibold text-slate-800 leading-snug">
                            {point}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
