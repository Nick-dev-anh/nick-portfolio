"use client";

import React from "react";

interface NickLogoProps {
  className?: string;
  size?: number;
}

export function NickLogo({ className = "", size = 36 }: NickLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 transition-transform duration-300 group-hover:scale-105 ${className}`}
      aria-label="Nick Logo"
    >
      <defs>
        {/* Outer radial glow */}
        <radialGradient id="logoBgGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#141C2B" />
          <stop offset="100%" stopColor="#05070A" />
        </radialGradient>

        {/* Lime diagonal gradient */}
        <linearGradient id="limeSlashGrad" x1="28" y1="24" x2="72" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="35%" stopColor="#39FF14" />
          <stop offset="100%" stopColor="#16E064" />
        </linearGradient>

        {/* Right stem gradient */}
        <linearGradient id="rightStemGrad" x1="65" y1="24" x2="65" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#39FF14" />
        </linearGradient>

        {/* Soft neon filter */}
        <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Circular Badge Base */}
      <circle
        cx="50"
        cy="50"
        r="47"
        fill="url(#logoBgGlow)"
        stroke="#1E293B"
        strokeWidth="2.5"
        className="transition-colors group-hover:stroke-lime/50"
      />

      {/* Subtle Lime Ambient Ring */}
      <circle
        cx="50"
        cy="50"
        r="45"
        stroke="#39FF14"
        strokeWidth="0.8"
        strokeOpacity="0.35"
        className="group-hover:stroke-opacity-80 transition-all"
      />

      {/* Geometric 'N' Monogram */}
      <g filter="url(#neonGlow)">
        {/* Left Vertical Pillar (Solid Crisp White) */}
        <rect
          x="28"
          y="24"
          width="8.5"
          height="52"
          rx="2"
          fill="#FFFFFF"
        />

        {/* Diagonal Slash with Electric Lime Gradient */}
        <path
          d="M28.5 24.5L66 73.5H72.5L35 24.5H28.5Z"
          fill="url(#limeSlashGrad)"
        />

        {/* Right Vertical Pillar with Subtle Lime Accent */}
        <rect
          x="63.5"
          y="24"
          width="8.5"
          height="52"
          rx="2"
          fill="url(#rightStemGrad)"
        />
      </g>
    </svg>
  );
}
