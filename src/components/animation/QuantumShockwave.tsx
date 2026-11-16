"use client";

import React, { useEffect, useRef, useState } from "react";

export interface QuantumShockwaveProps {
  active: boolean;
  onComplete?: () => void;
}

export function QuantumShockwave({ active, onComplete }: QuantumShockwaveProps) {
  const [coords, setCoords] = useState<{ x: number; y: number }>({ x: 50, y: 32 });
  const [animating, setAnimating] = useState(false);

  const ringRef = useRef<SVGCircleElement | null>(null);
  const outerRingRef = useRef<SVGCircleElement | null>(null);
  const coreFlashRef = useRef<SVGCircleElement | null>(null);
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!active) return;

    // 1. Locate live pixel center of #navbar-logo-target
    const targetEl = document.getElementById("navbar-logo-target");
    const rect = targetEl?.getBoundingClientRect();
    const originX = rect ? rect.left + rect.width / 2 : 52;
    const originY = rect ? rect.top + rect.height / 2 : 32;

    setCoords({ x: originX, y: originY });
    setAnimating(true);

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      if (onComplete) onComplete();
      setAnimating(false);
      return;
    }

    const duration = 1600; // Cinematic 1.6s wave traversal across entire screen
    const maxRadius = Math.hypot(window.innerWidth, window.innerHeight) * 1.15;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const p = Math.min(1, elapsed / duration);

      // Fast-out, expansive exponential wave progression
      const ease = 1 - Math.pow(1 - p, 2.2);
      const currentR = maxRadius * ease;

      // Opacity envelope: stays luminous across 75% of flight, gracefully dissipating as it passes screen bounds
      const alpha = p < 0.75 ? 1 : Math.max(0, 1 - (p - 0.75) / 0.25);

      // Primary Wavefront Ring
      if (ringRef.current) {
        ringRef.current.setAttribute("r", currentR.toFixed(1));
        ringRef.current.style.opacity = (alpha * 0.95).toFixed(3);
        const strokeW = Math.max(2.5, 7 * (1 - p * 0.55));
        ringRef.current.setAttribute("stroke-width", strokeW.toFixed(1));
      }

      // Secondary Emerald Compression Ring (trailing 42px behind)
      if (outerRingRef.current) {
        const secR = Math.max(0, currentR - 42 * (1 - p * 0.4));
        outerRingRef.current.setAttribute("r", secR.toFixed(1));
        outerRingRef.current.style.opacity = (alpha * 0.7).toFixed(3);
      }

      // Initial Impact Flash Bloom (concentrated at docking impact point, fades within 280ms)
      if (coreFlashRef.current) {
        const flashP = Math.min(1, elapsed / 280);
        const flashR = 24 + flashP * 110;
        const flashAlpha = Math.max(0, 1 - flashP);
        coreFlashRef.current.setAttribute("r", flashR.toFixed(1));
        coreFlashRef.current.style.opacity = flashAlpha.toFixed(2);
      }

      if (p < 1) {
        animFrameRef.current = requestAnimationFrame(tick);
      } else {
        setAnimating(false);
        if (onComplete) onComplete();
      }
    };

    animFrameRef.current = requestAnimationFrame(tick);

    return () => {
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [active, onComplete]);

  if (!animating && !active) return null;

  return (
    <svg
      className="fixed inset-0 w-full h-full pointer-events-none z-[58] overflow-visible"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        {/* Quantum Shockwave Laser Gradient: White-Hot leading edge with electric lime & emerald wake */}
        <radialGradient id="wavefrontLaserGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="35%" stopColor="#39FF14" stopOpacity="0.85" />
          <stop offset="70%" stopColor="#10B981" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#39FF14" stopOpacity="0" />
        </radialGradient>

        {/* High-Energy Glow Filters */}
        <filter id="wavefrontLaserGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="b1" />
          <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="b2" />
          <feMerge>
            <feMergeNode in="b2" />
            <feMergeNode in="b1" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="wavefrontCoreGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="16" />
        </filter>
      </defs>

      {/* 1. Impact Origin Core Flare */}
      <circle
        ref={coreFlashRef}
        cx={coords.x}
        cy={coords.y}
        r="24"
        fill="#39FF14"
        filter="url(#wavefrontCoreGlow)"
        opacity="0"
      />

      {/* 2. Secondary Compression Wave Ring (Emerald) */}
      <circle
        ref={outerRingRef}
        cx={coords.x}
        cy={coords.y}
        r="0"
        fill="none"
        stroke="#10B981"
        strokeWidth="2"
        opacity="0"
      />

      {/* 3. Primary Quantum Shockwave Ring (Electric Neon Lime + White Core) */}
      <circle
        ref={ringRef}
        cx={coords.x}
        cy={coords.y}
        r="0"
        fill="none"
        stroke="#39FF14"
        strokeWidth="5"
        filter="url(#wavefrontLaserGlow)"
        opacity="0"
      />

      {/* 4. Razor Sharp White-Hot Front Crest */}
      <circle
        cx={coords.x}
        cy={coords.y}
        r={ringRef.current?.getAttribute("r") ?? "0"}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.2"
        strokeOpacity="0.75"
      />
    </svg>
  );
}
