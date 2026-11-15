"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Check, ArrowRight, Github, Linkedin, ShieldCheck, Terminal } from "lucide-react";
import { profileData } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";
import { CardTilt } from "@/components/animation/CardTilt";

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
    <section className="relative pt-8 pb-16 md:pt-14 md:pb-24 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-lime/10 blur-[140px] pointer-events-none rounded-full" />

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

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Main Bento Hero Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Bento Cell 1: Primary Profile & Bio (8 cols on desktop) */}
          <div className="lg:col-span-8">
            <motion.div
              initial={false}
              animate={{
                opacity: isLoading ? 0 : 1,
                y: isLoading ? 24 : 0,
              }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <CardTilt maxTilt={3.5} className="h-full">
                <div className="h-full bg-[#c4cfda] dark:bg-obsidian-surface border border-slate-500/50 dark:border-obsidian-border rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group hover:border-slate-600 dark:hover:border-obsidian-highlight transition-all shadow-lg shadow-slate-600/15 dark:shadow-none">
                  {/* Subtle top lime glow line */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-lime/50 to-transparent opacity-80" />

                  <div>
                    {/* Header pill & handle */}
                    <div className="flex flex-wrap items-center gap-3 mb-6">
                      <span dir="ltr" className="font-mono text-xs px-3 py-1 rounded-full bg-slate-950 text-slate-200 border border-slate-800 shadow-sm">
                        {t.hero.handle}
                      </span>
                      <span className="inline-flex items-center space-x-1.5 rtl:space-x-reverse text-xs font-mono text-lime px-2.5 py-0.5 rounded-full bg-slate-950 border border-slate-800 shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse"></span>
                        <span>{t.hero.badge}</span>
                      </span>
                    </div>

                    {/* Title & Headline */}
                    <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-950 dark:text-white mb-4">
                      {t.hero.greeting}{" "}
                      <span className="inline-block px-2.5 py-0.5 rounded-xl bg-slate-950 text-lime border border-slate-800 shadow-sm font-black mx-0.5 align-baseline dark:bg-transparent dark:border-transparent dark:p-0 dark:m-0 dark:shadow-none">
                        {t.hero.name}
                      </span>
                      {t.hero.suffix ? ` ${t.hero.suffix}` : ""}.
                    </h1>
                    
                    <p className="text-lg sm:text-xl font-bold text-slate-950 dark:text-slate-light mb-4 leading-relaxed">
                      {t.hero.title}
                    </p>

                    <p className="text-sm sm:text-base text-slate-800 dark:text-slate-muted leading-relaxed max-w-2xl mb-8 font-medium">
                      {t.hero.summary}
                    </p>
                  </div>

                  {/* Quick Action CTAs */}
                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-500/30 dark:border-obsidian-border/70">
                    <a
                      href="#projects"
                      className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 rtl:space-x-reverse px-5 py-2.5 rounded-xl bg-slate-950 hover:bg-black text-white hover:text-lime ring-1 ring-slate-800 dark:ring-0 dark:bg-lime dark:hover:bg-lime-vibrant dark:text-black font-semibold text-sm transition-all shadow-md hover:shadow-lg"
                    >
                      <span>{t.hero.exploreBtn}</span>
                      <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 rtl:space-x-reverse px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-black text-white hover:text-lime border border-slate-800 dark:bg-obsidian-card dark:hover:bg-obsidian-elevated dark:border-obsidian-border dark:text-slate-light text-sm font-semibold transition-all shadow-sm"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-lime" />
                          <span className="text-lime font-mono">{t.hero.copiedText}</span>
                        </>
                      ) : (
                        <>
                          <Mail className="w-4 h-4 text-slate-400 dark:text-slate-dim" />
                          <span>{t.hero.copyEmailBtn}</span>
                        </>
                      )}
                    </button>

                    <div className="flex items-center space-x-2 rtl:space-x-reverse pl-2 rtl:pl-0 rtl:pr-2">
                      <a
                        href={profileData.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-xl bg-slate-950 hover:bg-black text-white hover:text-lime border border-slate-800 dark:bg-obsidian-card dark:hover:bg-obsidian-elevated dark:border-obsidian-border dark:text-slate-muted dark:hover:text-white transition-all shadow-sm"
                        aria-label="GitHub Profile"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                      <a
                        href={profileData.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-xl bg-slate-950 hover:bg-black text-white hover:text-[#0A66C2] border border-slate-800 dark:bg-obsidian-card dark:hover:bg-obsidian-elevated dark:border-obsidian-border dark:text-slate-muted dark:hover:text-[#0A66C2] transition-all shadow-sm"
                        aria-label="LinkedIn Profile"
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </CardTilt>
            </motion.div>
          </div>

          {/* Bento Cell 2: Avatar & Real-Time Status Radar (4 cols on desktop) */}
          <div className="lg:col-span-4">
            <motion.div
              initial={false}
              animate={{
                opacity: isLoading ? 0 : 1,
                y: isLoading ? 24 : 0,
              }}
              transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <CardTilt maxTilt={4} className="h-full">
                <div className="h-full bg-[#c4cfda] dark:bg-obsidian-surface border border-slate-500/50 dark:border-obsidian-border rounded-2xl p-6 flex flex-col items-center justify-center text-center relative overflow-hidden group hover:border-slate-600 dark:hover:border-obsidian-highlight transition-all shadow-lg shadow-slate-600/15 dark:shadow-none">
                {/* Visual avatar with glowing ring */}
                <div className="relative mb-5">
                  <div
                    id="hero-avatar-target"
                    className="w-32 h-32 sm:w-36 sm:h-36 rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-lime-md relative"
                  >
                    <div className="w-full h-full">
                      {!imgError ? (
                        <Image
                          src="/assets/avatar_cyber.png"
                          alt="Nick - AI & Systems Engineer"
                          width={144}
                          height={144}
                          priority
                          onError={() => setImgError(true)}
                          className="object-contain p-2 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] w-full h-full"
                        />
                      ) : (
                        <div className="w-full h-full bg-slate-950 flex flex-col items-center justify-center relative p-3">
                          <Terminal className="w-8 h-8 text-lime mb-1" />
                          <span className="font-mono text-xs font-bold text-white tracking-widest">
                            NICK.DEV
                          </span>
                        </div>
                      )}

                      {/* Cyber Corner HUD Tick Accents */}
                      <div className="absolute top-1.5 left-1.5 w-2 h-2 border-t-2 border-l-2 border-lime/60 pointer-events-none" />
                      <div className="absolute top-1.5 right-1.5 w-2 h-2 border-t-2 border-r-2 border-lime/60 pointer-events-none" />
                      <div className="absolute bottom-1.5 left-1.5 w-2 h-2 border-b-2 border-l-2 border-lime/60 pointer-events-none" />
                      <div className="absolute bottom-1.5 right-1.5 w-2 h-2 border-b-2 border-r-2 border-lime/60 pointer-events-none" />
                    </div>
                  </div>

                  {/* Status indicator on avatar */}
                  <motion.div
                    initial={false}
                    animate={{
                      opacity: isLoading ? 0 : 1,
                      scale: isLoading ? 0.7 : 1,
                    }}
                    transition={{ duration: 0.4, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute -bottom-2 -right-2 rtl:-right-auto rtl:-left-2 px-2.5 py-1 rounded-full bg-slate-950 border border-lime shadow-lg flex items-center space-x-1.5 rtl:space-x-reverse text-[11px] font-mono text-lime select-none"
                  >
                    <span className="w-2 h-2 rounded-full bg-lime animate-pulse"></span>
                    <span>{t.nav.active}</span>
                  </motion.div>
                </div>

                <motion.div
                  initial={false}
                  animate={{
                    opacity: isLoading ? 0 : 1,
                    y: isLoading ? 12 : 0,
                  }}
                  transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h2 className="text-xl font-bold text-slate-950 dark:text-white mb-1">{t.hero.name}</h2>
                  <p className="text-xs font-mono text-slate-800 dark:text-slate-dim mb-3 font-semibold">CS Graduate • AI Systems</p>
                </motion.div>

                {/* Availability Radar Card */}
                <motion.div
                  initial={false}
                  animate={{
                    opacity: isLoading ? 0 : 1,
                    y: isLoading ? 16 : 0,
                  }}
                  transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full mt-2 p-3.5 rounded-xl bg-slate-950 text-white border border-slate-800 text-left rtl:text-right shadow-sm"
                >
                  <div className="flex items-center space-x-2 rtl:space-x-reverse text-xs font-semibold text-lime mb-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-lime" />
                    <span>{t.hero.statusTitle}</span>
                  </div>
                  <p className="text-xs text-slate-300 dark:text-slate-muted leading-relaxed">
                    {t.hero.statusDesc}
                  </p>
                </motion.div>
              </div>
            </CardTilt>
          </motion.div>
        </div>

        </div>

      </div>
    </section>
  );
}
