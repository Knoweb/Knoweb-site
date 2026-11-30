'use client';

import React from 'react';

interface TechIconProps {
  size?: number | string;
  className?: string;
  idPrefix?: string;
  color?: string;
  strokeWidth?: number | string;
}

const DEFAULT_GRADIENT = (id: string) => (
  <defs>
    <linearGradient id={id} x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#D946EF" />
      <stop offset="35%" stopColor="#C084FC" />
      <stop offset="70%" stopColor="#A855F7" />
      <stop offset="100%" stopColor="#6366F1" />
    </linearGradient>
  </defs>
);

/**
 * 1. TechEmailIcon
 * Detailed envelope with broken/segmented contour, inner structural fold lines,
 * top-right speed/notification signal arcs, and micro-accents.
 */
export function TechEmailIcon({ size = 32, className = '', idPrefix = 'tech-email', color }: TechIconProps) {
  const gradId = `${idPrefix}-grad`;
  const strokeColor = color || `url(#${gradId})`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke={strokeColor}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {!color && DEFAULT_GRADIENT(gradId)}

      {/* Segmented Outer Contour with deliberate micro-gaps */}
      <path d="M 12 24 C 12 20 15 18 19 18 L 36 18" />
      <path d="M 44 18 L 47 18 C 51 18 54 21 54 25 L 54 32" />
      <path d="M 54 39 L 54 44 C 54 48 51 51 47 51 L 34 51" />
      <path d="M 26 51 L 19 51 C 15 51 12 48 12 44 L 12 36" />
      <path d="M 12 30 L 12 26" />

      {/* Main Flap Fold with Center Node */}
      <path d="M 13 20 L 29 34.5 C 31 36 33 36 35 34.5 L 51 20" />
      <circle cx="32" cy="35" r="1.5" fill="none" stroke={strokeColor} strokeWidth="1.4" />

      {/* Bottom Corner Diagonal Creases */}
      <path d="M 13 49 L 26 36" />
      <path d="M 51 49 L 38 36" />

      {/* Top-Right Radiating Signal / Notification Arcs */}
      <path d="M 48 12 A 9 9 0 0 1 58 22" />
      <path d="M 52 7 A 15 15 0 0 1 63 18" />

      {/* Left Motion Ticks */}
      <path d="M 5 27 L 8 27" />
      <path d="M 3 33 L 7 33" />
    </svg>
  );
}

/**
 * 2. TechPhoneIcon
 * Modern ergonomic handset with segmented contour, triple layered radiating
 * wireless signal arcs, orbital satellite node, and subtle sound waves.
 */
export function TechPhoneIcon({ size = 32, className = '', idPrefix = 'tech-phone', color }: TechIconProps) {
  const gradId = `${idPrefix}-grad`;
  const strokeColor = color || `url(#${gradId})`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke={strokeColor}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {!color && DEFAULT_GRADIENT(gradId)}

      {/* Segmented Handset Contour */}
      <path d="M 17 19 C 17 14 21 12 25 15 L 29 19 C 31 21 30.5 24 28 26 L 26 27.5 C 27.5 32 31.5 36 36 37.5 L 37.5 35.5 C 39.5 33 42.5 32.5 44.5 34.5 L 48.5 38.5 C 51.5 42 49.5 46 45 48 C 37 51 26 44 19 37 C 12 30 11 19 17 19 Z" />

      {/* Fine inner accent detail line on handset */}
      <path d="M 23 18 L 26 21" />
      <path d="M 43 38 L 46 41" />

      {/* Triple Layered Wireless Signal Arcs (Radiating from top-right) */}
      <path d="M 37 17 A 10 10 0 0 1 47 27" />
      <path d="M 41 11 A 16 16 0 0 1 53 23" />
      <path d="M 45 5 A 23 23 0 0 1 61 21" />

      {/* Outer Satellite Micro-Node & Arc Accent */}
      <circle cx="58" cy="9" r="1.5" fill="none" stroke={strokeColor} strokeWidth="1.4" />
      <path d="M 12 45 A 22 22 0 0 0 25 56" strokeDasharray="3 3" />
    </svg>
  );
}

/**
 * 3. TechWhatsappIcon
 * Intricate tech chat speech bubble with broken outer contour, crisp inner phone
 * receiver, external radiating network node and connectivity pulses.
 */
