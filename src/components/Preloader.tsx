"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { NickLogo } from "@/components/NickLogo";
import { Terminal } from "lucide-react";

interface PreloaderProps {
  onComplete?: () => void;
}

const TELEMETRY_LOGS = [
  "[01/04] INITIALIZING_CORE_SYSTEMS...",
  "[02/04] COMPILING_CV_PIPELINES...",
  "[03/04] MOUNTING_AI_TENSORS...",
  "[04/04] SYSTEM_READY",
];

// Exact analytical perimeter math for a 152x152 card with rounded-2xl corners (R = 16px)
const R = 16;
const W = 152;
const H = 152;
const straightW = W - 2 * R; // 120px
const straightH = H - 2 * R; // 120px
const cornerLen = 0.5 * Math.PI * R; // ~25.13px
const TOTAL_PERIMETER_LEN = 2 * straightW + 2 * straightH + 4 * cornerLen; // ~580.53px

// Analytical perimeter coordinate lookup
function getPerimeterPoint(dist: number): { x: number; y: number } {
  let d = ((dist % TOTAL_PERIMETER_LEN) + TOTAL_PERIMETER_LEN) % TOTAL_PERIMETER_LEN;

  // 1. Top straight: (R, 0) -> (W - R, 0)
  if (d < straightW) {
    return { x: R + d, y: 0 };
  }
  d -= straightW;

  // 2. Top-right rounded corner: (W - R, R)
  if (d < cornerLen) {
    const angle = -Math.PI / 2 + (d / cornerLen) * (Math.PI / 2);
    return { x: W - R + R * Math.cos(angle), y: R + R * Math.sin(angle) };
  }
  d -= cornerLen;

  // 3. Right straight: (W, R) -> (W, H - R)
  if (d < straightH) {
    return { x: W, y: R + d };
  }
  d -= straightH;

  // 4. Bottom-right rounded corner: (W - R, H - R)
  if (d < cornerLen) {
    const angle = (d / cornerLen) * (Math.PI / 2);
    return { x: W - R + R * Math.cos(angle), y: H - R + R * Math.sin(angle) };
  }
  d -= cornerLen;

  // 5. Bottom straight: (W - R, H) -> (R, H)
  if (d < straightW) {
    return { x: W - R - d, y: H };
  }
  d -= straightW;

  // 6. Bottom-left rounded corner: (R, H - R)
  if (d < cornerLen) {
    const angle = Math.PI / 2 + (d / cornerLen) * (Math.PI / 2);
    return { x: R + R * Math.cos(angle), y: H - R + R * Math.sin(angle) };
  }
  d -= cornerLen;

  // 7. Left straight: (0, H - R) -> (0, R)
  if (d < straightH) {
    return { x: 0, y: H - R - d };
  }
  d -= straightH;

  // 8. Top-left rounded corner: (R, R)
  const angle = Math.PI + (d / cornerLen) * (Math.PI / 2);
  return { x: R + R * Math.cos(angle), y: R + R * Math.sin(angle) };
}

