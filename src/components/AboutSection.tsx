"use client";

import React from "react";
import { Terminal, Shield, Zap } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CardTilt } from "@/components/animation/CardTilt";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/animation/Reveal";

export function AboutSection() {
  const { t } = useLanguage();

  const principles = [
    {
      title: t.about.principles.p1Title,
      description: t.about.principles.p1Desc,
      icon: <Shield className="w-5 h-5 text-lime" />,
    },
    {
      title: t.about.principles.p2Title,
      description: t.about.principles.p2Desc,
      icon: <Terminal className="w-5 h-5 text-lime" />,
    },
    {
      title: t.about.principles.p3Title,
      description: t.about.principles.p3Desc,
      icon: <Zap className="w-5 h-5 text-lime" />,
    },
  ];

  return (
    <section id="about" className="py-16 md:py-24 border-t border-slate-500/40 dark:border-obsidian-border/70 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <Reveal direction="up" className="mb-12">
          <div className="inline-flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-lime px-3 py-1 rounded-full bg-slate-950 dark:bg-lime/10 border border-slate-800 dark:border-lime/20 mb-3 select-none shadow-sm">
            <span>{t.about.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
            {t.about.heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-800 dark:text-slate-muted mt-2 max-w-2xl font-medium">
            {t.about.subheading}
          </p>
        </Reveal>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Narrative Bio (7 cols) */}
          <div className="lg:col-span-7">
            <Reveal direction="up" delay={0.05}>
              <CardTilt maxTilt={2.5}>
                <div className="space-y-4 text-sm sm:text-base text-slate-800 dark:text-slate-muted leading-relaxed bg-[#c4cfda] dark:bg-obsidian-surface border border-slate-500/50 dark:border-obsidian-border rounded-2xl p-6 sm:p-8 shadow-lg shadow-slate-600/15 dark:shadow-none font-medium">
                  <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-4">
                    {t.about.mainTitle}
                  </h3>
                  <p className="leading-relaxed">
                    {t.about.para1}
                  </p>
                  <p className="leading-relaxed">
                    {t.about.para2}
                  </p>
                  <p className="leading-relaxed">
                    {t.about.para3}
                  </p>

                  <div className="pt-4 border-t border-slate-500/30 dark:border-obsidian-border flex items-center justify-between text-xs font-mono text-slate-700 dark:text-slate-dim">
                    <span>{t.about.locationLabel}</span>
                    <span className="text-emerald-700 dark:text-lime font-bold">{t.about.degreeLabel}</span>
                  </div>
                </div>
              </CardTilt>
            </Reveal>
          </div>

          {/* Right Column: 3 Core Principles (5 cols) */}
          <StaggerContainer staggerDelay={0.12} className="lg:col-span-5 space-y-4">
            {principles.map((p, idx) => (
              <StaggerItem key={idx}>
                <CardTilt maxTilt={3}>
                  <div className="bg-[#c4cfda] dark:bg-obsidian-surface border border-slate-500/50 dark:border-obsidian-border rounded-2xl p-5 hover:border-slate-600 dark:hover:border-obsidian-highlight transition-all shadow-md shadow-slate-600/15 dark:shadow-none">
                    <div className="flex items-center space-x-3 rtl:space-x-reverse mb-2">
                      <div className="w-8 h-8 rounded-lg bg-slate-950 text-lime border border-slate-800 flex items-center justify-center shrink-0 shadow-sm">
                        {p.icon}
                      </div>
                      <h4 className="text-sm font-bold text-slate-950 dark:text-white">
                        {p.title}
                      </h4>
                    </div>
                    <p className="text-xs text-slate-800 dark:text-slate-muted leading-relaxed pl-11 rtl:pl-0 rtl:pr-11 font-medium">
                      {p.description}
                    </p>
                  </div>
                </CardTilt>
              </StaggerItem>
            ))}
          </StaggerContainer>

        </div>

      </div>
    </section>
  );
}