export function TechWhatsappIcon({ size = 32, className = '', idPrefix = 'tech-wa', color }: TechIconProps) {
  const gradId = `${idPrefix}-grad`;
  const strokeColor = color || `url(#${gradId})`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke={strokeColor}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {!color && DEFAULT_GRADIENT(gradId)}

      {/* Segmented Speech Bubble Outline */}
      <path d="M 32 10 A 19 19 0 0 1 51 29 A 19 19 0 0 1 47 39" />
      <path d="M 44 43 A 19 19 0 0 1 24 48 L 13 52 L 17 41 A 19 19 0 0 1 13 29" />
      <path d="M 15 21 A 19 19 0 0 1 27 10.5" />

      {/* Inner Phone Receiver with tech line art */}
      <path d="M 24 25 C 24 23 26 22 28 24 L 30 26 C 31 27 30 29 29 30 C 30.5 32.5 32.5 34.5 35 36 C 36 35 38 34 39 35 L 41 37 C 43 39 42 41 40 42 C 37 44 32 42 27 37 C 22 32 20 27 24 25 Z" />

      {/* External Network Node (Right side, inspired by reference ss) */}
      <line x1="51" y1="24" x2="57" y2="20" />
      <circle cx="59" cy="18" r="2" fill="none" stroke={strokeColor} strokeWidth="1.4" />

      {/* Top-Left Signal Wave Arc */}
      <path d="M 12 17 A 23 23 0 0 1 20 9" />

      {/* Connectivity Micro-Pulse Dot */}
      <circle cx="49" cy="46" r="1.5" fill="none" stroke={strokeColor} strokeWidth="1.4" />
      <path d="M 8 47 L 5 50" />
    </svg>
  );
}

/**
 * 4. TechLocationIcon
 * Fine-line map pin with broken outer contour, inner radar/target concentric rings,
 * central coordinate dot, and terrain/water ripple curves below the pin tip.
 */
export function TechLocationIcon({ size = 32, className = '', idPrefix = 'tech-loc', color }: TechIconProps) {
  const gradId = `${idPrefix}-grad`;
  const strokeColor = color || `url(#${gradId})`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke={strokeColor}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {!color && DEFAULT_GRADIENT(gradId)}

      {/* Segmented Pin Contour (broken upper arc and lower stem) */}
      <path d="M 32 8 C 22 8 16 16 16 23 C 16 30 24 38 30 45" />
      <path d="M 31 46.5 L 32 48 L 33 46.5" />
      <path d="M 34 45 C 40 38 48 30 48 23 C 48 16 42 8 32 8 Z" />

      {/* Inner Target / Radar Concentric Rings */}
      <circle cx="32" cy="23" r="6.5" strokeDasharray="5 3" />
      <circle cx="32" cy="23" r="2" fill="none" stroke={strokeColor} strokeWidth="1.5" />

      {/* Terrain / Base Ripple Waves (directly matching bridge water waves in reference ss) */}
      <path d="M 16 53 Q 24 50 32 53 Q 40 56 48 53" />
      <path d="M 21 58 Q 26.5 55.5 32 58 Q 37.5 60.5 43 58" />

      {/* Top Orbital Micro-Arc */}
      <path d="M 26 4 A 18 18 0 0 1 38 4" strokeDasharray="3 3" />
    </svg>
  );
}

/**
 * 5. TechSendIcon
 * Dynamic geometric paper plane with broken outer wings, layered inner fold creases,
 * segmented speed flight trails, and directional acceleration nodes.
 */
export function TechSendIcon({ size = 32, className = '', idPrefix = 'tech-send', color }: TechIconProps) {
  const gradId = `${idPrefix}-grad`;
  const strokeColor = color || `url(#${gradId})`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke={strokeColor}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {!color && DEFAULT_GRADIENT(gradId)}

      {/* Main Plane Wing Outlines with subtle structural breaks */}
      <path d="M 16 32 L 56 10" />
      <path d="M 16 32 L 30 38" />
      <path d="M 35 39.5 L 43 49" />
      <path d="M 43 49 L 56 10" />

      {/* Center Fuselage Fold & Keel */}
      <path d="M 56 10 L 33 43 L 33 38" />
      <path d="M 33 43 L 26 35" strokeDasharray="2 3" />

      {/* Flight Speed Trails (Behind the tail) */}
      <path d="M 8 44 L 20 38" strokeDasharray="3 3" />
      <path d="M 14 52 L 28 45" strokeDasharray="4 3" />
      <path d="M 6 50 L 10 48" />

      {/* Directional Acceleration Ticks (Nose) */}
      <path d="M 48 6 L 53 8" />
      <path d="M 59 15 L 61 20" />

      {/* Micro Keel Node */}
      <circle cx="33" cy="43" r="1.5" fill="none" stroke={strokeColor} strokeWidth="1.4" />
    </svg>
  );
}

