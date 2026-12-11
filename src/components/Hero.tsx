"use client";

import React from "react";
import { motion, Transition } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SplineWaveCanvas } from "@/components/background/SplineWaveCanvas";

export interface HeroProps {
  isLoading?: boolean;
  skipWave?: boolean;
}

export function Hero({ isLoading = false, skipWave = false }: HeroProps) {
  const { t, isRTL } = useLanguage();

  // Option B: Extreme Breaking Sea-Wave Surge & Buoyant Push-Up System
  // Submerged at +90px, pushed high into the air by sea wave crest to -65px, then floating down to 0px
  const seaWaveTransition = (delay: number, duration = 1.35): Transition => {
    if (skipWave) {
      return { duration: 0 };
    }
    return {
      duration,
      delay: isLoading ? 0 : delay,
      times: [0, 0.40, 1],
      ease: "easeInOut",
    };
  };

  const seaWaveAnimate = (pushY = -65, tiltDeg = -4.0, submergedY = 90) => {
    if (skipWave) {
      return {
        opacity: 1,
        y: 0,
        rotate: 0,
        filter: "brightness(1) blur(0px)",
      };
    }
    if (isLoading) {
      return {
        opacity: 0,
        y: submergedY,
        rotate: isRTL ? -tiltDeg : tiltDeg,
        filter: "brightness(2.2) blur(4px)",
      };
    }
    return {
      opacity: [0, 1, 1],
      y: [submergedY, pushY, 0],
      rotate: isRTL ? [-tiltDeg, tiltDeg * 0.45, 0] : [tiltDeg, -tiltDeg * 0.45, 0],
      filter: [
        "brightness(2.2) blur(3px)",
        "brightness(1.5) blur(0px)",
        "brightness(1) blur(0px)",
      ],
    };
  };

  return (
    <section className="relative w-full min-h-[calc(100vh-68px)] flex flex-col justify-between overflow-hidden bg-transparent select-none">
      {/* 3D Parametric Spline Wave Canvas: Awakens as the ocean swell strikes the right flank */}
      <motion.div
        initial={false}
        animate={{
          opacity: isLoading ? 0 : 1,
          scale: isLoading ? 0.90 : 1,
        }}
        transition={{
          duration: 1.2,
          delay: isLoading ? 0 : 2.80,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      >
        <SplineWaveCanvas className="w-full h-full pointer-events-none" />
      </motion.div>

      {/* Main Awwwards Editorial Content Container */}
      <div className="max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-16 pt-8 sm:pt-12 lg:pt-14 pb-6 flex-1 flex flex-col justify-center relative z-10">
        <div className="max-w-4xl space-y-3">
          {/* 1. Editorial Top Code Tags: Pushed up at t = 500ms */}
          <motion.div
            initial={false}
            animate={seaWaveAnimate(-35, -2.0, 65)}
            transition={seaWaveTransition(0.50, 1.1)}
            className="space-y-0.5"
          >
            <span className="text-slate-600 dark:text-slate-500 font-mono text-xs select-none block">
              &lt;html&gt;
            </span>
            <span className="text-slate-600 dark:text-slate-500 font-mono text-xs select-none block pl-3 rtl:pl-0 rtl:pr-3">
              &lt;body&gt;
            </span>
          </motion.div>

          {/* Headline Container with <h1> framing tags */}
          <div className="pt-1 pl-3 rtl:pl-0 rtl:pr-3">
            {/* Opening <h1> Tag: Pushed up at t = 700ms */}
            <motion.span
              initial={false}
              animate={seaWaveAnimate(-35, -2.5, 60)}
              transition={seaWaveTransition(0.70, 1.15)}
              className="text-slate-600 dark:text-slate-500 font-mono text-xs sm:text-sm select-none block mb-1.5"
            >
              &lt;h1&gt;
            </motion.span>

            {/* Massive Awwwards Stacked Headline: Extreme Sea Wave Buoyant Surge */}
            <motion.h1
              initial={false}
              animate={seaWaveAnimate(-55, -2.5, 80)}
              transition={seaWaveTransition(1.10, 1.40)}
              className={`font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.02] select-none origin-bottom-left rtl:origin-bottom-right ${
                isRTL
                  ? "text-3xl sm:text-4xl lg:text-5xl xl:text-6xl"
                  : "text-4xl sm:text-6xl lg:text-7xl xl:text-8xl"
              }`}
            >
              {/* Line 1: Greeting - Surges up at t = 1100ms */}
              <motion.span
                initial={false}
                animate={seaWaveAnimate(-15, -1.5, 20)}
                transition={seaWaveTransition(1.10, 1.25)}
                className="block origin-bottom-left rtl:origin-bottom-right"
              >
                {t.hero.editorialGreeting}
              </motion.span>

              {/* Line 2: Name with Stylized Glowing 'N' - Surges up at t = 1350ms */}
              <motion.span
                initial={false}
                animate={seaWaveAnimate(-15, 1.5, 20)}
                transition={seaWaveTransition(1.35, 1.25)}
                className="block origin-bottom-left rtl:origin-bottom-right"
              >
                {t.hero.editorialNamePrefix}{" "}
                <span className="inline-block relative">
                  <span className="text-[#39FF14] drop-shadow-[0_0_25px_rgba(57,255,20,0.8)] font-black">
                    N
                  </span>
                  <span className="text-slate-950 dark:text-white">ick</span>
                </span>
                {isRTL ? "،" : ","}
              </motion.span>

              {/* Line 3: Role - Surges up at t = 1600ms */}
              <motion.span
                initial={false}
                animate={seaWaveAnimate(-15, -1.0, 20)}
                transition={seaWaveTransition(1.60, 1.25)}
                className="block text-slate-800 dark:text-slate-200 origin-bottom-left rtl:origin-bottom-right"
              >
                {t.hero.editorialRole}
              </motion.span>
            </motion.h1>

            {/* Closing </h1> Tag: Surges up at t = 1850ms */}
            <motion.span
              initial={false}
              animate={seaWaveAnimate(-30, 2.0, 50)}
              transition={seaWaveTransition(1.85, 1.15)}
              className="text-slate-600 dark:text-slate-500 font-mono text-xs sm:text-sm select-none block mt-1.5"
            >
              &lt;/h1&gt;
            </motion.span>
          </div>

          {/* 2. Editorial Subtitle with <p> framing tags: Surges up at t = 2150ms */}
          <motion.div
            initial={false}
            animate={seaWaveAnimate(-45, -2.0, 70)}
            transition={seaWaveTransition(2.15, 1.30)}
            className="pl-3 rtl:pl-0 rtl:pr-3 pt-1 origin-bottom-left rtl:origin-bottom-right"
          >
            <span className="text-slate-600 dark:text-slate-500 font-mono text-xs select-none block opacity-70">
              &lt;p&gt;
            </span>
            <p className="text-xs sm:text-sm md:text-base font-mono text-slate-700 dark:text-slate-400 pl-4 rtl:pl-0 rtl:pr-4 py-0.5 tracking-wider font-semibold">
              {t.hero.editorialSubtitle}
            </p>
            <span className="text-slate-600 dark:text-slate-500 font-mono text-xs select-none block opacity-70">
              &lt;/p&gt;
            </span>
          </motion.div>

          {/* 3. Tactical CTA Button: Surges up at t = 2650ms */}
          <motion.div
            initial={false}
            animate={seaWaveAnimate(-50, 2.5, 75)}
            transition={seaWaveTransition(2.65, 1.35)}
            className="pl-3 rtl:pl-0 rtl:pr-3 pt-3 origin-bottom-left rtl:origin-bottom-right"
          >
            <a
              href="#skills"
              className="inline-flex items-center space-x-3 rtl:space-x-reverse px-8 py-3.5 border-2 border-[#05070A] dark:border-[#39FF14] bg-[#05070A] dark:bg-transparent text-white dark:text-[#39FF14] hover:bg-slate-900 hover:text-[#39FF14] dark:hover:bg-[#39FF14] dark:hover:text-black font-mono text-xs sm:text-sm tracking-widest uppercase font-bold transition-all duration-300 shadow-md dark:shadow-[0_0_20px_rgba(57,255,20,0.2)] hover:shadow-xl dark:hover:shadow-[0_0_35px_rgba(57,255,20,0.65)] hover:scale-105 active:scale-95 group"
            >
              <span>{t.hero.editorialBtn}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* 4. Bottom Scroll Down Bar: Surges up at t = 3900ms */}
      <motion.div
        initial={false}
        animate={seaWaveAnimate(-25, 0, 50)}
        transition={seaWaveTransition(3.90, 1.1)}
        className="w-full px-6 sm:px-10 lg:px-16 pb-6 flex items-center justify-between z-10 text-slate-500 text-xs font-mono select-none"
      >
        <a
          href="#skills"
          className="inline-flex items-center space-x-2 rtl:space-x-reverse text-slate-500 hover:text-[#39FF14] transition-colors"
        >
          <span className="tracking-widest uppercase text-[11px]">scroll down</span>
          <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
        </a>

        {/* Ambient coordinate HUD */}
        <span className="hidden sm:inline-block text-[10px] tracking-widest text-slate-600 dark:text-slate-600">
          NICK.DEV // LATENCY &lt;15MS // 60FPS
        </span>
      </motion.div>
    </section>
  );
}
