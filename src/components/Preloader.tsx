"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { NickLogo } from "@/components/NickLogo";
import { Terminal } from "lucide-react";
import { NeuralBackground } from "@/components/background/NeuralBackground";

export interface PreloaderProps {
  onComplete?: () => void;
  onAscend?: () => void;
}

const TELEMETRY_LOGS = [
  "[01/04] INITIALIZING_CORE_SYSTEMS...",
  "[02/04] COMPILING_CV_PIPELINES...",
  "[03/04] MOUNTING_AI_TENSORS...",
  "[04/04] SYSTEM_READY",
];

// Exact analytical perimeter math for a 152x152 card with rounded-2xl corners (R = 16px)
const R_CARD = 16;
const W_CARD = 152;
const H_CARD = 152;
const straightW = W_CARD - 2 * R_CARD; // 120px
const straightH = H_CARD - 2 * R_CARD; // 120px
const cornerLen = 0.5 * Math.PI * R_CARD; // ~25.13px
const TOTAL_PERIMETER_LEN = 2 * straightW + 2 * straightH + 4 * cornerLen; // ~580.53px

// Analytical perimeter point calculation without DOM SVG methods
function getPerimeterPoint(dist: number): { x: number; y: number } {
  let d = ((dist % TOTAL_PERIMETER_LEN) + TOTAL_PERIMETER_LEN) % TOTAL_PERIMETER_LEN;

  // 1. Top straight: (R, 0) -> (W - R, 0)
  if (d < straightW) {
    return { x: R_CARD + d, y: 0 };
  }
  d -= straightW;

  // 2. Top-right rounded corner: (W - R, R)
  if (d < cornerLen) {
    const angle = -Math.PI / 2 + (d / cornerLen) * (Math.PI / 2);
    return { x: W_CARD - R_CARD + R_CARD * Math.cos(angle), y: R_CARD + R_CARD * Math.sin(angle) };
  }
  d -= cornerLen;

  // 3. Right straight: (W, R) -> (W, H - R)
  if (d < straightH) {
    return { x: W_CARD, y: R_CARD + d };
  }
  d -= straightH;

  // 4. Bottom-right rounded corner: (W - R, H - R)
  if (d < cornerLen) {
    const angle = (d / cornerLen) * (Math.PI / 2);
    return {
      x: W_CARD - R_CARD + R_CARD * Math.cos(angle),
      y: H_CARD - R_CARD + R_CARD * Math.sin(angle),
    };
  }
  d -= cornerLen;

  // 5. Bottom straight: (W - R, H) -> (R, H)
  if (d < straightW) {
    return { x: W_CARD - R_CARD - d, y: H_CARD };
  }
  d -= straightW;

  // 6. Bottom-left rounded corner: (R, H - R)
  if (d < cornerLen) {
    const angle = Math.PI / 2 + (d / cornerLen) * (Math.PI / 2);
    return { x: R_CARD + R_CARD * Math.cos(angle), y: H_CARD - R_CARD + R_CARD * Math.sin(angle) };
  }
  d -= cornerLen;

  // 7. Left straight: (0, H - R) -> (0, R)
  if (d < straightH) {
    return { x: 0, y: H_CARD - R_CARD - d };
  }
  d -= straightH;

  // 8. Top-left rounded corner: (R, R)
  const angle = Math.PI + (d / cornerLen) * (Math.PI / 2);
  return { x: R_CARD + R_CARD * Math.cos(angle), y: R_CARD + R_CARD * Math.sin(angle) };
}

// Analytical SVG Path String for card border
const PERIMETER_PATH =
  "M 16 0 L 136 0 A 16 16 0 0 1 152 16 L 152 136 A 16 16 0 0 1 136 152 L 16 152 A 16 16 0 0 1 0 136 L 0 16 A 16 16 0 0 1 16 0 Z";