/**
 * 6. TechLightningIcon
 * Multi-faceted geometric lightning bolt with segmented edges, center faceted crease,
 * satellite energy sparks, orbital arcs, and electric micro-nodes.
 */
export function TechLightningIcon({ size = 32, className = '', idPrefix = 'tech-bolt', color, strokeWidth: strokeWidthProp }: TechIconProps) {
  const gradId = `${idPrefix}-grad`;
  const strokeColor = color || `url(#${gradId})`;
  const actualStroke = strokeWidthProp || (Number(size) <= 20 ? '2.4' : '1.6');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke={strokeColor}
      strokeWidth={actualStroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {!color && DEFAULT_GRADIENT(gradId)}

      {/* Segmented Faceted Bolt Perimeter */}
      <path d="M 37 6 L 22 28 L 33 28" />
      <path d="M 33 28 L 26 56 L 44 28 L 34 28 L 39 8" />

      {/* Inner Facet / Refraction Crease Line */}
      <path d="M 34 16 L 28 28 L 36 32 L 28 50" strokeDasharray="4 2" />

      {/* Radiating Energy Spark Ticks */}
      <path d="M 11 23 L 15 25 L 11 27" />
      <path d="M 46 9 L 50 11 L 46 13" />

      {/* Concentric Electric Arcs */}
      <path d="M 42 16 A 12 12 0 0 1 52 26" />
      <path d="M 14 36 A 12 12 0 0 0 22 46" />

      {/* Satellite Energy Micro-Nodes */}
      <circle cx="50" cy="36" r="1.5" fill="none" stroke={strokeColor} strokeWidth="1.4" />
      <circle cx="12" cy="30" r="1.5" fill="none" stroke={strokeColor} strokeWidth="1.4" />
    </svg>
  );
}

/**
 * 7. TechServicesIcon
 * Sleek dual-tool crossed engineering icon (wrench & screwdriver) with broken tech contours,
 * orbital micro-arcs, and central calibration nodes matching the TechGlow aesthetic.
 */
export function TechServicesIcon({ size = 32, className = '', idPrefix = 'tech-services', color, strokeWidth: strokeWidthProp }: TechIconProps) {
  const gradId = `${idPrefix}-grad`;
  const strokeColor = color || `url(#${gradId})`;
  const actualStroke = strokeWidthProp || (Number(size) <= 20 ? '2.4' : '1.8');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke={strokeColor}
      strokeWidth={actualStroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {!color && DEFAULT_GRADIENT(gradId)}

      {/* Wrench Jaw & Shaft */}
      <path d="M 46 10 C 42 10 38.5 12 36.5 15 L 18 33.5 C 16 35.5 16 38.5 18 40.5 L 23.5 46 C 25.5 48 28.5 48 30.5 46 L 49 27.5 C 52 25.5 54 22 54 18 C 54 16 53 14 52 13 L 45 20 L 40 15 L 47 8 C 46.5 8 46 10 46 10 Z" />

      {/* Screwdriver Shaft & Tip Crossing Behind */}
      <path d="M 19 19 L 10 10 L 6 14 L 15 23" />
      <path d="M 28 36 L 48 56 C 50 58 53 58 55 56 C 57 54 57 51 55 49 L 35 29" strokeDasharray="4 2" />

      {/* Central Calibration Node & Orbital Accents */}
      <circle cx="32" cy="32" r="2" fill="none" stroke={strokeColor} strokeWidth="1.5" />
      <path d="M 12 42 A 16 16 0 0 0 22 52" strokeDasharray="3 3" />
      <circle cx="56" cy="28" r="1.5" fill="none" stroke={strokeColor} strokeWidth="1.5" />
      <path d="M 52 8 L 56 6" />
    </svg>
  );
}
