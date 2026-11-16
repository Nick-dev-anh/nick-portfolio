"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Check, ArrowRight, Github, Linkedin, ChevronDown, Sparkles } from "lucide-react";
import { profileData } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";

export interface HeroProps {
  isLoading?: boolean;
}

export function Hero({ isLoading = false }: HeroProps) {
  const [copied, setCopied] = useState(false);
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
    <section className="relative w-full min-h-[calc(100vh-70px)] flex flex-col justify-between overflow-hidden">
      {/* Centered Spacious Command Hero Container */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-12 flex-1 flex flex-col justify-center">
        <motion.div
          initial={false}
          animate={{
            opacity: isLoading ? 0 : 1,
            y: isLoading ? 28 : 0,
          }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6 sm:space-y-8"
        >
          {/* Tactical Handle Pill & Status Badge */}
          <div className="flex flex-wrap items-center gap-3">
            <span
              dir="ltr"
              className="font-mono text-xs px-3.5 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md text-slate-300 border border-slate-800 shadow-sm"
            >
              {t.hero.handle}
            </span>
            <span className="inline-flex items-center space-x-1.5 rtl:space-x-reverse text-xs font-mono text-lime px-3.5 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-lime/30 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse shadow-[0_0_8px_#39FF14]" />
              <span>{t.hero.badge}</span>
            </span>
          </div>

          {/* Authoritative Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.08]">
            {t.hero.greeting}{" "}
            <span className="text-gradient-lime font-black">
              {t.hero.name}
            </span>
            {t.hero.suffix ? ` ${t.hero.suffix}` : ""}.
          </h1>

          {/* Engineering Domains Tagline */}
          <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 dark:text-slate-light leading-snug max-w-3xl">
            {t.hero.title}
          </p>

          {/* Bio Narrative */}
          <p className="text-base sm:text-lg text-slate-800 dark:text-slate-muted leading-relaxed max-w-3xl font-normal">
            {t.hero.summary}
          </p>

          {/* Quick Action CTAs & Socials */}
          <div className="flex flex-wrap items-center gap-3 pt-3">
            <a
              href="#vision-lab"
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 rtl:space-x-reverse px-7 py-3.5 rounded-xl bg-lime hover:bg-lime-vibrant text-black font-bold text-sm transition-all shadow-[0_0_20px_rgba(57,255,20,0.35)] hover:shadow-[0_0_30px_rgba(57,255,20,0.55)] hover:scale-105 active:scale-95"
            >
              <span>{t.hero.exploreBtn}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 rtl:space-x-reverse px-6 py-3.5 rounded-xl bg-slate-950/85 hover:bg-slate-900 text-white hover:text-lime border border-slate-800 backdrop-blur-md text-sm font-semibold transition-all shadow-sm hover:border-lime/40"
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
                className="p-3.5 rounded-xl bg-slate-950/85 hover:bg-slate-900 text-white hover:text-lime border border-slate-800 backdrop-blur-md transition-all shadow-sm hover:border-lime/40"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl bg-slate-950/85 hover:bg-slate-900 text-white hover:text-[#0A66C2] border border-slate-800 backdrop-blur-md transition-all shadow-sm hover:border-[#0A66C2]/40"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Subtle Scroll Down Indicator at Bottom of Hero */}
      <div className="w-full pb-6 flex justify-center items-center select-none pointer-events-none">
        <a
          href="#vision-lab"
          className="pointer-events-auto inline-flex flex-col items-center space-y-1 text-slate-500 hover:text-lime transition-colors font-mono text-xs"
        >
          <span className="tracking-widest uppercase text-[11px]">Explore Architecture</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
