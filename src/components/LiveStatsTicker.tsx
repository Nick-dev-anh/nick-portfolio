"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Eye, Zap, Server, ShieldCheck, Activity } from "lucide-react";
import { motion } from "framer-motion";

export function LiveStatsTicker() {
  const { t } = useLanguage();

  const stats = [
    {
      id: "cv-fps",
      val: t.ticker.cvVal,
      label: t.ticker.cvLabel,
      icon: Eye,
      accent: "text-lime border-lime/30 bg-lime/10",
      highlight: "from-lime/20 via-lime/5 to-transparent",
      telemetry: "RAW 120 FPS // YOLOv8x",
    },
    {
      id: "latency",
      val: t.ticker.latencyVal,
      label: t.ticker.latencyLabel,
      icon: Zap,
      accent: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
      highlight: "from-emerald-500/20 via-emerald-500/5 to-transparent",
      telemetry: "P99 SLA // ZERO JITTER",
    },
    {
      id: "qps",
      val: t.ticker.qpsVal,
      label: t.ticker.qpsLabel,
      icon: Server,
      accent: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
      highlight: "from-cyan-500/20 via-cyan-500/5 to-transparent",
      telemetry: ".NET / PY // 0 PACKET LOSS",
    },
    {
      id: "roc-auc",
      val: t.ticker.precisionVal,
      label: t.ticker.precisionLabel,
      icon: ShieldCheck,
      accent: "text-lime border-lime/30 bg-lime/10",
      highlight: "from-lime/20 via-lime/5 to-transparent",
      telemetry: "0.17% MINORITY CLASS",
    },
  ];

  return (
    <section className="relative z-20 w-full border-y border-slate-800/80 bg-slate-950/80 dark:bg-[#070A0F]/90 backdrop-blur-xl transition-colors duration-300">
      {/* Top micro laser line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-lime/40 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative p-3 sm:p-4 rounded-xl border border-slate-800/70 bg-slate-900/40 hover:bg-slate-900/70 hover:border-lime/40 transition-all duration-300 overflow-hidden"
              >
                {/* Ambient glow highlight on hover */}
                <div
                  className={`absolute -inset-px bg-gradient-to-br ${stat.highlight} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-xl`}
                />

                <div className="relative flex items-start space-x-3 rtl:space-x-reverse">
                  {/* Icon badge */}
                  <div
                    className={`p-2 rounded-lg border ${stat.accent} transition-transform duration-300 group-hover:scale-110 shrink-0`}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    {/* Telemetry pill */}
                    <div className="flex items-center space-x-1.5 rtl:space-x-reverse mb-1">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime opacity-75" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-lime" />
                      </span>
                      <span className="font-mono text-[10px] tracking-wider text-slate-400 uppercase truncate">
                        {stat.telemetry}
                      </span>
                    </div>

                    {/* Numeric value */}
                    <div className="text-lg sm:text-2xl font-black font-mono tracking-tight text-white group-hover:text-lime transition-colors">
                      {stat.val}
                    </div>

                    {/* Metric label */}
                    <p className="text-xs text-slate-400 dark:text-slate-muted font-medium truncate mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                </div>

                {/* Subtle bottom radar tick */}
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-lime/0 group-hover:bg-lime/60 transition-all duration-300" />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bottom micro laser line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-lime/20 to-transparent pointer-events-none" />
    </section>
  );
}