// Seeded static parameters for 14 stardust debris wake particles
const DEBRIS_CONFIG = [
  { ratio: 0.12, jitter: 6, size: 3.5, color: "#FFFFFF" },
  { ratio: 0.20, jitter: -8, size: 2.8, color: "#FFFFFF" },
  { ratio: 0.28, jitter: 11, size: 3.2, color: "#39FF14" },
  { ratio: 0.35, jitter: -13, size: 2.5, color: "#39FF14" },
  { ratio: 0.42, jitter: 9, size: 2.9, color: "#39FF14" },
  { ratio: 0.48, jitter: -15, size: 2.2, color: "#16E064" },
  { ratio: 0.55, jitter: 14, size: 2.7, color: "#39FF14" },
  { ratio: 0.62, jitter: -10, size: 2.0, color: "#10B981" },
  { ratio: 0.68, jitter: 16, size: 2.4, color: "#10B981" },
  { ratio: 0.74, jitter: -12, size: 1.8, color: "#39FF14" },
  { ratio: 0.81, jitter: 11, size: 2.1, color: "#10B981" },
  { ratio: 0.87, jitter: -8, size: 1.6, color: "#059669" },
  { ratio: 0.93, jitter: 6, size: 1.5, color: "#10B981" },
  { ratio: 0.98, jitter: -4, size: 1.2, color: "#059669" },
];

export type PreloaderPhase = "bg_initial" | "active_boot" | "ascending" | "finished";

