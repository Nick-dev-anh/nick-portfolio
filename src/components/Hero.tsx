"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Check, ArrowRight, Github, Linkedin, ShieldCheck, Terminal } from "lucide-react";
import { profileData } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";

export interface HeroProps {
  isLoading?: boolean;
}

export function Hero({ isLoading = false }: HeroProps) {
  const [copied, setCopied] = useState(false);
  const [imgError, setImgError] = useState(false);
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

  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden">
      {/* Subtle ambient central glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[400px] bg-lime/10 blur-[150px] pointer-events-none rounded-full" />

      {/* Floating Copy Feedback Toast Notification */}
      {copied && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center space-x-3 rtl:space-x-reverse px-4 py-3 rounded-xl bg-slate-950 text-white border border-lime shadow-lime-md backdrop-blur-md animate-in fade-in slide-in-from-bottom-3 duration-200"
        >
          <div className="w-7 h-7 rounded-lg bg-lime/20 border border-lime flex items-center justify-center text-lime">
            <Check className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-mono font-bold text-white">
              {t.hero.copiedText}
            </div>
            <div className="text-[11px] font-mono text-lime font-bold">
              {profileData.email}
            </div>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Open Spatial Command Screen (Unboxed, full canvas interactivity) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Typography, Narrative & Actions (7 cols on desktop) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={false}
              animate={{
                opacity: isLoading ? 0 : 1,
                y: isLoading ? 28 : 0,
              }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              {/* Tactical Handle Pill & Status Badge */}
              <div className="flex flex-wrap items-center gap-3">
                <span
                  dir="ltr"
                  className="font-mono text-xs px-3.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-slate-300 border border-slate-800 shadow-sm"
                >
                  {t.hero.handle}
                </span>
                <span className="inline-flex items-center space-x-1.5 rtl:space-x-reverse text-xs font-mono text-lime px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-lime/30 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse shadow-[0_0_8px_#39FF14]" />
                  <span>{t.hero.badge}</span>
                </span>
              </div>

              {/* Authoritative Main Headline */}
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.12]">
                {t.hero.greeting}{" "}
                <span className="text-gradient-lime font-black">
                  {t.hero.name}
                </span>
                {t.hero.suffix ? ` ${t.hero.suffix}` : ""}.
              </h1>
              
              {/* Engineering Domains Tagline */}
              <p className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-light leading-snug">
                {t.hero.title}
              </p>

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

          {/* Right Column: Floating Tactical Cyber Avatar Medallion (5 cols on desktop) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <motion.div
              initial={false}
              animate={{
                opacity: isLoading ? 0 : 1,
                scale: isLoading ? 0.92 : 1,
                y: isLoading ? 28 : 0,
              }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center justify-center text-center"
            >
              {/* Floating Avatar Medallion with Ambient Breathing Halo */}
              <div className="relative mb-6">
                <div className="absolute -inset-6 bg-lime/20 rounded-full blur-2xl pointer-events-none animate-ambient-breathe" />

                <div
                  id="hero-avatar-target"
                  className="w-44 h-44 sm:w-52 sm:h-52 rounded-3xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl relative backdrop-blur-md"
                >
                  <div className="w-full h-full relative">
                    {!imgError ? (
                      <Image
                        src="/assets/avatar_cyber.png"
                        alt="Nick - AI & Systems Engineer"
                        fill
                        sizes="(max-width: 640px) 176px, 208px"
                        priority
                        onError={() => setImgError(true)}
                        className="object-contain p-3 drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]"
                      />
                    ) : (
                      <div className="w-full h-full bg-slate-950 flex flex-col items-center justify-center p-3">
                        <Terminal className="w-10 h-10 text-lime mb-2" />
                        <span className="font-mono text-xs font-bold text-white tracking-widest">
                          NICK.DEV
                        </span>
                      </div>
                    )}

                    {/* Cyber Corner HUD Tick Accents */}
                    <div className="absolute top-2 left-2 w-2.5 h-2.5 border-t-2 border-l-2 border-lime/70 pointer-events-none" />
                    <div className="absolute top-2 right-2 w-2.5 h-2.5 border-t-2 border-r-2 border-lime/70 pointer-events-none" />
                    <div className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b-2 border-l-2 border-lime/70 pointer-events-none" />
                    <div className="absolute bottom-2 right-2 w-2.5 h-2.5 border-b-2 border-r-2 border-lime/70 pointer-events-none" />

                    {/* Instant Compositor Laser Scanner Sweep */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <div className="w-full animate-cyber-scan">
                        <div className="w-full h-[1.5px] bg-gradient-to-r from-transparent via-[#39FF14] to-transparent shadow-[0_0_8px_#39FF14]" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Active Status Radar Pill */}
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-slate-950/95 border border-lime shadow-[0_0_12px_rgba(57,255,20,0.45)] flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-lime select-none backdrop-blur-md">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-radar-ping absolute inline-flex h-full w-full rounded-full bg-lime opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-lime" />
                  </span>
                  <span className="font-bold tracking-wider">{t.nav.active}</span>
                </div>
              </div>

              {/* Floating Name & Status Title */}
              <div className="space-y-1 mb-3">
                <h2 className="text-xl font-bold text-slate-950 dark:text-white tracking-tight">
                  {t.hero.name}
                </h2>
                <p className="text-xs font-mono text-slate-700 dark:text-slate-dim font-semibold">
                  CS Graduate • AI Systems
                </p>
              </div>

              {/* Sleek Low-Profile Status Pill */}
              <div className="w-full max-w-xs p-3.5 rounded-xl bg-slate-950/75 text-white border border-slate-800/80 backdrop-blur-md text-left rtl:text-right shadow-sm">
                <div className="flex items-center space-x-2 rtl:space-x-reverse text-xs font-semibold text-lime mb-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-lime" />
                  <span>{t.hero.statusTitle}</span>
                </div>
                <p className="text-xs text-slate-300 dark:text-slate-muted leading-relaxed font-normal">
                  {t.hero.statusDesc}
                </p>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
