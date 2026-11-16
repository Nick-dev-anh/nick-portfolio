"use client";

import React from "react";
import { Zap, ShieldCheck, Cpu, Activity, Database, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function TelemetryTicker() {
  const { t, isRTL } = useLanguage();

  const metrics = [
    {
      icon: Zap,
      label: t.telemetryTicker.latency,
      highlight: "<15ms",
      color: "text-lime",
    },
    {
      icon: ShieldCheck,
      label: t.telemetryTicker.precision,
      highlight: "99.4%",
      color: "text-emerald-400",
    },
    {
      icon: Database,
      label: t.telemetryTicker.throughput,
      highlight: "50,000+ QPS",
      color: "text-cyan-400",
    },
    {
      icon: Cpu,
      label: t.telemetryTicker.resilience,
      highlight: "100%",
      color: "text-lime",
    },
    {
      icon: Activity,
      label: t.telemetryTicker.stack,
      highlight: "Production Stack",
      color: "text-emerald-300",
    },
  ];

  // Duplicate for smooth seamless loop
  const duplicatedMetrics = [...metrics, ...metrics];

  return (
    <div className="w-full relative py-3 bg-[#05070A]/95 dark:bg-[#05070A]/95 border-y border-slate-800/80 backdrop-blur-md overflow-hidden select-none z-20">
      {/* Edge gradient masks for seamless fade out */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#05070A] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#05070A] to-transparent z-10 pointer-events-none" />

      {/* Marquee Track */}
      <div className="flex items-center space-x-8 rtl:space-x-reverse whitespace-nowrap animate-marquee hover:[animation-play-state:paused]">
        {duplicatedMetrics.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="inline-flex items-center space-x-2.5 rtl:space-x-reverse px-4 py-1.5 rounded-full bg-slate-900/60 border border-slate-800/80 hover:border-lime/40 transition-colors cursor-default text-xs font-mono"
            >
              <span className="p-1 rounded-md bg-lime/10">
                <Icon className={`w-3.5 h-3.5 ${item.color}`} />
              </span>
              <span className="text-slate-300 font-medium">
                {item.label}
              </span>
              <span className="text-slate-600 font-bold">•</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