export function Preloader({ onComplete, onAscend }: PreloaderProps) {
  const [phase, setPhase] = useState<PreloaderPhase>("bg_initial");
  const [progress, setProgress] = useState<number>(0);
  const [logIndex, setLogIndex] = useState<number>(0);
  const [imgError, setImgError] = useState<boolean>(false);

  // Status refs for synchronous, race-condition-free event and animation handling
  const phaseRef = useRef<PreloaderPhase>("bg_initial");
  const currentDistanceRef = useRef<number>(0);
  const orbitAnimRef = useRef<number | null>(null);
  const flightAnimRef = useRef<number | null>(null);
  const bootTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const flightTimerRef = useRef<NodeJS.Timeout | null>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const departureCoordRef = useRef<{ startX: number; startY: number } | null>(null);

  // DOM refs
  const avatarCardRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const orbitingLogoRef = useRef<HTMLDivElement>(null);

  // Synchronous phase updater
  const updatePhase = useCallback((newPhase: PreloaderPhase) => {
    phaseRef.current = newPhase;
    setPhase(newPhase);
  }, []);

  // Meteorite Engine DOM refs (Direct screen-space hardware acceleration)
  const flyingLogoRef = useRef<HTMLDivElement>(null);
  const plasmaConeRef = useRef<SVGPathElement>(null);
  const plasmaAuraRef = useRef<SVGPathElement>(null);
  const innerCoreConeRef = useRef<SVGPathElement>(null);
  const shockCircleRef = useRef<SVGCircleElement>(null);
  const shockRingRef = useRef<SVGCircleElement>(null);
  const meteorGradRef = useRef<SVGLinearGradientElement>(null);
  const coreGradRef = useRef<SVGLinearGradientElement>(null);
  const debrisCirclesRef = useRef<(SVGCircleElement | null)[]>([]);

  // Immediate finish handler
  const handleImmediateFinish = useCallback(() => {
    if (phaseRef.current === "finished") return;
    updatePhase("finished");
    if (orbitAnimRef.current !== null) {
      cancelAnimationFrame(orbitAnimRef.current);
      orbitAnimRef.current = null;
    }
    if (flightAnimRef.current !== null) {
      cancelAnimationFrame(flightAnimRef.current);
      flightAnimRef.current = null;
    }
    if (bootTimeoutRef.current) {
      clearTimeout(bootTimeoutRef.current);
      bootTimeoutRef.current = null;
    }
    if (flightTimerRef.current) {
      clearTimeout(flightTimerRef.current);
      flightTimerRef.current = null;
    }
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
      progressIntervalRef.current = null;
    }
    if (onComplete) {
      onComplete();
    }
  }, [onComplete, updatePhase]);

  // Stage 1 -> Stage 2 Handshake: Called when NeuralBackground renders its first frame
  const handleBgReady = useCallback(() => {
    if (phaseRef.current !== "bg_initial") return;
    // Dwell for 350ms so user registers the ambient neural space before UI ignition
    if (bootTimeoutRef.current) clearTimeout(bootTimeoutRef.current);
    bootTimeoutRef.current = setTimeout(() => {
      if (phaseRef.current === "bg_initial") {
        updatePhase("active_boot");
      }
    }, 350);
  }, [updatePhase]);

  // Failsafe timer (450ms) ensures progression even if canvas context is delayed
  useEffect(() => {
    const failsafe = setTimeout(() => {
      if (phaseRef.current === "bg_initial") {
        updatePhase("active_boot");
      }
    }, 450);
    return () => clearTimeout(failsafe);
  }, [updatePhase]);

  // Launch Celestial Meteorite Ascension
  const triggerLogoAscension = useCallback(() => {
    if (phaseRef.current === "ascending" || phaseRef.current === "finished") return;

    // 1. Capture exact departure coordinates on avatar card perimeter before state change
    try {
      const cardRect = avatarCardRef.current?.getBoundingClientRect();
      const pt = getPerimeterPoint(currentDistanceRef.current);
      const startCenterX = cardRect ? cardRect.left + pt.x : window.innerWidth / 2;
      const startCenterY = cardRect ? cardRect.top + pt.y : window.innerHeight / 2;

      departureCoordRef.current = {
        startX: startCenterX - 18,
        startY: startCenterY - 18,
      };
    } catch {
      departureCoordRef.current = {
        startX: window.innerWidth / 2 - 18,
        startY: window.innerHeight / 2 - 18,
      };
    }

    // 2. Stop perimeter loop animation & progress interval immediately
    if (orbitAnimRef.current !== null) {
      cancelAnimationFrame(orbitAnimRef.current);
      orbitAnimRef.current = null;
    }
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
      progressIntervalRef.current = null;
    }

    // 3. Switch phase to ascending (triggers declarative flight useEffect & mounts SVG layers)
    updatePhase("ascending");

    // 4. Notify parent immediately so Navbar reveals itself at t = 0ms of flight
    if (onAscend) {
      onAscend();
    }
  }, [updatePhase, onAscend]);

  // Screen-Space Native Meteorite Flight Loop (1.15s duration) - runs declaratively when phase === "ascending"
  useEffect(() => {
    if (phase !== "ascending") return;

    // 1. Navbar target element
    const targetEl = document.getElementById("navbar-logo-target");
    const targetRect = targetEl?.getBoundingClientRect();

    const endX = targetRect && targetRect.width > 0 ? targetRect.left : 40;
    const endY = targetRect && targetRect.height > 0 ? targetRect.top : 14;

    // 2. Departure coordinates (from cached ref or fallback)
    const startX = departureCoordRef.current?.startX ?? (window.innerWidth / 2 - 18);
    const startY = departureCoordRef.current?.startY ?? (window.innerHeight / 2 - 18);

    // Initial position placement
    if (flyingLogoRef.current) {
      flyingLogoRef.current.style.transform = `translate3d(${startX}px, ${startY}px, 0)`;
    }

    // Flight trajectory unit vectors
    const dx = endX - startX;
    const dy = endY - startY;
    const totalDistance = Math.hypot(dx, dy) || 1;
    const ux = dx / totalDistance;
    const uy = dy / totalDistance;
    // Perpendicular normal vector (rotated 90 deg clockwise)
    const nx = -uy;
    const ny = ux;

    const duration = 1150; // 1.15s duration
    const startTime = performance.now();
    const maxTrailLength = Math.min(220, totalDistance * 0.55);

    // Guaranteed flight completion failsafe: Even if tab is backgrounded, flight docks cleanly
    flightTimerRef.current = setTimeout(() => {
      handleImmediateFinish();
    }, duration + 80);

    const flightTick = (now: number) => {
      if (phaseRef.current === "finished") return;

      try {
        const elapsed = now - startTime;
        const p = Math.min(1, elapsed / duration);

        // Cubic-bezier ease-out curve (majestic acceleration with silky-smooth dock)
        const ease = 1 - Math.pow(1 - p, 3);

        // DYNAMIC CLOSED-LOOP TARGET ACQUISITION:
        // Continually re-sample the live coordinates of #navbar-logo-target.
        // This guarantees that any CSS transition (e.g. Navbar slide-in) is dynamically absorbed,
        // and at p = 1.0 (ease = 1.0), the logo arrives at the exact live pixel coordinates with 0.00px error!
        const liveRect = targetEl?.getBoundingClientRect();
        const liveTargetX = liveRect && liveRect.width > 0 ? liveRect.left : endX;
        const liveTargetY = liveRect && liveRect.height > 0 ? liveRect.top : endY;

        // Current logo position (top-left) dynamically tracking live target
        const curX = startX + (liveTargetX - startX) * ease;
        const curY = startY + (liveTargetY - startY) * ease;

        // Meteorite head center
        const headX = curX + 18;
        const headY = curY + 18;

        // Dynamic tail length: expands on takeoff, streams steadily, absorbs into logo at dock
        const trailLength =
          p < 0.18
            ? maxTrailLength * (p / 0.18)
            : p > 0.8
            ? maxTrailLength * ((1 - p) / 0.2)
            : maxTrailLength;

        // Dynamic unit trajectory vectors (pointing toward live target, locking at dock)
        const remX = liveTargetX - curX;
        const remY = liveTargetY - curY;
        const remDist = Math.hypot(remX, remY) || 1;
        const curUx = p < 0.9 ? remX / remDist : ux;
        const curUy = p < 0.9 ? remY / remDist : uy;
        const curNx = -curUy;
        const curNy = curUx;

        // Tail tip position (pointed directly backwards along trajectory)
        const tailX = headX - trailLength * curUx;
        const tailY = headY - trailLength * curUy;

        // --- GEOMETRIC TEARDROP FLAME CONE FORMULATION ---
        const R_HEAD = 22; // Width of the fiery shoulders at the logo head
        const S1 = { x: headX + R_HEAD * curNx, y: headY + R_HEAD * curNy };
        const S2 = { x: headX - R_HEAD * curNx, y: headY - R_HEAD * curNy };
        // Organic aerodynamic waist pinch
        const mid1 = {
          x: headX - trailLength * 0.42 * curUx + R_HEAD * 0.38 * curNx,
          y: headY - trailLength * 0.42 * curUy + R_HEAD * 0.38 * curNy,
        };
        const mid2 = {
          x: headX - trailLength * 0.42 * curUx - R_HEAD * 0.38 * curNx,
          y: headY - trailLength * 0.42 * curUy - R_HEAD * 0.38 * curNy,
        };

        const outerConePath = `M ${S1.x.toFixed(1)} ${S1.y.toFixed(1)} Q ${mid1.x.toFixed(1)} ${mid1.y.toFixed(1)} ${tailX.toFixed(1)} ${tailY.toFixed(1)} Q ${mid2.x.toFixed(1)} ${mid2.y.toFixed(1)} ${S2.x.toFixed(1)} ${S2.y.toFixed(1)} A ${R_HEAD} ${R_HEAD} 0 0 0 ${S1.x.toFixed(1)} ${S1.y.toFixed(1)} Z`;

        // Inner white-hot core cone (narrower & brighter)
        const R_INNER = 12;
        const innerTailL = trailLength * 0.65;
        const innerTailX = headX - innerTailL * curUx;
        const innerTailY = headY - innerTailL * curUy;
        const iS1 = { x: headX + R_INNER * curNx, y: headY + R_INNER * curNy };
        const iS2 = { x: headX - R_INNER * curNx, y: headY - R_INNER * curNy };
        const iMid1 = {
          x: headX - innerTailL * 0.4 * curUx + R_INNER * 0.35 * curNx,
          y: headY - innerTailL * 0.4 * curUy + R_INNER * 0.35 * curNy,
        };
        const iMid2 = {
          x: headX - innerTailL * 0.4 * curUx - R_INNER * 0.35 * curNx,
          y: headY - innerTailL * 0.4 * curUy - R_INNER * 0.35 * curNy,
        };
        const innerConePath = `M ${iS1.x.toFixed(1)} ${iS1.y.toFixed(1)} Q ${iMid1.x.toFixed(1)} ${iMid1.y.toFixed(1)} ${innerTailX.toFixed(1)} ${innerTailY.toFixed(1)} Q ${iMid2.x.toFixed(1)} ${iMid2.y.toFixed(1)} ${iS2.x.toFixed(1)} ${iS2.y.toFixed(1)} A ${R_INNER} ${R_INNER} 0 0 0 ${iS1.x.toFixed(1)} ${iS1.y.toFixed(1)} Z`;

        // Update SVG Gradients along the flight vector (head to tail)
        if (meteorGradRef.current) {
          meteorGradRef.current.setAttribute("x1", headX.toFixed(1));
          meteorGradRef.current.setAttribute("y1", headY.toFixed(1));
          meteorGradRef.current.setAttribute("x2", tailX.toFixed(1));
          meteorGradRef.current.setAttribute("y2", tailY.toFixed(1));
        }
        if (coreGradRef.current) {
          coreGradRef.current.setAttribute("x1", headX.toFixed(1));
          coreGradRef.current.setAttribute("y1", headY.toFixed(1));
          coreGradRef.current.setAttribute("x2", innerTailX.toFixed(1));
          coreGradRef.current.setAttribute("y2", innerTailY.toFixed(1));
        }

        // Apply teardrop paths
        if (plasmaConeRef.current) {
          plasmaConeRef.current.setAttribute("d", outerConePath);
        }
        if (plasmaAuraRef.current) {
          plasmaAuraRef.current.setAttribute("d", outerConePath);
        }
        if (innerCoreConeRef.current) {
          innerCoreConeRef.current.setAttribute("d", innerConePath);
        }

        // Bow Shock Wave at head
        if (shockCircleRef.current) {
          shockCircleRef.current.setAttribute("cx", headX.toFixed(1));
          shockCircleRef.current.setAttribute("cy", headY.toFixed(1));
        }
        if (shockRingRef.current) {
          shockRingRef.current.setAttribute("cx", (headX + 4 * curUx).toFixed(1));
          shockRingRef.current.setAttribute("cy", (headY + 4 * curUy).toFixed(1));
        }

        // Scatter 14 stardust debris wake particles
        DEBRIS_CONFIG.forEach((d, i) => {
          const el = debrisCirclesRef.current[i];
          if (el) {
            const partDist = trailLength * d.ratio;
            const spread = d.jitter * (1 - Math.pow(d.ratio, 1.5));
            const px = headX - partDist * curUx + spread * curNx;
            const py = headY - partDist * curUy + spread * curNy;
            el.setAttribute("cx", px.toFixed(1));
            el.setAttribute("cy", py.toFixed(1));
            // Spark flickers and fades as it drifts back
            const particleAlpha = Math.max(0, 1 - d.ratio * 1.05) * (trailLength / maxTrailLength);
            el.setAttribute("opacity", particleAlpha.toFixed(2));
          }
        });

        // Update NickLogo position (exact 36px bounding box)
        if (flyingLogoRef.current) {
          flyingLogoRef.current.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0)`;
        }

        if (p < 1) {
          flightAnimRef.current = requestAnimationFrame(flightTick);
        } else {
          // Arrived at Navbar: trigger instant docking hand-off
          handleImmediateFinish();
        }
      } catch {
        handleImmediateFinish();
      }
    };

    flightAnimRef.current = requestAnimationFrame(flightTick);

    return () => {
      if (flightAnimRef.current !== null) {
        cancelAnimationFrame(flightAnimRef.current);
        flightAnimRef.current = null;
      }
      if (flightTimerRef.current) {
        clearTimeout(flightTimerRef.current);
        flightTimerRef.current = null;
      }
    };
  }, [phase, handleImmediateFinish]);

  // Universal skip
  const handleSkip = useCallback(
    (e?: React.MouseEvent) => {
      if (e) {
        e.stopPropagation();
      }
      if (phaseRef.current === "finished") return;
      if (phaseRef.current !== "ascending") {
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
      if (phaseRef.current !== "finished") {
        handleImmediateFinish();
      }
    }, 4800);
    return () => clearTimeout(failsafe);
  }, [handleImmediateFinish]);

  // Staged numeric progress counter (~1.8s duration) - only runs during active_boot
  useEffect(() => {
    if (phase !== "active_boot") return;

    // Immediate first tick upon UI ignition
    setProgress((p) => Math.max(p, 4));

    progressIntervalRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
          setTimeout(triggerLogoAscension, 160);
          return 100;
        }

        const increment = prev < 25 ? 4 : prev < 65 ? 3 : prev < 88 ? 2 : 3;
        const next = Math.min(100, prev + increment);

        if (next < 25) setLogIndex(0);
        else if (next < 55) setLogIndex(1);
        else if (next < 85) setLogIndex(2);
        else setLogIndex(3);

        return next;
      });
    }, 28);

    return () => {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    };
  }, [phase, triggerLogoAscension]);

  // Continuous perimeter orbit loop (2.4s per loop) - only runs during active_boot
  useEffect(() => {
    if (phase !== "active_boot") return;

    const loopDuration = 2400; // 2.4s per circuit
    const trailLength = 95; // px
    const startTime = performance.now();

    const tick = (now: number) => {
      if (phaseRef.current !== "active_boot") return;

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
      orbitAnimRef.current = requestAnimationFrame(tick);
    };

    orbitAnimRef.current = requestAnimationFrame(tick);
    return () => {
      if (orbitAnimRef.current !== null) {
        cancelAnimationFrame(orbitAnimRef.current);
        orbitAnimRef.current = null;
      }
    };
  }, [phase]);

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

  // Convenience booleans for JSX animations
  const isBgOnly = phase === "bg_initial";
  const isAscending = phase === "ascending";

  // If finished, return null immediately
  if (phase === "finished") {
    return null;
  }

  return (
    <>
      {/* Main Preloader Stage Container */}
      <div
        onClick={handleSkip}
        className={`fixed inset-0 z-50 flex flex-col items-center justify-between text-white p-6 sm:p-10 select-none overflow-hidden bg-[#05070A] ${
          isAscending ? "pointer-events-none cursor-default" : "cursor-pointer"
        }`}
        title="Click anywhere to skip"
      >
        {/* Instant CSS Cyber Matrix Grid Layer (Compositor t = 0ms) */}
        <div className="absolute inset-0 cyber-grid-pattern pointer-events-none" style={{ zIndex: 0 }} />

        {/* Interactive Neural Tensor Graph Background in Preloader */}
        <NeuralBackground
          forceDark
          onReady={handleBgReady}
          className="absolute inset-0 w-full h-full pointer-events-none will-change-transform"
          style={{ zIndex: 1 }}
        />

        {/* Subtle Ambient Background Mesh & Glow */}
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: isAscending ? 0 : 1 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(57,255,20,0.06),transparent_65%)] pointer-events-none"
          style={{ zIndex: 2 }}
        />

        {/* Top Header Bar (Staged entrance once background is ready) */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{
            opacity: isBgOnly ? 0 : isAscending ? 0 : 1,
            y: isBgOnly ? -12 : isAscending ? -20 : 0,
          }}
          transition={{ duration: isAscending ? 0.2 : 0.35, ease: [0.16, 1, 0.3, 1] }}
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

        {/* Center Stage: Cyber Avatar Card & Orbiting Logo (Staged entrance after background settles) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 10 }}
          animate={{
            opacity: isBgOnly ? 0 : isAscending ? 0 : 1,
            scale: isBgOnly ? 0.92 : isAscending ? 0.8 : 1,
            y: isBgOnly ? 10 : isAscending ? 20 : 0,
          }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center justify-center space-y-6 z-10 text-center max-w-sm w-full"
        >
          {/* Centerpiece Container (152px x 152px) */}
          <div ref={avatarCardRef} className="relative w-[152px] h-[152px] z-30">
            {/* Ambient radial blur behind avatar card (Compositor breathing at t = 0ms) */}
            <div
              className={`absolute -inset-6 bg-lime/15 rounded-full blur-2xl pointer-events-none transition-opacity duration-500 animate-ambient-breathe ${
                isAscending ? "opacity-0" : "opacity-100"
              }`}
            />

            {/* Obsidian Cyber Card: Neural Tensor Network Core */}
            <motion.div
              animate={{
                opacity: isAscending ? 0 : 1,
                scale: isAscending ? 0.94 : 1,
              }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative w-full h-full rounded-2xl bg-slate-950 border border-slate-800 shadow-2xl overflow-hidden backdrop-blur-md"
            >
              {/* Neural Tensor Network Core (3-Layer Synaptic Architecture) */}
              <div className="w-full h-full p-2 flex items-center justify-center relative">
                {/* Subtle Neural Ambient Glow */}
                <div className="absolute inset-4 rounded-full bg-cyan-500/10 blur-xl pointer-events-none animate-pulse" />

                <svg className="w-full h-full p-2 relative z-10" viewBox="0 0 100 100">
                  {/* Synaptic Lines (Input -> Hidden) */}
                  <line x1="24" y1="30" x2="50" y2="25" stroke="#00E5FF" strokeWidth="1" opacity="0.6" strokeDasharray="3 2" className="animate-pulse" />
                  <line x1="24" y1="30" x2="50" y2="50" stroke="#39FF14" strokeWidth="1.2" opacity="0.8" />
                  <line x1="24" y1="30" x2="50" y2="75" stroke="#00E5FF" strokeWidth="1" opacity="0.4" />
                  <line x1="24" y1="70" x2="50" y2="25" stroke="#00E5FF" strokeWidth="1" opacity="0.4" />
                  <line x1="24" y1="70" x2="50" y2="50" stroke="#39FF14" strokeWidth="1.2" opacity="0.8" />
                  <line x1="24" y1="70" x2="50" y2="75" stroke="#00E5FF" strokeWidth="1" opacity="0.6" strokeDasharray="3 2" className="animate-pulse" />

                  {/* Synaptic Lines (Hidden -> Output) */}
                  <line x1="50" y1="25" x2="76" y2="40" stroke="#39FF14" strokeWidth="1.2" opacity="0.7" />
                  <line x1="50" y1="50" x2="76" y2="40" stroke="#00E5FF" strokeWidth="1.4" opacity="0.9" />
                  <line x1="50" y1="50" x2="76" y2="60" stroke="#00E5FF" strokeWidth="1.4" opacity="0.9" />
                  <line x1="50" y1="75" x2="76" y2="60" stroke="#39FF14" strokeWidth="1.2" opacity="0.7" />

                  {/* Input Layer Nodes */}
                  <circle cx="24" cy="30" r="4" fill="#00E5FF" className="drop-shadow-[0_0_6px_#00E5FF]" />
                  <circle cx="24" cy="70" r="4" fill="#00E5FF" className="drop-shadow-[0_0_6px_#00E5FF]" />

                  {/* Hidden Layer Nodes */}
                  <circle cx="50" cy="25" r="4.5" fill="#39FF14" className="drop-shadow-[0_0_8px_#39FF14] animate-pulse" />
                  <circle cx="50" cy="50" r="5" fill="#FFFFFF" className="drop-shadow-[0_0_10px_#FFFFFF]" />
                  <circle cx="50" cy="75" r="4.5" fill="#39FF14" className="drop-shadow-[0_0_8px_#39FF14] animate-pulse" />

                  {/* Output Layer Nodes */}
                  <circle cx="76" cy="40" r="4.5" fill="#00E5FF" className="drop-shadow-[0_0_6px_#00E5FF]" />
                  <circle cx="76" cy="60" r="4.5" fill="#00E5FF" className="drop-shadow-[0_0_6px_#00E5FF]" />
                </svg>
              </div>

              {/* Instant Compositor Laser Scanner (Sweeps immediately at t = 0ms) */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none z-20">
                <div className="w-full animate-cyber-scan">
                  <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-[#00E5FF] to-transparent shadow-[0_0_8px_#00E5FF]" />
                  <div className="w-full h-8 bg-gradient-to-b from-cyan-400/15 to-transparent" />
                </div>
              </div>

              {/* Cyber Corner HUD Tick Accents */}
              <div className="absolute top-1.5 left-1.5 w-2 h-2 border-t-2 border-cyan-400/70 pointer-events-none" />
              <div className="absolute top-1.5 right-1.5 w-2 h-2 border-t-2 border-r-2 border-cyan-400/70 pointer-events-none" />
              <div className="absolute bottom-1.5 left-1.5 w-2 h-2 border-b-2 border-l-2 border-cyan-400/70 pointer-events-none" />
              <div className="absolute bottom-1.5 right-1.5 w-2 h-2 border-b-2 border-r-2 border-cyan-400/70 pointer-events-none" />

              {/* Subtle vignette gradient */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-950/60 pointer-events-none" />

              {/* Live Active Status Pill */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-slate-950/90 border border-cyan-400/50 flex items-center space-x-1.5 text-[8px] font-mono text-cyan-400 select-none shadow-sm backdrop-blur-sm pointer-events-none whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                <span className="font-bold tracking-wider">TENSORS FIRING</span>
              </div>
            </motion.div>

            {/* Static perimeter track & laser trail SVG (Pre-warmed in SSR markup) */}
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
                  strokeDasharray="95 485.53"
                  strokeDashoffset="95"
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
                {/* Instant Compositor Laser Shimmer Beam (Running at t = 0ms) */}
                <div className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-lime/30 to-transparent animate-laser-shimmer pointer-events-none" />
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
        </motion.div>

        {/* Bottom Skip Indicator (Staged entrance once background is ready) */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{
            opacity: isBgOnly ? 0 : isAscending ? 0 : 1,
            y: isBgOnly ? 8 : isAscending ? 15 : 0,
          }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="text-[11px] font-mono text-slate-400 flex items-center space-x-2 rtl:space-x-reverse z-10"
        >
          <span>Click anywhere or press</span>
          <kbd className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-300 font-bold">
            ESC
          </kbd>
          <span>to enter</span>
        </motion.div>
      </div>

      {/* FULL-SCREEN SCREEN-SPACE METEORITE PLASMA SYSTEM */}
      {isAscending && (
        <svg
          className="fixed inset-0 w-full h-full pointer-events-none z-[58] overflow-visible"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Plasma Cone Gradient: Head (White/Lime) -> Tail (Emerald/Transparent) */}
            <linearGradient
              ref={meteorGradRef}
              id="meteorPlasmaGrad"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="18%" stopColor="#39FF14" stopOpacity="0.85" />
              <stop offset="55%" stopColor="#10B981" stopOpacity="0.55" />
              <stop offset="85%" stopColor="#059669" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#05070A" stopOpacity="0" />
            </linearGradient>

            {/* Inner White-Hot Core Gradient */}
            <linearGradient
              ref={coreGradRef}
              id="innerCoreGrad"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="40%" stopColor="#E0FFE0" stopOpacity="0.9" />
              <stop offset="80%" stopColor="#39FF14" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#39FF14" stopOpacity="0" />
            </linearGradient>

            {/* Radial Bow Shock Front Gradient */}
            <radialGradient id="shockwaveGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
              <stop offset="45%" stopColor="#39FF14" stopOpacity="0.75" />
              <stop offset="80%" stopColor="#10B981" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#05070A" stopOpacity="0" />
            </radialGradient>

            {/* Gaussian Glow Filters */}
            <filter id="meteorAuraGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="16" />
            </filter>
            <filter id="meteorPlasmaGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="b1" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="b2" />
              <feMerge>
                <feMergeNode in="b2" />
                <feMergeNode in="b1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="sparkGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="2" />
            </filter>
          </defs>

          {/* 1. Wide Ionization Aura (Outer atmospheric burning mantle) */}
          <path
            ref={plasmaAuraRef}
            d=""
            fill="url(#meteorPlasmaGrad)"
            opacity="0.45"
            filter="url(#meteorAuraGlow)"
          />

          {/* 2. Main Teardrop Plasma Cone (Fireball Body) */}
          <path
            ref={plasmaConeRef}
            d=""
            fill="url(#meteorPlasmaGrad)"
            filter="url(#meteorPlasmaGlow)"
          />

          {/* 3. Intense White-Hot Inner Core */}
          <path
            ref={innerCoreConeRef}
            d=""
            fill="url(#innerCoreGrad)"
          />

          {/* 4. Incandescent Bow Shock Wave Aura at Head */}
          <circle
            ref={shockCircleRef}
            cx="0"
            cy="0"
            r="26"
            fill="url(#shockwaveGrad)"
            filter="url(#meteorPlasmaGlow)"
          />

          {/* 5. Aerodynamic Front Compression Ring */}
          <circle
            ref={shockRingRef}
            cx="0"
            cy="0"
            r="22"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeOpacity="0.6"
          />

          {/* 6. Stardust Debris Wake: 14 Glowing Embers Flaking Off */}
          <g filter="url(#sparkGlow)">
            {DEBRIS_CONFIG.map((d, i) => (
              <circle
                key={i}
                ref={(el) => {
                  debrisCirclesRef.current[i] = el;
                }}
                cx="0"
                cy="0"
                r={d.size}
                fill={d.color}
                opacity="0"
              />
            ))}
          </g>
        </svg>
      )}

      {/* INCANDESCENT CELESTIAL METEORITE HEAD (NICKLOGO SIZE 36 WITH 1:1 PIXEL DOCKING) */}
      {isAscending && (
        <div
          ref={flyingLogoRef}
          className="fixed top-0 left-0 w-[36px] h-[36px] pointer-events-none z-[60] will-change-transform flex items-center justify-center"
        >
          {/* Incandescent Core Flare embracing logo */}
          <div className="absolute -inset-1.5 bg-gradient-to-r from-lime via-white to-lime rounded-full blur-sm opacity-90 animate-pulse pointer-events-none" />
          <div className="absolute -inset-3 bg-lime/60 rounded-full blur-md animate-pulse shadow-[0_0_28px_#39FF14] pointer-events-none" />

          {/* Pure NickLogo size 36 matching Navbar dimensions */}
          <NickLogo size={36} className="relative z-10 shrink-0 drop-shadow-[0_0_12px_#FFFFFF]" />
        </div>
      )}
    </>
  );
}
