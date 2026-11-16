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
  style?: React.CSSProperties;
  forceDark?: boolean;
  onReady?: () => void;
}

export function NeuralBackground({
  className = "fixed inset-0 w-full h-full pointer-events-none will-change-transform",
  style,
  forceDark = false,
  onReady,
}: NeuralBackgroundProps = {}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark } = useTheme();
  const effectiveIsDark = forceDark ? true : isDark;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let animId: number;
    let width = (canvas.width = window.innerWidth || 1920);
    let height = (canvas.height = window.innerHeight || 1080);

    let mouseX: number | null = null;
    let mouseY: number | null = null;
    const MOUSE_RADIUS = 180;
    const CONNECTION_DIST = 140;

    // Density: 40 on mobile, up to 85 on desktop
    const count = Math.min(85, Math.max(40, Math.floor((width * height) / 19000)));

    const particles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: prefersReducedMotion ? 0 : (Math.random() - 0.5) * 0.45,
        vy: prefersReducedMotion ? 0 : (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 1.8 + 1.4, // 1.4px - 3.2px radius
        baseAlpha: Math.random() * 0.35 + 0.65, // 0.65 - 1.0 alpha
        isAccent: Math.random() > 0.72, // white-hot accent nodes
      });
    }

    const handleResize = () => {
      width = canvas.width = window.innerWidth || 1920;
      height = canvas.height = window.innerHeight || 1080;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseX = null;
      mouseY = null;
    };

    const handleClick = (e: MouseEvent) => {
      const cx = e.clientX;
      const cy = e.clientY;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.x - cx;
        const dy = p.y - cy;
        const dist = Math.hypot(dx, dy);
        if (dist < 280) {
          const force = (1 - dist / 280) * 7.5;
          p.vx += (dx / (dist + 1)) * force;
          p.vy += (dy / (dist + 1)) * force;
        }
      }
    };

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("click", handleClick, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave, { passive: true });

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

    const palette = effectiveIsDark
      ? {
          nodePrimary: "rgba(57, 255, 20, ",
          nodeAccent: "rgba(255, 255, 255, ",
          nodeShadow: "#39FF14",
          lineBase: "57, 255, 20",
          mouseLine: "57, 255, 20",
        }
      : {
          nodePrimary: "rgba(51, 65, 85, ",
          nodeAccent: "rgba(15, 23, 42, ",
          nodeShadow: "#334155",
          lineBase: "71, 85, 105",
          mouseLine: "15, 23, 42",
        };

    const render = (now: number) => {
      if (!isVisible) return;

      const dt = Math.min(2.0, (now - lastTime) / 16.66);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Update positions
      if (!prefersReducedMotion) {
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx * dt;
          p.y += p.vy * dt;

          // Friction decay to return to resting ambient drift
          p.vx *= 0.98;
          p.vy *= 0.98;

          if (p.x < -10) p.x = width + 10;
          else if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          else if (p.y > height + 10) p.y = -10;

          if (mouseX !== null && mouseY !== null) {
            const dx = mouseX - p.x;
            const dy = mouseY - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < MOUSE_RADIUS && dist > 5) {
              const pull = (1 - dist / MOUSE_RADIUS) * 0.3;
              p.x += (dx / dist) * pull * dt;
              p.y += (dy / dist) * pull * dt;
            }
          }
        }
      }

      // 1. Draw synaptic lines
      ctx.shadowBlur = 0;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.hypot(dx, dy);

          if (dist < CONNECTION_DIST) {
            const lineAlpha = (1 - dist / CONNECTION_DIST) * (effectiveIsDark ? 0.35 : 0.22);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(${palette.lineBase}, ${lineAlpha})`;
            ctx.lineWidth = 1.0;
            ctx.stroke();
          }
        }

        // Cursor proximity synapse
        if (mouseX !== null && mouseY !== null) {
          const mdx = p.x - mouseX;
          const mdy = p.y - mouseY;
          const mDist = Math.hypot(mdx, mdy);
          if (mDist < MOUSE_RADIUS) {
            const mouseAlpha = (1 - mDist / MOUSE_RADIUS) * (effectiveIsDark ? 0.7 : 0.45);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouseX, mouseY);
            ctx.strokeStyle = `rgba(${palette.mouseLine}, ${mouseAlpha})`;
            ctx.lineWidth = 1.4;
            ctx.stroke();
          }
        }
      }

      // 2. Draw glowing tensor nodes
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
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

    if (onReady) {
      requestAnimationFrame(() => {
        onReady();
      });
    }

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleClick);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [effectiveIsDark, onReady]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        opacity: effectiveIsDark ? 0.95 : 0.75,
        ...style,
      }}
      aria-hidden="true"
    />
  );
}
