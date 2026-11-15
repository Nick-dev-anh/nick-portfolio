"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "@/context/ThemeContext";

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  isAccent: boolean;
}

export interface NeuralBackgroundProps {
  className?: string;
  forceDark?: boolean;
}

// Module-level persistent particles so switching/unmounting doesn't jump or reset coordinates
const globalParticles: Particle[] = [];
let lastUpdateTimestamp = 0;

export function NeuralBackground({
  className = "fixed inset-0 w-full h-full pointer-events-none z-0 will-change-transform",
  forceDark = false,
}: NeuralBackgroundProps = {}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark } = useTheme();
  const effectiveIsDark = forceDark ? true : isDark;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    // Check accessibility: prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse tracking state
    let mouseX: number | null = null;
    let mouseY: number | null = null;
    const MOUSE_RADIUS = 180;
    const CONNECTION_DIST = 145;

    // Responsive particle count: ~45 on mobile, up to ~85 on desktop
    const targetParticleCount = Math.min(
      90,
      Math.max(45, Math.floor((width * height) / 18000))
    );

    // Initialize or supplement global particles
    if (globalParticles.length < targetParticleCount) {
      const needed = targetParticleCount - globalParticles.length;
      for (let i = 0; i < needed; i++) {
        globalParticles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: prefersReducedMotion ? 0 : (Math.random() - 0.5) * 0.5,
          vy: prefersReducedMotion ? 0 : (Math.random() - 0.5) * 0.5,
          radius: Math.random() * 1.8 + 1.4, // 1.4px - 3.2px radius
          baseAlpha: Math.random() * 0.4 + 0.6, // 0.6 - 1.0 alpha (crisp & visible)
          isAccent: Math.random() > 0.7, // 30% accent white-hot nodes
        });
      }
    }

    // High-DPI screen scaling
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseX = null;
      mouseY = null;
    };

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    // Colors tuned for dark and light modes
    // Dark: Obsidian #05070A + Neon Lime #39FF14 & Emerald #10B981
    // Light: Titanium Silver #A8B5C4 + Tactical Graphite #334155 & Slate #64748B
    const getColors = () => {
      if (effectiveIsDark) {
        return {
          nodePrimary: "rgba(57, 255, 20, ",
          nodeAccent: "rgba(255, 255, 255, ",
          nodeShadow: "#39FF14",
          lineBase: "57, 255, 20",
          mouseLine: "57, 255, 20",
        };
      }
      return {
        nodePrimary: "rgba(51, 65, 85, ", // Slate-700
        nodeAccent: "rgba(15, 23, 42, ",  // Slate-900
        nodeShadow: "#334155",
        lineBase: "71, 85, 105",          // Slate-600
        mouseLine: "15, 23, 42",          // Slate-900
      };
    };

    let isVisible = true;
    let lastTime = performance.now();

    const handleVisibility = () => {
      isVisible = document.visibilityState === "visible";
      if (isVisible) {
        lastTime = performance.now();
        animId = requestAnimationFrame(render);
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    // 60/120fps Render Loop
    const render = (now: number) => {
      if (!isVisible) return;

      // Delta time normalization
      const dt = Math.min(2.0, (now - lastTime) / 16.66);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      const palette = getColors();

      // Ensure particles are updated only once per frame across all mounted instances
      const shouldUpdate =
        !prefersReducedMotion &&
        (now - lastUpdateTimestamp >= 4 || lastUpdateTimestamp === 0);

      if (shouldUpdate) {
        lastUpdateTimestamp = now;

        for (let i = 0; i < globalParticles.length; i++) {
          const p = globalParticles[i];

          p.x += p.vx * dt;
          p.y += p.vy * dt;

          // Wrap edges smoothly
          if (p.x < -10) p.x = width + 10;
          else if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          else if (p.y > height + 10) p.y = -10;

          // Subtle cursor magnetic attraction
          if (mouseX !== null && mouseY !== null) {
            const dx = mouseX - p.x;
            const dy = mouseY - p.y;
            const dist = Math.hypot(dx, dy);

            if (dist < MOUSE_RADIUS && dist > 5) {
              const pull = (1 - dist / MOUSE_RADIUS) * 0.35;
              p.x += (dx / dist) * pull * dt;
              p.y += (dy / dist) * pull * dt;
            }
          }
        }
      }

      // 1. Draw node-to-node synaptic lines (batch drawn without shadow for peak 60fps)
      ctx.shadowBlur = 0;
      for (let i = 0; i < globalParticles.length; i++) {
        const p = globalParticles[i];

        for (let j = i + 1; j < globalParticles.length; j++) {
          const p2 = globalParticles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.hypot(dx, dy);

          if (dist < CONNECTION_DIST) {
            const lineAlpha = (1 - dist / CONNECTION_DIST) * (effectiveIsDark ? 0.32 : 0.22);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(${palette.lineBase}, ${lineAlpha})`;
            ctx.lineWidth = 1.0;
            ctx.stroke();
          }
        }

        // Particle-to-cursor interactive synapse
        if (mouseX !== null && mouseY !== null) {
          const mdx = p.x - mouseX;
          const mdy = p.y - mouseY;
          const mDist = Math.hypot(mdx, mdy);

          if (mDist < MOUSE_RADIUS) {
            const mouseAlpha = (1 - mDist / MOUSE_RADIUS) * (effectiveIsDark ? 0.65 : 0.45);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouseX, mouseY);
            ctx.strokeStyle = `rgba(${palette.mouseLine}, ${mouseAlpha})`;
            ctx.lineWidth = 1.4;
            ctx.stroke();
          }
        }
      }

      // 2. Draw particle nodes with luminous neon glow
      for (let i = 0; i < globalParticles.length; i++) {
        const p = globalParticles[i];

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

        if (effectiveIsDark) {
          ctx.shadowColor = palette.nodeShadow;
          ctx.shadowBlur = p.isAccent ? 10 : 5;
        }

        ctx.fillStyle = p.isAccent
          ? `${palette.nodeAccent}${p.baseAlpha})`
          : `${palette.nodePrimary}${p.baseAlpha})`;
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [effectiveIsDark]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ opacity: effectiveIsDark ? 0.95 : 0.75 }}
      aria-hidden="true"
    />
  );
}
