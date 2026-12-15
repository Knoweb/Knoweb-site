'use client';

import { useEffect, useRef } from 'react';

interface Node3D {
  baseX: number;
  baseY: number;
  baseZ: number;
  x: number;
  y: number;
  z: number;
  size: number;
  color: string;
  glowColor: string;
  pulsePhase: number;
  pulseSpeed: number;
  isSatellite: boolean;
}

export default function HeroConstellationBg() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let isVisible = true;
    let startTime = performance.now();

    const isTouchDevice =
      typeof window !== 'undefined' &&
      ('ontouchstart' in window || navigator.maxTouchPoints > 0);

    const palette = [
      { color: '#A855F7', glow: '168, 85, 247' },
      { color: '#00E5FF', glow: '0, 229, 255' },
      { color: '#3B82F6', glow: '59, 130, 246' },
      { color: '#E879F9', glow: '232, 121, 249' },
      { color: '#C084FC', glow: '192, 132, 252' },
      { color: '#818CF8', glow: '129, 140, 248' },
    ];

    let nodes: Node3D[] = [];
    let baseRadius = 220;
    let nodeCount = 84;
    let satelliteCount = 26;

    const buildNodes = () => {
      const width = window.innerWidth;
      const isMobile = width < 768;

      nodeCount = isMobile ? 42 : 84;
      satelliteCount = isMobile ? 12 : 26;
      baseRadius = isMobile ? 145 : 225;
      nodes = [];

      for (let i = 0; i < nodeCount; i++) {
        const phi = Math.acos(-1 + (2 * i) / nodeCount);
        const theta = Math.sqrt(nodeCount * Math.PI) * phi;
        const r = baseRadius * (0.68 + (i % 9) * 0.05 + Math.random() * 0.12);

        const col = palette[i % palette.length];
        nodes.push({
          baseX: r * Math.sin(phi) * Math.cos(theta),
          baseY: r * Math.sin(phi) * Math.sin(theta) * 0.92,
          baseZ: r * Math.cos(phi),
          x: 0,
          y: 0,
          z: 0,
          size: isMobile ? 1.4 : 1.3 + Math.random() * 1.7,
          color: col.color,
          glowColor: col.glow,
          pulsePhase: Math.random() * Math.PI * 2,
          pulseSpeed: 0.02 + Math.random() * 0.03,
          isSatellite: false,
        });
      }

      for (let i = 0; i < satelliteCount; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(Math.random() * 2 - 1);
        const r = baseRadius * (1.25 + Math.random() * 0.55);

        const col = palette[Math.floor(Math.random() * palette.length)];
        nodes.push({
          baseX: r * Math.sin(phi) * Math.cos(theta),
          baseY: r * Math.sin(phi) * Math.sin(theta),
          baseZ: r * Math.cos(phi),
          x: 0,
          y: 0,
          z: 0,
          size: 0.8 + Math.random() * 1.1,
          color: col.color,
          glowColor: col.glow,
          pulsePhase: Math.random() * Math.PI * 2,
          pulseSpeed: 0.015 + Math.random() * 0.02,
          isSatellite: true,
        });
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = parent.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildNodes();
    };

    resize();
    window.addEventListener('resize', resize);

    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let mousePixelX = -9999;
    let mousePixelY = -9999;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      targetMouseX = (nx - 0.5) * 0.5;
      targetMouseY = (ny - 0.5) * 0.4;
      mousePixelX = e.clientX - rect.left;
      mousePixelY = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      targetMouseX = 0;
      targetMouseY = 0;
      mousePixelX = -9999;
      mousePixelY = -9999;
    };

    if (!isTouchDevice) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      document.addEventListener('mouseleave', handleMouseLeave);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    let idleRotY = 0.35;
    let idleRotX = 0.18;

    const render = (now: number) => {
      if (isVisible) {
        const elapsed = (now - startTime) * 0.001;
        const rect = canvas.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;

        ctx.clearRect(0, 0, width, height);

        idleRotY += 0.0035;
        idleRotX += 0.0009;

        if (!isTouchDevice) {
          currentMouseX += (targetMouseX - currentMouseX) * 0.045;
          currentMouseY += (targetMouseY - currentMouseY) * 0.045;
        }

        const rotY = idleRotY + currentMouseX * 0.65;
        const rotX = 0.22 + Math.sin(idleRotX) * 0.08 + currentMouseY * 0.45;
        const floatY = Math.sin(elapsed * 0.95) * 11;

        const isMobile = width < 768;
        const isTablet = width >= 768 && width < 1024;
        const centerX = isMobile
          ? width * 0.76
          : isTablet
            ? width * 0.68
            : width * 0.73;
        const centerY = isMobile
          ? height * 0.35 + floatY
          : height * 0.48 + floatY;
        const fov = 430;

        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);

        const totalNodes = nodes.length;

        for (let i = 0; i < totalNodes; i++) {
          const n = nodes[i];
          n.pulsePhase += n.pulseSpeed;

          const x1 = n.baseX * cosY - n.baseZ * sinY;
          const z1 = n.baseZ * cosY + n.baseX * sinY;
          const y1 = n.baseY * cosX - z1 * sinX;
          const z2 = z1 * cosX + n.baseY * sinX;

          const scale = fov / (fov + z2);
          let px = centerX + x1 * scale;
          let py = centerY + y1 * scale;

          if (!isTouchDevice && mousePixelX > 0 && !n.isSatellite) {
            const mdx = px - mousePixelX;
            const mdy = py - mousePixelY;
            const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
            if (mDist < 160 && mDist > 0) {
              const pullFactor = (1 - mDist / 160) * 12;
              px += (mdx / mDist) * pullFactor;
              py += (mdy / mDist) * pullFactor;
            }
          }

          n.x = px;
          n.y = py;
          n.z = z2;
        }

        const maxDist = isMobile ? 85 : 124;
        const maxDistSq = maxDist * maxDist;

        for (let i = 0; i < nodeCount; i++) {
          const n1 = nodes[i];
          for (let j = i + 1; j < nodeCount; j++) {
            const n2 = nodes[j];
            const dx = n1.x - n2.x;
            const dy = n1.y - n2.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < maxDistSq) {
              const dist = Math.sqrt(distSq);
              const proximity = 1 - dist / maxDist;
              const avgZ = (n1.z + n2.z) * 0.5;
              const depthFade = Math.max(0.12, Math.min(1, 1 - avgZ / (baseRadius * 1.4)));
              const alpha = proximity * depthFade * 0.34;

              ctx.beginPath();
              ctx.moveTo(n1.x, n1.y);
              ctx.lineTo(n2.x, n2.y);
              ctx.strokeStyle = `rgba(${n1.glowColor}, ${alpha})`;
              ctx.lineWidth = 0.75 * proximity + 0.25;
              ctx.stroke();
            }
          }
        }

        const sortedNodes = [...nodes].sort((a, b) => b.z - a.z);
        for (let i = 0; i < sortedNodes.length; i++) {
          const n = sortedNodes[i];
          const depthFactor = Math.max(0.25, Math.min(1.15, 1 - n.z / (baseRadius * 1.5)));
          const pulse = 0.7 + 0.3 * Math.sin(n.pulsePhase);
          const radius = n.size * depthFactor;

          const haloRadius = radius * (n.isSatellite ? 2.5 : 4.2);
          const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, haloRadius);
          grad.addColorStop(0, `rgba(${n.glowColor}, ${0.55 * depthFactor * pulse})`);
          grad.addColorStop(0.5, `rgba(${n.glowColor}, ${0.18 * depthFactor * pulse})`);
          grad.addColorStop(1, `rgba(${n.glowColor}, 0)`);

          ctx.beginPath();
          ctx.arc(n.x, n.y, haloRadius, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
          ctx.fillStyle = n.color;
          ctx.globalAlpha = Math.min(1, 0.75 * depthFactor + 0.25 * pulse);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame((t) => {
      startTime = t;
      render(t);
    });

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (!isTouchDevice) {
        window.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseleave', handleMouseLeave);
      }
      window.removeEventListener('resize', resize);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        bottom: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
}
