"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Mail,
  Check,
  ArrowRight,
  Github,
  Linkedin,
  Eye,
  Server,
  Activity,
  Zap,
  Crosshair,
  Sparkles,
} from "lucide-react";
import { profileData } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";
import { CardTilt } from "@/components/animation/CardTilt";

export interface HeroProps {
  isLoading?: boolean;
}

export function Hero({ isLoading = false }: HeroProps) {
  const [copied, setCopied] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [reticlePos, setReticlePos] = useState({ x: 50, y: 50 });
  const [isHoveringViewfinder, setIsHoveringViewfinder] = useState(false);
  const viewfinderRef = useRef<HTMLDivElement | null>(null);

  const { t, isRTL } = useLanguage();

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(profileData.email);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = profileData.email;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        textArea.remove();
      }
    } catch {
      // Fallback
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleViewfinderMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!viewfinderRef.current) return;
    const rect = viewfinderRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setReticlePos({ x, y });
  };

  return (
    <section className="relative pt-10 pb-16 md:pt-16 md:pb-24 overflow-hidden">
      {/* Subtle ambient central glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-lime/10 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Command & Narrative Bio (7 cols on desktop) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={false}
              animate={{
                opacity: isLoading ? 0 : 1,
                y: isLoading ? 24 : 0,
              }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              {/* Tactical Badge & Identifier */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs text-lime bg-slate-950/90 dark:bg-lime/10 px-3 py-1 rounded-full border border-slate-800 dark:border-lime/30 tracking-wider shadow-sm">
                  {t.hero.handle}
                </span>
                <span className="inline-flex items-center space-x-1.5 rtl:space-x-reverse font-mono text-xs text-slate-400 bg-slate-950/60 dark:bg-slate-900/60 px-3 py-1 rounded-full border border-slate-800">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{t.hero.badge}</span>
                </span>
              </div>

              {/* Dominant Headline */}
              <div className="space-y-2">
                <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-950 dark:text-white leading-[1.08]">
                  <span>{t.hero.greeting} </span>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime via-emerald-400 to-lime drop-shadow-[0_0_25px_rgba(57,255,20,0.3)]">
                    {t.hero.name}
                  </span>
                  {t.hero.suffix && <span> {t.hero.suffix}</span>}
                </h1>

                {/* Subtitle / Engineering Domains */}
                <p className="text-sm sm:text-base font-mono font-semibold text-lime dark:text-lime tracking-wide">
                  {t.hero.title}
                </p>
              </div>

              {/* Bio Narrative */}
              <p className="text-base sm:text-lg text-slate-800 dark:text-slate-muted leading-relaxed max-w-2xl font-normal">
                {t.hero.summary}
              </p>

              {/* Quick Action CTAs & Socials */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#projects"
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 rtl:space-x-reverse px-6 py-3 rounded-xl bg-lime hover:bg-lime-vibrant text-black font-bold text-sm transition-all shadow-[0_0_20px_rgba(57,255,20,0.35)] hover:shadow-[0_0_30px_rgba(57,255,20,0.55)] hover:scale-105 active:scale-95"
                >
                  <span>{t.hero.exploreBtn}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 rtl:space-x-reverse px-5 py-3 rounded-xl bg-slate-950/85 hover:bg-slate-900 text-white hover:text-lime border border-slate-800 backdrop-blur-md text-sm font-semibold transition-all shadow-sm hover:border-lime/40"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-lime" />
                      <span className="text-lime font-mono">{t.hero.copiedText}</span>
                    </>
                  ) : (
                    <>
                      <Mail className="w-4 h-4 text-slate-400" />
                      <span>{t.hero.copyEmailBtn}</span>
                    </>
                  )}
                </button>

                <div className="flex items-center space-x-2 rtl:space-x-reverse pl-1 rtl:pl-0 rtl:pr-1">
                  <a
                    href={profileData.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-slate-950/85 hover:bg-slate-900 text-white hover:text-lime border border-slate-800 backdrop-blur-md transition-all shadow-sm hover:border-lime/40"
                    aria-label="GitHub Profile"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={profileData.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-slate-950/85 hover:bg-slate-900 text-white hover:text-[#0A66C2] border border-slate-800 backdrop-blur-md transition-all shadow-sm hover:border-[#0A66C2]/40"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Holographic AI & Computer Vision Core + Orbiting Telemetry Nodes (5 cols on desktop) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <motion.div
              initial={false}
              animate={{
                opacity: isLoading ? 0 : 1,
                scale: isLoading ? 0.94 : 1,
                y: isLoading ? 28 : 0,
              }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-lg space-y-4"
            >
              {/* Tactical Computer Vision Viewfinder HUD */}
              <div
                ref={viewfinderRef}
                onMouseMove={handleViewfinderMouseMove}
                onMouseEnter={() => setIsHoveringViewfinder(true)}
                onMouseLeave={() => setIsHoveringViewfinder(false)}
                className="group relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden border border-slate-800/90 bg-slate-950 shadow-[0_12px_40px_rgba(0,0,0,0.85)] cursor-crosshair select-none"
              >
                {/* Real-time Computer Vision Visual Asset */}
                {!imgError ? (
                  <Image
                    src="/assets/computer_vision_hero.png"
                    alt="Real-time Computer Vision & Autonomous AI HUD"
                    fill
                    priority
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 480px"
                    onError={() => setImgError(true)}
                    className="object-cover object-center filter brightness-[0.92] group-hover:brightness-100 transition-all duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full bg-[#05070A] flex flex-col items-center justify-center p-6 text-center">
                    <Crosshair className="w-12 h-12 text-lime mb-2 animate-pulse" />
                    <span className="font-mono text-xs font-bold text-white tracking-widest">
                      NICK.DEV // SPATIAL-AI
                    </span>
                  </div>
                )}

                {/* Subtle dark vignette gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/60 pointer-events-none" />

                {/* Laser scan line sweep */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <div className="w-full animate-cyber-scan">
                    <div className="w-full h-[1.5px] bg-gradient-to-r from-transparent via-[#39FF14] to-transparent shadow-[0_0_12px_#39FF14]" />
                  </div>
                </div>

                {/* Tactical HUD Corner Brackets */}
                <div className="absolute top-2.5 left-2.5 w-3.5 h-3.5 border-t-2 border-l-2 border-lime pointer-events-none drop-shadow-[0_0_6px_rgba(57,255,20,0.8)]" />
                <div className="absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t-2 border-r-2 border-lime pointer-events-none drop-shadow-[0_0_6px_rgba(57,255,20,0.8)]" />
                <div className="absolute bottom-2.5 left-2.5 w-3.5 h-3.5 border-b-2 border-l-2 border-lime pointer-events-none drop-shadow-[0_0_6px_rgba(57,255,20,0.8)]" />
                <div className="absolute bottom-2.5 right-2.5 w-3.5 h-3.5 border-b-2 border-r-2 border-lime pointer-events-none drop-shadow-[0_0_6px_rgba(57,255,20,0.8)]" />

                {/* Top Viewfinder Telemetry Header */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono pointer-events-none">
                  <div className="inline-flex items-center space-x-1.5 rtl:space-x-reverse px-2.5 py-1 rounded-md bg-slate-950/85 border border-lime/40 text-lime backdrop-blur-md">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-lime" />
                    </span>
                    <span className="font-bold tracking-wider">{t.hero.telemetry.coreBadge}</span>
                  </div>

                  <div className="px-2 py-0.5 rounded-md bg-slate-950/80 border border-slate-800 text-slate-300 backdrop-blur-md text-[10px]">
                    LATENCY: 11.2ms
                  </div>
                </div>

                {/* Dynamic Cursor Target Reticle Tracking */}
                <div
                  className="absolute pointer-events-none transition-all duration-75 ease-out -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: `${reticlePos.x}%`,
                    top: `${reticlePos.y}%`,
                    opacity: isHoveringViewfinder ? 1 : 0.6,
                  }}
                >
                  <div className="relative w-12 h-12 flex items-center justify-center">
                    {/* Reticle ring */}
                    <div className="absolute inset-0 rounded-full border border-lime/60 animate-spin" style={{ animationDuration: "8s" }} />
                    <Crosshair className="w-6 h-6 text-lime drop-shadow-[0_0_8px_rgba(57,255,20,0.9)]" />
                    
                    {/* Target metadata chip */}
                    <div className="absolute left-8 top-0 whitespace-nowrap bg-slate-950/90 border border-lime/50 px-2 py-0.5 rounded text-[10px] font-mono text-lime backdrop-blur-md shadow-lg pointer-events-none">
                      [TENSOR_CORE: 0.994]
                    </div>
                  </div>
                </div>

                {/* Bottom Viewfinder Telemetry Bar */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] font-mono pointer-events-none">
                  <span className="text-slate-300 drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
                    MODE: REAL-TIME TRACKING
                  </span>
                  <span className="text-lime font-bold drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
                    120 FPS // STABLE
                  </span>
                </div>
              </div>

              {/* 3 Orbiting Dynamic Telemetry Nodes (Option C) */}
              <div className="grid grid-cols-1 gap-2.5 w-full">
                {/* Node 1: Computer Vision */}
                <CardTilt maxTilt={4} scale={1.015}>
                  <div className="group p-3 rounded-xl border border-slate-800/80 bg-slate-950/85 hover:bg-slate-900/90 hover:border-lime/50 transition-all duration-300 flex items-center justify-between backdrop-blur-md shadow-sm">
                    <div className="flex items-center space-x-3 rtl:space-x-reverse min-w-0">
                      <div className="p-2 rounded-lg bg-lime/10 border border-lime/30 text-lime shrink-0 group-hover:scale-110 transition-transform">
                        <Eye className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-white group-hover:text-lime transition-colors truncate">
                          {t.hero.telemetry.cvTitle}
                        </h4>
                        <p className="text-[11px] text-slate-400 truncate">
                          {t.hero.telemetry.cvDesc}
                        </p>
                      </div>
                    </div>
                    <div className="shrink-0 pl-2 rtl:pl-0 rtl:pr-2 text-right rtl:text-left">
                      <span className="inline-block px-2 py-0.5 rounded font-mono text-xs font-bold text-lime bg-lime/10 border border-lime/30">
                        {t.hero.telemetry.cvMetric}
                      </span>
                    </div>
                  </div>
                </CardTilt>

                {/* Node 2: Backend Architecture & Automation */}
                <CardTilt maxTilt={4} scale={1.015}>
                  <div className="group p-3 rounded-xl border border-slate-800/80 bg-slate-950/85 hover:bg-slate-900/90 hover:border-cyan-500/50 transition-all duration-300 flex items-center justify-between backdrop-blur-md shadow-sm">
                    <div className="flex items-center space-x-3 rtl:space-x-reverse min-w-0">
                      <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 shrink-0 group-hover:scale-110 transition-transform">
                        <Server className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-white group-hover:text-cyan-400 transition-colors truncate">
                          {t.hero.telemetry.backendTitle}
                        </h4>
                        <p className="text-[11px] text-slate-400 truncate">
                          {t.hero.telemetry.backendDesc}
                        </p>
                      </div>
                    </div>
                    <div className="shrink-0 pl-2 rtl:pl-0 rtl:pr-2 text-right rtl:text-left">
                      <span className="inline-block px-2 py-0.5 rounded font-mono text-xs font-bold text-cyan-400 bg-cyan-500/10 border border-cyan-500/30">
                        {t.hero.telemetry.backendMetric}
                      </span>
                    </div>
                  </div>
                </CardTilt>

                {/* Node 3: Production AI & FraudGuard */}
                <CardTilt maxTilt={4} scale={1.015}>
                  <div className="group p-3 rounded-xl border border-slate-800/80 bg-slate-950/85 hover:bg-slate-900/90 hover:border-emerald-500/50 transition-all duration-300 flex items-center justify-between backdrop-blur-md shadow-sm">
                    <div className="flex items-center space-x-3 rtl:space-x-reverse min-w-0">
                      <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shrink-0 group-hover:scale-110 transition-transform">
                        <Activity className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-white group-hover:text-emerald-400 transition-colors truncate">
                          {t.hero.telemetry.aiTitle}
                        </h4>
                        <p className="text-[11px] text-slate-400 truncate">
                          {t.hero.telemetry.aiDesc}
                        </p>
                      </div>
                    </div>
                    <div className="shrink-0 pl-2 rtl:pl-0 rtl:pr-2 text-right rtl:text-left">
                      <span className="inline-block px-2 py-0.5 rounded font-mono text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30">
                        {t.hero.telemetry.aiMetric}
                      </span>
                    </div>
                  </div>
                </CardTilt>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
