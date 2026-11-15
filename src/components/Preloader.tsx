"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { NickLogo } from "@/components/NickLogo";
import { Terminal, X } from "lucide-react";

interface PreloaderProps {
  onComplete?: () => void;
}

const TELEMETRY_LOGS = [
  "[01/04] INITIALIZING_CORE_SYSTEMS...",
  "[02/04] COMPILING_CV_PIPELINES...",
  "[03/04] MOUNTING_AI_TENSORS...",
  "[04/04] SYSTEM_READY",
];

// Exact analytical perimeter mathematics for 152x152 card with rounded-2xl corners (R = 16px)
const R = 16;
const W = 152;
const H = 152;
const straightW = W - 2 * R; // 120px
const straightH = H - 2 * R; // 120px
const cornerLen = 0.5 * Math.PI * R; // ~25.13px
const TOTAL_PERIMETER_LEN = 2 * straightW + 2 * straightH + 4 * cornerLen; // ~580.53px

// Pure mathematical coordinate lookup without touching DOM SVG methods (100% exception-proof)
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

// Analytical SVG Path String for rounded 152x152 card
const PERIMETER_PATH =
  "M 16 0 L 136 0 A 16 16 0 0 1 152 16 L 152 136 A 16 16 0 0 1 136 152 L 16 152 A 16 16 0 0 1 0 136 L 0 16 A 16 16 0 0 1 16 0 Z";

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState<number>(0);
  const [logIndex, setLogIndex] = useState<number>(0);
  const [isFlying, setIsFlying] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [imgError, setImgError] = useState<boolean>(false);
  const [flightCoords, setFlightCoords] = useState<{
    x: number;
    y: number;
    scale: number;
  } | null>(null);

  // Status refs to prevent race conditions or stale closures
  const isFinishedRef = useRef<boolean>(false);
  const isFlyingRef = useRef<boolean>(false);

  // DOM refs
  const trailRef = useRef<SVGPathElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const avatarCardRef = useRef<HTMLDivElement>(null);

  // Guaranteed immediate finish handler
  const handleImmediateFinish = useCallback(() => {
    if (isFinishedRef.current) return;
    isFinishedRef.current = true;
    setIsFinished(true);
    if (onComplete) {
      onComplete();
    }
  }, [onComplete]);

  // Initiate flight glide to Hero avatar slot
  const triggerFlight = useCallback(() => {
    if (isFlyingRef.current || isFinishedRef.current) return;
    isFlyingRef.current = true;
    setIsFlying(true);

    try {
      const targetEl = document.getElementById("hero-avatar-target");
      const currentEl = avatarCardRef.current;

      if (targetEl && currentEl) {
        const targetRect = targetEl.getBoundingClientRect();
        const currentRect = currentEl.getBoundingClientRect();

        if (targetRect.width > 0 && targetRect.height > 0) {
          const deltaX =
            targetRect.left +
            targetRect.width / 2 -
            (currentRect.left + currentRect.width / 2);
          const deltaY =
            targetRect.top +
            targetRect.height / 2 -
            (currentRect.top + currentRect.height / 2);
          const scale = targetRect.width / currentRect.width;

          setFlightCoords({ x: deltaX, y: deltaY, scale });
        }
      }
    } catch {
      // Safe fallback
    }

    // After flight glide completes, trigger immediate finish
    setTimeout(() => {
      handleImmediateFinish();
    }, 750);
  }, [handleImmediateFinish]);

  // Universal skip on click or key
  const handleSkip = useCallback(
    (e?: React.MouseEvent) => {
      if (e) {
        e.stopPropagation();
      }
      if (isFinishedRef.current) return;
      if (!isFlyingRef.current) {
        triggerFlight();
      } else {
        handleImmediateFinish();
      }
    },
    [triggerFlight, handleImmediateFinish]
  );

  // Master Failsafe: Preloader is guaranteed to dismiss within 3.5s under all circumstances
  useEffect(() => {
    const failsafe = setTimeout(() => {
      if (!isFinishedRef.current) {
        handleImmediateFinish();
      }
    }, 3500);
    return () => clearTimeout(failsafe);
  }, [handleImmediateFinish]);

  // Smooth numeric progress counter (~2.0s duration)
  useEffect(() => {
    if (isFlyingRef.current || isFinishedRef.current) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(triggerFlight, 150);
          return 100;
        }

        const increment = prev < 20 ? 4 : prev < 60 ? 3 : prev < 85 ? 3 : 5;
        const next = Math.min(100, prev + increment);

        if (next < 25) setLogIndex(0);
        else if (next < 55) setLogIndex(1);
        else if (next < 85) setLogIndex(2);
        else setLogIndex(3);

        return next;
      });
    }, 28);

    return () => clearInterval(interval);
  }, [triggerFlight]);

  // Analytical hardware-accelerated continuous perimeter orbit animation loop
  useEffect(() => {
    // Check if user prefers reduced motion
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      if (logoRef.current) {
        logoRef.current.style.transform = "translate3d(16px, 0px, 0) translate(-50%, -50%)";
      }
      return;
    }

    let animFrameId: number;
    const loopDuration = 2200; // 2.2s per complete orbital circuit
    const trailLength = 95; // Length of the glowing neon laser tail (px)
    const startTime = performance.now();

    const tick = (now: number) => {
      try {
        if (logoRef.current) {
          const elapsed = now - startTime;
          const progressRatio = (elapsed % loopDuration) / loopDuration;
          const currentDistance = progressRatio * TOTAL_PERIMETER_LEN;

          // 1. Analytical position of the orbiting Nick Logo
          const pt = getPerimeterPoint(currentDistance);
          logoRef.current.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0) translate(-50%, -50%)`;

          // 2. Synchronize the glowing laser trail behind the logo
          if (trailRef.current) {
            const gapLength = TOTAL_PERIMETER_LEN - trailLength;
            trailRef.current.style.strokeDasharray = `${trailLength} ${gapLength}`;
            trailRef.current.style.strokeDashoffset = `${trailLength - currentDistance}px`;
          }
        }
      } catch {
        // Safe fallback
      }
      animFrameId = requestAnimationFrame(tick);
    };

    animFrameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animFrameId);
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

  // If finished, return null immediately so nothing covers the viewport
  if (isFinished) {
    return null;
  }

  return (
    <div
      onClick={handleSkip}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between text-white p-6 sm:p-10 select-none overflow-hidden ${
        isFlying ? "pointer-events-none cursor-default" : "cursor-pointer"
      }`}
      title="Click anywhere to skip"
    >
      {/* Black preloader backdrop that fades out smoothly during flight */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: isFlying ? 0 : 1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 bg-[#05070A] pointer-events-none"
      />

      {/* Subtle Ambient Background Mesh & Glow */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: isFlying ? 0 : 1 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(57,255,20,0.07),transparent_65%)] pointer-events-none"
      />

      {/* Top Brand Monogram Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: isFlying ? 0 : 1, y: isFlying ? -20 : 0 }}
        transition={{ duration: 0.2 }}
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
          <kbd className="px-1 py-0.2 rounded bg-slate-950 text-[9px] text-lime">ESC</kbd>
        </button>
      </motion.div>

      {/* Center Stage: Cyber Avatar Card with Orbiting Nick Logo & Telemetry */}
      <div className="flex flex-col items-center justify-center space-y-6 z-10 text-center max-w-sm w-full">
        {/* Centerpiece Container with Perimeter Orbit (152px x 152px) */}
        <motion.div
          ref={avatarCardRef}
          initial={{ scale: 0.85, opacity: 0 }}
          animate={
            flightCoords
              ? {
                  x: flightCoords.x,
                  y: flightCoords.y,
                  scale: flightCoords.scale,
                  opacity: 1,
                }
              : { scale: 1, opacity: 1, x: 0, y: 0 }
          }
          transition={
            flightCoords
              ? {
                  duration: 0.75,
                  ease: [0.16, 1, 0.3, 1],
                }
              : { duration: 0.4, ease: "easeOut" }
          }
          className="relative w-[152px] h-[152px] will-change-transform z-30"
        >
          {/* Ambient radial blur behind card */}
          <div
            className={`absolute -inset-6 bg-lime/15 rounded-full blur-2xl pointer-events-none transition-opacity duration-300 ${
              isFlying ? "opacity-0" : "opacity-100"
            }`}
          />

          {/* Obsidian Cyber Avatar Card */}
          <div className="relative w-full h-full rounded-2xl bg-slate-950 border border-slate-800 shadow-2xl overflow-hidden backdrop-blur-md">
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
            <div
              className={`absolute bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-slate-950/90 border border-lime/40 flex items-center space-x-1.5 text-[9px] font-mono text-lime select-none shadow-sm backdrop-blur-sm pointer-events-none transition-opacity duration-200 ${
                isFlying ? "opacity-0" : "opacity-100"
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-lime animate-ping" />
              <span className="font-bold tracking-wider">ONLINE</span>
            </div>
          </div>

          {/* Perimeter Orbit SVG Overlay & Logo */}
          <motion.div
            animate={{ opacity: isFlying ? 0 : 1 }}
            transition={{ duration: 0.15 }}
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

              {/* Static subtle dark perimeter track */}
              <path
                d={PERIMETER_PATH}
                fill="none"
                stroke="#1E293B"
                strokeWidth="1.5"
                strokeOpacity="0.75"
              />

              {/* Synchronized Glowing Electric Lime Trail */}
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

            {/* Orbiting Nick Logo Badge */}
            <div
              ref={logoRef}
              className="absolute top-0 left-0 w-7 h-7 pointer-events-none z-20 flex items-center justify-center will-change-transform"
              style={{
                transform: "translate3d(16px, 0px, 0) translate(-50%, -50%)",
              }}
            >
              <div className="absolute -inset-1.5 bg-lime/45 rounded-full blur-md animate-pulse" />
              <div className="relative p-0.5 rounded-full bg-slate-950 border border-lime shadow-[0_0_12px_rgba(57,255,20,0.8)]">
                <NickLogo size={24} />
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Surrounding Telemetry, Title, & Progress Bar */}
        <motion.div
          animate={{ opacity: isFlying ? 0 : 1, y: isFlying ? 20 : 0 }}
          transition={{ duration: 0.2 }}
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
        animate={{ opacity: isFlying ? 0 : 1, y: isFlying ? 15 : 0 }}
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
  );
}
