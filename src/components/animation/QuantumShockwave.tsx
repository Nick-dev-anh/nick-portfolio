"use client";

import React, { useEffect, useRef, useState } from "react";

export interface QuantumShockwaveProps {
  active: boolean;
  onComplete?: () => void;
}

export function QuantumShockwave({ active, onComplete }: QuantumShockwaveProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    // 1. Locate live pixel center of #navbar-logo-target
    const targetEl = document.getElementById("navbar-logo-target");
    const rect = targetEl?.getBoundingClientRect();
    const originX = rect ? rect.left + rect.width / 2 : 52;
    const originY = rect ? rect.top + rect.height / 2 : 32;

    const width = (canvas.width = window.innerWidth);
    const height = (canvas.height = window.innerHeight);

    setAnimating(true);

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      if (onComplete) onComplete();
      setAnimating(false);
      return;
    }

    const duration = 2400; // Cinematic 2.4s realistic fluid plasma traversal
    const maxRadius = Math.hypot(width, height) * 1.15;
    const startTime = performance.now();

    // 14 Seeded plasma spark embers traveling along the leading wave edge
    const sparks = Array.from({ length: 14 }, (_, i) => ({
      angle: (i / 14) * Math.PI * 1.6 + 0.1, // Frontal arc (downward & rightward)
      jitter: (Math.random() - 0.5) * 18,
      size: 1.5 + Math.random() * 2,
      speedMod: 0.96 + Math.random() * 0.08,
    }));

    let animId: number;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const p = Math.min(1, elapsed / duration);

      ctx.clearRect(0, 0, width, height);

      // Fast supersonic initial burst, tapering into a majestic sonic drift across screen
      const ease = 1 - Math.pow(1 - p, 2.6);
      const baseR = maxRadius * ease;

      // Opacity envelope: full ionization energy through 70% of viewport, then graceful dissipation
      const alpha = p < 0.7 ? 1 : Math.max(0, 1 - (p - 0.7) / 0.3);

      if (baseR > 4) {
        // --- 1. HARMONIC ORGANIC PLASMA WAVEFRONT CALCULATION ---
        const SAMPLES = 72; // Smooth angular interpolation
        const pointsOuter: { x: number; y: number }[] = [];
        const pointsInner: { x: number; y: number }[] = [];

        const waveTime = elapsed * 0.0035;

        for (let i = 0; i <= SAMPLES; i++) {
          const theta = (i / SAMPLES) * Math.PI * 2;

          // Directional kinetic momentum: downward-right forward bias from meteorite descent
          const directional = 1 + 0.12 * Math.cos(theta - Math.PI * 0.32);

          // Fluid dynamic surface ripple perturbation (high & low frequency harmonics)
          const ripple1 = 0.045 * Math.sin(theta * 4 + waveTime);
          const ripple2 = 0.025 * Math.cos(theta * 7 - waveTime * 1.4);
          const turbulence = 0.015 * Math.sin(theta * 11 + waveTime * 2);

          const rMod = baseR * directional * (1 + ripple1 + ripple2 + turbulence);
          const x = originX + rMod * Math.cos(theta);
          const y = originY + rMod * Math.sin(theta);
          pointsOuter.push({ x, y });

          // Secondary trailing compression wave (lagging 48px behind)
          const innerR = Math.max(0, rMod - 48 * (1 - p * 0.35));
          pointsInner.push({
            x: originX + innerR * Math.cos(theta),
            y: originY + innerR * Math.sin(theta),
          });
        }

        // --- 2. DEEP ATMOSPHERIC PENUMBRA DROP-SHADOW ---
        // Casts a dark emerald/obsidian atmospheric drop shadow under the wave line for strong 3D depth
        ctx.save();
        ctx.beginPath();
        for (let i = 0; i < pointsOuter.length; i++) {
          if (i === 0) ctx.moveTo(pointsOuter[i].x, pointsOuter[i].y);
          else ctx.lineTo(pointsOuter[i].x, pointsOuter[i].y);
        }
        ctx.closePath();
        ctx.shadowColor = `rgba(6, 78, 59, ${(alpha * 0.85).toFixed(3)})`;
        ctx.shadowBlur = 30;
        ctx.strokeStyle = `rgba(5, 15, 10, ${(alpha * 0.35).toFixed(3)})`;
        ctx.lineWidth = Math.max(10, 18 * (1 - p * 0.35));
        ctx.stroke();
        ctx.restore();

        // --- 3. AMBIENT PLASMA IONIZATION MIST ---
        ctx.beginPath();
        for (let i = 0; i < pointsOuter.length; i++) {
          if (i === 0) ctx.moveTo(pointsOuter[i].x, pointsOuter[i].y);
          else ctx.lineTo(pointsOuter[i].x, pointsOuter[i].y);
        }
        ctx.closePath();
        ctx.strokeStyle = `rgba(57, 255, 20, ${(alpha * 0.16).toFixed(3)})`;
        ctx.lineWidth = Math.max(30, 75 * (1 - p * 0.45));
        ctx.stroke();

        // --- 4. TRAILING EMERALD RAREFACTION WAVE ---
        ctx.save();
        ctx.beginPath();
        for (let i = 0; i < pointsInner.length; i++) {
          if (i === 0) ctx.moveTo(pointsInner[i].x, pointsInner[i].y);
          else ctx.lineTo(pointsInner[i].x, pointsInner[i].y);
        }
        ctx.closePath();
        ctx.shadowColor = "#10B981";
        ctx.shadowBlur = 14;
        ctx.strokeStyle = `rgba(16, 185, 129, ${(alpha * 0.75).toFixed(3)})`;
        ctx.lineWidth = Math.max(3.8, 6.5 * (1 - p * 0.4));
        ctx.stroke();
        ctx.restore();

        // --- 5. THICKENED UNDULATING ELECTRIC LIME PLASMA MANTLE ---
        ctx.save();
        ctx.beginPath();
        for (let i = 0; i < pointsOuter.length; i++) {
          if (i === 0) ctx.moveTo(pointsOuter[i].x, pointsOuter[i].y);
          else ctx.lineTo(pointsOuter[i].x, pointsOuter[i].y);
        }
        ctx.closePath();
        ctx.shadowColor = "#39FF14";
        ctx.shadowBlur = 28;
        ctx.strokeStyle = `rgba(57, 255, 20, ${(alpha * 0.95).toFixed(3)})`;
        ctx.lineWidth = Math.max(7.5, 13.5 * (1 - p * 0.35));
        ctx.stroke();
        ctx.restore();

        // --- 6. INCANDESCENT WHITE-HOT IONIZATION CREST ---
        ctx.save();
        ctx.beginPath();
        for (let i = 0; i < pointsOuter.length; i++) {
          if (i === 0) ctx.moveTo(pointsOuter[i].x, pointsOuter[i].y);
          else ctx.lineTo(pointsOuter[i].x, pointsOuter[i].y);
        }
        ctx.closePath();
        ctx.shadowColor = "#FFFFFF";
        ctx.shadowBlur = 10;
        ctx.strokeStyle = `rgba(255, 255, 255, ${(alpha * 0.98).toFixed(3)})`;
        ctx.lineWidth = Math.max(3.0, 4.2 * (1 - p * 0.3));
        ctx.stroke();
        ctx.restore();

        // --- 7. PLASMA SPARK EMBERS TRAVELING ALONG CREST ---
        sparks.forEach((s) => {
          const theta = s.angle;
          const directional = 1 + 0.12 * Math.cos(theta - Math.PI * 0.32);
          const ripple = 0.045 * Math.sin(theta * 4 + waveTime);
          const rSpark = baseR * directional * (1 + ripple) * s.speedMod + s.jitter;
          const sx = originX + rSpark * Math.cos(theta);
          const sy = originY + rSpark * Math.sin(theta);

          ctx.save();
          ctx.beginPath();
          ctx.arc(sx, sy, s.size * 1.3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${(alpha * 0.95).toFixed(2)})`;
          ctx.shadowColor = "#39FF14";
          ctx.shadowBlur = 12;
          ctx.fill();
          ctx.restore();
        });
      }

      // --- 8. IMPACT CORE FLASH BLOOM (Fades within 380ms) ---
      if (elapsed < 380) {
        const flashP = elapsed / 380;
        const flashR = 28 + flashP * 140;
        const flashAlpha = Math.max(0, 1 - flashP);

        const grad = ctx.createRadialGradient(originX, originY, 0, originX, originY, flashR);
        grad.addColorStop(0, `rgba(255, 255, 255, ${(flashAlpha * 0.95).toFixed(2)})`);
        grad.addColorStop(0.35, `rgba(57, 255, 20, ${(flashAlpha * 0.8).toFixed(2)})`);
        grad.addColorStop(0.75, `rgba(16, 185, 129, ${(flashAlpha * 0.35).toFixed(2)})`);
        grad.addColorStop(1, "rgba(57, 255, 20, 0)");

        ctx.beginPath();
        ctx.arc(originX, originY, flashR, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      if (p < 1) {
        animId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
        setAnimating(false);
        if (onComplete) onComplete();
      }
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [active, onComplete]);

  if (!animating && !active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[58]"
      aria-hidden="true"
    />
  );
}
