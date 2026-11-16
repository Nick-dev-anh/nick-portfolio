"use client";

import React from "react";
import { Terminal, Cpu, Zap, Eye, CheckCircle2, Layers, Activity } from "lucide-react";
import VisionStreamHUD from "@/components/VisionStreamHUD";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/animation/Reveal";

export function VisionStreamLab() {
  const { t, isRTL } = useLanguage();

  return (
    <section id="vision-lab" className="py-20 sm:py-28 border-t border-slate-500/40 dark:border-obsidian-border/70 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <Reveal direction="up" className="mb-12">
          <div className="inline-flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-lime px-3 py-1 rounded-full bg-slate-950 border border-slate-800 dark:bg-lime/10 dark:border-lime/20 mb-3 select-none shadow-sm">
            <Eye className="w-3.5 h-3.5" />
            <span>{t.visionLab.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 dark:text-white tracking-tight">
            {t.visionLab.heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-800 dark:text-slate-muted mt-2 max-w-2xl font-medium">
            {t.visionLab.subheading}
          </p>
        </Reveal>

        {/* 2-Column Command Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Architectural Deep-Dive & SLA Highlights (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Feature Card 1: Edge Inference */}
            <div className="p-5 rounded-2xl bg-[#c4cfda]/70 dark:bg-obsidian-surface border border-slate-500/40 dark:border-obsidian-border transition-all hover:border-lime/40 shadow-sm">
              <div className="flex items-center space-x-2.5 rtl:space-x-reverse text-sm font-bold text-slate-950 dark:text-white mb-2">
                <span className="p-1.5 rounded-lg bg-lime/10 text-lime">
                  <Zap className="w-4 h-4 text-lime" />
                </span>
                <span>{t.visionLab.card1Title}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-muted leading-relaxed">
                {t.visionLab.card1Desc}
              </p>
            </div>

            {/* Feature Card 2: 3 Inspection Modes */}
            <div className="p-5 rounded-2xl bg-[#c4cfda]/70 dark:bg-obsidian-surface border border-slate-500/40 dark:border-obsidian-border transition-all hover:border-lime/40 shadow-sm">
              <div className="flex items-center space-x-2.5 rtl:space-x-reverse text-sm font-bold text-slate-950 dark:text-white mb-2">
                <span className="p-1.5 rounded-lg bg-cyan-400/10 text-cyan-400">
                  <Layers className="w-4 h-4 text-cyan-400" />
                </span>
                <span>{t.visionLab.card2Title}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-muted leading-relaxed">
                {t.visionLab.card2Desc}
              </p>
            </div>

            {/* Feature Card 3: Real-Time Telemetry & Crosshair Tracking */}
            <div className="p-5 rounded-2xl bg-[#c4cfda]/70 dark:bg-obsidian-surface border border-slate-500/40 dark:border-obsidian-border transition-all hover:border-lime/40 shadow-sm">
              <div className="flex items-center space-x-2.5 rtl:space-x-reverse text-sm font-bold text-slate-950 dark:text-white mb-2">
                <span className="p-1.5 rounded-lg bg-emerald-400/10 text-emerald-400">
                  <Cpu className="w-4 h-4 text-emerald-400" />
                </span>
                <span>{t.visionLab.card3Title}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-muted leading-relaxed">
                {t.visionLab.card3Desc}
              </p>
            </div>

          </div>

          {/* Right Column: Live Interactive VisionStream HUD Simulator (7 cols) */}
          <div className="lg:col-span-7 flex justify-center w-full">
            <VisionStreamHUD />
          </div>

        </div>

      </div>
    </section>
  );
}
