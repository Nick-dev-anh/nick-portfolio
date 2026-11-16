"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "@/context/ThemeContext";

interface SplineWaveCanvasProps {
  className?: string;
}

export function SplineWaveCanvas({ className = "absolute inset-0 w-full h-full pointer-events-none" }: SplineWaveCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const isRTL = typeof document !== "undefined" && document.documentElement.dir === "rtl";

    let animId: number;
    let width = (canvas.width = canvas.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.offsetHeight || window.innerHeight);

    const defaultCenterX = isRTL ? width * 0.28 : width * 0.72;
    let mouse = { x: defaultCenterX, y: height * 0.45, targetX: defaultCenterX, targetY: height * 0.45 };
    let time = 0;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.offsetHeight || window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
    };

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    let isVisible = true;
    const handleVisibility = () => {
      isVisible = document.visibilityState === "visible";
      if (isVisible) {
        animId = requestAnimationFrame(render);
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    // Number of flowing filament strands in the ribbon
    const STRAND_COUNT = 28;
    const SEGMENTS = 90;

    const render = () => {
      if (!isVisible) return;

      // Smooth mouse follow interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.04;
      mouse.y += (mouse.targetY - mouse.y) * 0.04;

      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        time += 0.012;
      }

      // Base ribbon anchor geometry: positioned opposite the text column
      const currentRTL = document.documentElement.dir === "rtl";
      const centerX = currentRTL ? width * 0.28 : width * 0.72;
      const centerY = height * 0.46;

      // Mouse influence displacement vector
      const mouseInfluenceX = (mouse.x - centerX) * 0.35;
      const mouseInfluenceY = (mouse.y - centerY) * 0.35;

      for (let s = 0; s < STRAND_COUNT; s++) {
        const strandNorm = s / (STRAND_COUNT - 1); // 0 to 1
        const strandOffset = (strandNorm - 0.5) * 85; // Ribbon width spread

        ctx.beginPath();

        for (let i = 0; i <= SEGMENTS; i++) {
          const t = i / SEGMENTS; // 0 to 1
          const angle = t * Math.PI * 2.8 + time * 0.6;

          // 3D Parametric Torus / Mobius Spline Equation
          const radiusBase = Math.min(width, height) * 0.28;
          const radiusMod = Math.sin(t * Math.PI * 3 + time + s * 0.08) * (radiusBase * 0.22);
          const r = radiusBase + radiusMod + strandOffset * Math.cos(angle * 0.5);

          // Perspective 3D rotation projection
          const rawX = r * Math.sin(angle);
          const rawY = r * Math.cos(angle) * 0.58 + Math.sin(t * Math.PI * 2 + time) * 45;
          const rawZ = r * Math.sin(angle * 0.5);

          // Depth scale
          const depthScale = 1 + (rawZ / (radiusBase * 2)) * 0.45;

          // Combine with mouse pull and center anchor
          const px = centerX + rawX * depthScale + (mouseInfluenceX * (1 - t * 0.6));
          const py = centerY + rawY * depthScale + (mouseInfluenceY * (1 - t * 0.6)) + (strandOffset * 0.4);

          if (i === 0) {
            ctx.moveTo(px, py);
          } else {
            ctx.lineTo(px, py);
          }
        }

        // Color and glow: Electric Neon Lime transitioning to Cyber Cyan
        const alpha = (0.15 + (1 - Math.abs(strandNorm - 0.5) * 2) * 0.55) * (isDark ? 0.9 : 0.65);
        
        // Gradient color choice
        const strokeColor = strandNorm < 0.55
          ? `rgba(57, 255, 20, ${alpha})` // Lime
          : `rgba(0, 229, 255, ${alpha})`; // Cyan

        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = strandNorm > 0.35 && strandNorm < 0.65 ? 1.5 : 0.85;
        
        if (isDark && (s === 6 || s === 14 || s === 22)) {
          ctx.shadowColor = strandNorm < 0.55 ? "#39FF14" : "#00E5FF";
          ctx.shadowBlur = 10;
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.stroke();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
    />
  );
}