// Analytical SVG Path
const PERIMETER_PATH =
  "M 16 0 L 136 0 A 16 16 0 0 1 152 16 L 152 136 A 16 16 0 0 1 136 152 L 16 152 A 16 16 0 0 1 0 136 L 0 16 A 16 16 0 0 1 16 0 Z";

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState<number>(0);
  const [logIndex, setLogIndex] = useState<number>(0);
  const [isAscending, setIsAscending] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [imgError, setImgError] = useState<boolean>(false);

  // Status refs
  const isFinishedRef = useRef<boolean>(false);
  const isAscendingRef = useRef<boolean>(false);
  const currentDistanceRef = useRef<number>(0);
  const animFrameRef = useRef<number | null>(null);

  // DOM refs
  const avatarCardRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const orbitingLogoRef = useRef<HTMLDivElement>(null);

  // Flight Rocket & Trail DOM refs (Direct screen-space hardware acceleration)
  const flyingLogoRef = useRef<HTMLDivElement>(null);
  const beamCoreRef = useRef<SVGLineElement>(null);
  const beamPlasmaRef = useRef<SVGLineElement>(null);
  const beamAuraRef = useRef<SVGLineElement>(null);
  const beamGradHeadRef = useRef<SVGStopElement>(null);
  const beamGradTailRef = useRef<SVGStopElement>(null);

  // Immediate finish handler
  const handleImmediateFinish = useCallback(() => {
    if (isFinishedRef.current) return;
    isFinishedRef.current = true;
    setIsFinished(true);
    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
    }
    if (onComplete) {
      onComplete();
    }
  }, [onComplete]);

  // Launch rocket ascension of NickLogo toward top command navbar slot
  const triggerLogoAscension = useCallback(() => {
    if (isAscendingRef.current || isFinishedRef.current) return;
    isAscendingRef.current = true;
    setIsAscending(true);

    // Stop perimeter loop animation
    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
    }

    try {
      // 1. Navbar target measurement
      const targetEl = document.getElementById("navbar-logo-target");
      const targetRect = targetEl?.getBoundingClientRect();

      const endX = targetRect && targetRect.width > 0 ? targetRect.left : 40;
      const endY = targetRect && targetRect.height > 0 ? targetRect.top : 14;

      // 2. Departure coordinates on avatar card perimeter
      const cardRect = avatarCardRef.current?.getBoundingClientRect();
      const pt = getPerimeterPoint(currentDistanceRef.current);
      const startCenterX = cardRect ? cardRect.left + pt.x : window.innerWidth / 2;
      const startCenterY = cardRect ? cardRect.top + pt.y : window.innerHeight / 2;

      const startX = startCenterX - 18;
      const startY = startCenterY - 18;

      // Trajectory vector
      const dx = endX - startX;
      const dy = endY - startY;
      const totalDistance = Math.hypot(dx, dy) || 1;
      const ux = dx / totalDistance;
      const uy = dy / totalDistance;

      // 3. Screen-Space 120fps Native Flight Loop (1.25s duration)
      const duration = 1250; // 1.25s smooth majestic glide
      const startTime = performance.now();
      const maxTrailLength = Math.min(180, totalDistance * 0.45);

      const flightTick = (now: number) => {
        if (isFinishedRef.current) return;

        const elapsed = now - startTime;
        const p = Math.min(1, elapsed / duration);

        // Cubic-bezier ease-out curve (silky smooth glide into slot)
        const ease = 1 - Math.pow(1 - p, 3);

        // Current logo top-left coordinate
        const curX = startX + dx * ease;
        const curY = startY + dy * ease;

        // Logo center coordinate
        const headX = curX + 18;
        const headY = curY + 18;

        // Dynamic flowing trail length: expands on takeoff, streams during flight, absorbs on docking
        const trailLength =
          p < 0.2
            ? maxTrailLength * (p / 0.2)
            : p > 0.8
            ? maxTrailLength * ((1 - p) / 0.2)
            : maxTrailLength;

        // Tail coordinate strictly locked directly behind the logo's center
        const tailX = headX - trailLength * ux;
        const tailY = headY - trailLength * uy;

        // Update flying logo position with sub-pixel zero-offset precision
        if (flyingLogoRef.current) {
          flyingLogoRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
        }

        // Update exact SVG laser beam coordinates (pinned to headX, headY)
        if (beamCoreRef.current) {
          beamCoreRef.current.setAttribute("x1", headX.toFixed(1));
          beamCoreRef.current.setAttribute("y1", headY.toFixed(1));
          beamCoreRef.current.setAttribute("x2", tailX.toFixed(1));
          beamCoreRef.current.setAttribute("y2", tailY.toFixed(1));
        }
        if (beamPlasmaRef.current) {
          beamPlasmaRef.current.setAttribute("x1", headX.toFixed(1));
          beamPlasmaRef.current.setAttribute("y1", headY.toFixed(1));
          beamPlasmaRef.current.setAttribute("x2", tailX.toFixed(1));
          beamPlasmaRef.current.setAttribute("y2", tailY.toFixed(1));
        }
        if (beamAuraRef.current) {
          beamAuraRef.current.setAttribute("x1", headX.toFixed(1));
          beamAuraRef.current.setAttribute("y1", headY.toFixed(1));
          beamAuraRef.current.setAttribute("x2", tailX.toFixed(1));
          beamAuraRef.current.setAttribute("y2", tailY.toFixed(1));
        }

        if (p < 1) {
          requestAnimationFrame(flightTick);
        } else {
          // Flight arrived with 100% precision: immediately hand off to Navbar
          handleImmediateFinish();
        }
      };

      requestAnimationFrame(flightTick);
    } catch {
      handleImmediateFinish();
    }
  }, [handleImmediateFinish]);

  // Universal skip
  const handleSkip = useCallback(
    (e?: React.MouseEvent) => {
      if (e) {
        e.stopPropagation();
      }
      if (isFinishedRef.current) return;
      if (!isAscendingRef.current) {
        triggerLogoAscension();
      } else {
        handleImmediateFinish();
      }
    },
    [triggerLogoAscension, handleImmediateFinish]
  );

  // Hard Failsafe: Preloader is guaranteed to dismiss within 4.8s under all circumstances
  useEffect(() => {
    const failsafe = setTimeout(() => {
      if (!isFinishedRef.current) {
        handleImmediateFinish();
      }
    }, 4800);
    return () => clearTimeout(failsafe);
  }, [handleImmediateFinish]);

  // Smooth & measured numeric progress counter (~2.6s duration)
  useEffect(() => {
    if (isAscendingRef.current || isFinishedRef.current) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(triggerLogoAscension, 200);
          return 100;
        }

        const increment = prev < 20 ? 3 : prev < 60 ? 2 : prev < 85 ? 2 : 3;
        const next = Math.min(100, prev + increment);

        if (next < 25) setLogIndex(0);
        else if (next < 55) setLogIndex(1);
        else if (next < 85) setLogIndex(2);
        else setLogIndex(3);

        return next;
      });
    }, 32);

    return () => clearInterval(interval);
  }, [triggerLogoAscension]);

  // Continuous perimeter orbit loop (2.4s per loop for extra smoothness)
  useEffect(() => {
    const loopDuration = 2400; // 2.4s per circuit
    const trailLength = 95; // px
    const startTime = performance.now();

    const tick = (now: number) => {
      if (isAscendingRef.current || isFinishedRef.current) return;

      try {
        if (orbitingLogoRef.current) {
          const elapsed = now - startTime;
          const progressRatio = (elapsed % loopDuration) / loopDuration;
          const currentDistance = progressRatio * TOTAL_PERIMETER_LEN;
          currentDistanceRef.current = currentDistance;

          // Analytical coordinate update
          const pt = getPerimeterPoint(currentDistance);
          orbitingLogoRef.current.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0) translate(-50%, -50%)`;

          // Synchronize laser tail
          if (trailRef.current) {
            const gapLength = TOTAL_PERIMETER_LEN - trailLength;
            trailRef.current.style.strokeDasharray = `${trailLength} ${gapLength}`;
            trailRef.current.style.strokeDashoffset = `${trailLength - currentDistance}px`;
          }
        }
      } catch {
        // Safe fallback
      }
      animFrameRef.current = requestAnimationFrame(tick);
    };

    animFrameRef.current = requestAnimationFrame(tick);
    return () => {
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, []);

  // Keyboard skip listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === " " || e.key === "Enter") {
        handleSkip();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleSkip]);

  // If finished, return null immediately
  if (isFinished) {
    return null;
  }

  return (
    <>
      {/* Main Preloader Stage Container */}
      <div
        onClick={handleSkip}
        className={`fixed inset-0 z-50 flex flex-col items-center justify-between text-white p-6 sm:p-10 select-none overflow-hidden ${
          isAscending ? "pointer-events-none cursor-default" : "cursor-pointer"
        }`}
        title="Click anywhere to skip"
      >
        {/* Black backdrop that dissolves smoothly during rocket flight */}
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: isAscending ? 0 : 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 bg-[#05070A] pointer-events-none"
        />

        {/* Subtle Ambient Background Mesh & Glow */}
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: isAscending ? 0 : 1 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(57,255,20,0.08),transparent_65%)] pointer-events-none"
        />

        {/* Top Header Bar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: isAscending ? 0 : 1, y: isAscending ? -20 : 0 }}
          transition={{ duration: 0.3 }}
          className="w-full flex items-center justify-between text-xs font-mono text-slate-400 z-10"
        >
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
            <span className="w-2 h-2 rounded-full bg-lime animate-pulse shadow-[0_0_8px_#39FF14]" />
            <span className="text-white font-bold tracking-wider">NICK_SYSTEM_BOOT</span>
          </div>

          {/* Clickable Instant Skip Pill */}
          <button
            type="button"
            onClick={handleImmediateFinish}
            className="pointer-events-auto flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-900/90 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-[11px] font-mono transition-all shadow-sm"
          >
            <span>SKIP</span>
            <kbd className="px-1 py-0.2 rounded bg-slate-950 text-[9px] text-lime font-bold">ESC</kbd>
          </button>
        </motion.div>

        {/* Center Stage: Cyber Avatar Card & Orbiting Logo */}
        <div className="flex flex-col items-center justify-center space-y-6 z-10 text-center max-w-sm w-full">
          {/* Centerpiece Container (152px x 152px) */}
          <div ref={avatarCardRef} className="relative w-[152px] h-[152px] z-30">
            {/* Ambient radial blur behind avatar card */}
            <div
              className={`absolute -inset-6 bg-lime/15 rounded-full blur-2xl pointer-events-none transition-opacity duration-500 ${
                isAscending ? "opacity-0" : "opacity-100"
              }`}
            />

            {/* Obsidian Cyber Avatar Card */}
            <motion.div
              animate={{
                opacity: isAscending ? 0 : 1,
                scale: isAscending ? 0.94 : 1,
              }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative w-full h-full rounded-2xl bg-slate-950 border border-slate-800 shadow-2xl overflow-hidden backdrop-blur-md"
            >
              {!imgError ? (
                <Image
                  src="/assets/avatar_cyber.png"
                  alt="Nick Cyber Avatar"
                  fill
                  sizes="152px"
                  priority
                  onError={() => setImgError(true)}
                  className="object-contain p-2 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]"
                />
              ) : (
                <div className="w-full h-full bg-slate-950 flex flex-col items-center justify-center relative p-3">
                  <Terminal className="w-8 h-8 text-lime mb-1" />
                  <span className="font-mono text-xs font-bold text-white tracking-widest">NICK.DEV</span>
                </div>
              )}

              {/* Cyber Corner HUD Tick Accents */}
              <div className="absolute top-1.5 left-1.5 w-2 h-2 border-t-2 border-l-2 border-lime/60 pointer-events-none" />
              <div className="absolute top-1.5 right-1.5 w-2 h-2 border-t-2 border-r-2 border-lime/60 pointer-events-none" />
              <div className="absolute bottom-1.5 left-1.5 w-2 h-2 border-b-2 border-l-2 border-lime/60 pointer-events-none" />
              <div className="absolute bottom-1.5 right-1.5 w-2 h-2 border-b-2 border-r-2 border-lime/60 pointer-events-none" />

              {/* Subtle vignette gradient */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-950/60 pointer-events-none" />

              {/* Live Active Status Pill */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-slate-950/90 border border-lime/40 flex items-center space-x-1.5 text-[9px] font-mono text-lime select-none shadow-sm backdrop-blur-sm pointer-events-none">
                <span className="w-1.5 h-1.5 rounded-full bg-lime animate-ping" />
                <span className="font-bold tracking-wider">ONLINE</span>
              </div>
            </motion.div>

            {/* Static perimeter track & laser trail SVG (Fades out when launch begins) */}
            <motion.div
              animate={{ opacity: isAscending ? 0 : 1 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 pointer-events-none"
            >
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none overflow-visible z-10"
                viewBox="0 0 152 152"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="orbitLaserGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#39FF14" stopOpacity="0" />
                    <stop offset="65%" stopColor="#39FF14" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
                  </linearGradient>

                  <filter id="laserGlow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur1" />
                    <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur2" />
                    <feMerge>
                      <feMergeNode in="blur2" />
                      <feMergeNode in="blur1" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                <path
                  d={PERIMETER_PATH}
                  fill="none"
                  stroke="#1E293B"
                  strokeWidth="1.5"
                  strokeOpacity="0.75"
                />

                <path
                  ref={trailRef}
                  d={PERIMETER_PATH}
                  fill="none"
                  stroke="url(#orbitLaserGrad)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  filter="url(#laserGlow)"
                />
              </svg>
            </motion.div>

            {/* Orbiting NickLogo Badge (Active during preload loop) */}
            <div
              ref={orbitingLogoRef}
              className={`absolute top-0 left-0 w-7 h-7 pointer-events-none z-20 flex items-center justify-center will-change-transform ${
                isAscending ? "opacity-0" : "opacity-100"
              }`}
              style={{
                transform: "translate3d(16px, 0px, 0) translate(-50%, -50%)",
              }}
            >
              <div className="absolute -inset-1 bg-lime/50 rounded-full blur-md animate-pulse" />
              <div className="relative p-0.5 rounded-full bg-slate-950 border border-lime shadow-[0_0_12px_rgba(57,255,20,0.85)]">
                <NickLogo size={24} />
              </div>
            </div>
          </div>

          {/* Surrounding Telemetry, Title, & Progress Bar */}
          <motion.div
            animate={{ opacity: isAscending ? 0 : 1, y: isAscending ? 20 : 0 }}
            transition={{ duration: 0.35 }}
            className="w-full space-y-6"
          >
            {/* Brand Title with Terminal Cursor */}
            <div className="space-y-1">
              <h1 className="font-mono text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Nick<span className="text-lime">.dev</span>
                <span className="inline-block w-2.5 h-5 bg-lime ml-1.5 animate-pulse align-middle" />
              </h1>
              <p className="text-xs font-mono text-slate-400">
                AI • Computer Vision • Intelligent Systems
              </p>
            </div>

            {/* Precision Laser Progress Bar & Percentage */}
            <div className="w-full space-y-2 pt-2">
              <div className="flex items-center justify-between font-mono text-xs text-slate-400">
                <span className="text-[11px] text-slate-400 flex items-center space-x-1.5 rtl:space-x-reverse">
                  <Terminal className="w-3.5 h-3.5 text-lime" />
                  <span className="tracking-wider">INITIALIZING</span>
                </span>
                <span className="font-bold text-lime text-sm tabular-nums">
                  {progress.toString().padStart(2, "0")}%
                </span>
              </div>

              {/* Progress Track */}
              <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800 p-[1px] relative shadow-[inset_0_1px_3px_rgba(0,0,0,0.6)]">
                <motion.div
                  className="h-full bg-gradient-to-r from-lime-vibrant via-lime to-emerald-400 rounded-full shadow-lime-sm relative"
                  style={{ width: `${progress}%` }}
                >
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full blur-[1px] shadow-[0_0_8px_#39FF14]" />
                </motion.div>
              </div>

              {/* High-Tech Terminal Status Text */}
              <div className="h-5 flex items-center justify-center font-mono text-[11px] text-slate-400 truncate">
                <span className="text-lime mr-1.5 font-bold">&gt;</span>
                <span className="tracking-wide text-slate-300">{TELEMETRY_LOGS[logIndex]}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Skip Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isAscending ? 0 : 1, y: isAscending ? 15 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-[11px] font-mono text-slate-400 flex items-center space-x-2 rtl:space-x-reverse z-10"
        >
          <span>Click anywhere or press</span>
          <kbd className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-300 font-bold">
            ESC
          </kbd>
          <span>to enter</span>
        </motion.div>
      </div>

      {/* FULL-SCREEN SCREEN-SPACE SVG LAYER: MATHEMATICALLY PINNED FLOWING COMET LIGHT BEAM */}
      {isAscending && (
        <svg
          className="fixed inset-0 w-full h-full pointer-events-none z-[58] overflow-visible"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Laser Stream Glow Filter */}
            <filter id="flightBeamGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur1" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Ambient Wide Plasma Filter */}
            <filter id="ambientPlasmaGlow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="16" />
            </filter>
          </defs>

          {/* 1. Wide Ambient Plasma Aura */}
          <line
            ref={beamAuraRef}
            x1="0"
            y1="0"
            x2="0"
            y2="0"
            stroke="#39FF14"
            strokeWidth="28"
            strokeOpacity="0.35"
            strokeLinecap="round"
            filter="url(#ambientPlasmaGlow)"
          />

          {/* 2. Intense Neon Lime Plasma Beam */}
          <line
            ref={beamPlasmaRef}
            x1="0"
            y1="0"
            x2="0"
            y2="0"
            stroke="#39FF14"
            strokeWidth="10"
            strokeOpacity="0.85"
            strokeLinecap="round"
            filter="url(#flightBeamGlow)"
          />

          {/* 3. Razor-Sharp White Laser Core */}
          <line
            ref={beamCoreRef}
            x1="0"
            y1="0"
            x2="0"
            y2="0"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      )}

      {/* NATIVE 120FPS HARDWARE-ACCELERATED FLYING NICKLOGO (MATCHES EXACT NAVBAR 36PX BADGE) */}
      {isAscending && (
        <div
          ref={flyingLogoRef}
          className="fixed top-0 left-0 w-[36px] h-[36px] pointer-events-none z-[60] will-change-transform flex items-center justify-center"
        >
          {/* Luminous beacon aura around flying logo */}
          <div className="absolute -inset-1 bg-lime/60 rounded-full blur-md animate-pulse shadow-[0_0_24px_#39FF14] pointer-events-none" />

          {/* Exact NickLogo (size 36) matching Navbar dimensions with 1:1 pixel fidelity */}
          <NickLogo size={36} className="relative z-10 shrink-0" />
        </div>
      )}
    </>
  );
}
