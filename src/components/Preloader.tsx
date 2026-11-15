"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NickLogo } from "@/components/NickLogo";
import { Terminal, ShieldCheck } from "lucide-react";

interface PreloaderProps {
  onComplete?: () => void;
}

const TELEMETRY_LOGS = [
  "[01/04] INITIALIZING_CORE_SYSTEMS...",
  "[02/04] COMPILING_CV_PIPELINES...",
  "[03/04] MOUNTING_AI_TENSORS...",
  "[04/04] SYSTEM_READY",
];

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState<number>(0);
  const [logIndex, setLogIndex] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  // Finish loader and notify parent
  const handleComplete = useCallback(() => {
    setIsFinished(true);
    if (onComplete) onComplete();
  }, [onComplete]);

  // Smooth progress increment loop
  useEffect(() => {
    if (isFinished) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(handleComplete, 250);
          return 100;
        }

        // Variable speed step: fast initial, smooth middle, quick snap to 100
        const increment = prev < 30 ? 4 : prev < 70 ? 2 : prev < 90 ? 3 : 5;
        const next = Math.min(100, prev + increment);

        // Update telemetry log stage based on progress
        if (next < 25) setLogIndex(0);
        else if (next < 55) setLogIndex(1);
        else if (next < 85) setLogIndex(2);
        else setLogIndex(3);

        return next;
      });
    }, 28);

    return () => clearInterval(interval);
  }, [isFinished, handleComplete]);

  // Instant skip on click or Esc key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === " " || e.key === "Enter") {
        handleComplete();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          onClick={handleComplete}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#05070A] text-white p-6 sm:p-10 select-none cursor-pointer overflow-hidden"
          title="Click anywhere to skip loading"
        >
          {/* Subtle Ambient Background Mesh */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(57,255,20,0.06),transparent_60%)] pointer-events-none" />

          {/* Top Brand Monogram Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full flex items-center justify-between text-xs font-mono text-slate-400 z-10"
          >
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <span className="w-2 h-2 rounded-full bg-lime animate-pulse"></span>
              <span className="text-white font-bold tracking-wider">NICK_SYSTEM_BOOT</span>
            </div>
            <div className="text-[11px] text-slate-400">
              BUILD_V2.0
            </div>
          </motion.div>

          {/* Center Stage: Glowing Monogram + Telemetry + Counter */}
          <div className="flex flex-col items-center justify-center space-y-6 z-10 text-center max-w-sm w-full">
            
            {/* Glowing Logo Monogram */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-lime/20 rounded-full blur-xl animate-pulse pointer-events-none" />
              <div className="relative p-3.5 rounded-2xl bg-slate-950 border border-slate-800 shadow-lime-sm">
                <NickLogo size={56} />
              </div>
            </motion.div>

            {/* Brand Title with Terminal Cursor */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="space-y-1"
            >
              <h1 className="font-mono text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Nick<span className="text-lime">.dev</span>
                <span className="inline-block w-2.5 h-5 bg-lime ml-1.5 animate-pulse align-middle" />
              </h1>
              <p className="text-xs font-mono text-slate-400">
                AI • Computer Vision • Backend Systems
              </p>
            </motion.div>

            {/* Precision Laser Progress Bar & Percentage */}
            <div className="w-full space-y-2 pt-2">
              <div className="flex items-center justify-between font-mono text-xs text-slate-400">
                <span className="text-[11px] text-slate-400 flex items-center space-x-1 rtl:space-x-reverse">
                  <Terminal className="w-3.5 h-3.5 text-lime" />
                  <span>INITIALIZING</span>
                </span>
                <span className="font-bold text-lime text-sm">
                  {progress.toString().padStart(2, "0")}%
                </span>
              </div>

              {/* Progress Track */}
              <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800 p-[1px]">
                <motion.div
                  className="h-full bg-gradient-to-r from-lime-vibrant via-lime to-emerald-400 rounded-full shadow-lime-sm"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* High-Tech Terminal Status Text */}
              <div className="h-5 flex items-center justify-center font-mono text-[11px] text-slate-400 truncate">
                <span className="text-lime mr-1.5">&gt;</span>
                <span className="tracking-wide">{TELEMETRY_LOGS[logIndex]}</span>
              </div>
            </div>

          </div>

          {/* Bottom Skip Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="text-[11px] font-mono text-slate-400 flex items-center space-x-2 rtl:space-x-reverse z-10"
          >
            <span>Click anywhere or press</span>
            <kbd className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-300">
              ESC
            </kbd>
            <span>to skip</span>
          </motion.div>

        </motion.div>
      )}
    </AnimatePresence>
  );
}
