"use client";

import React from "react";
import { ShieldCheck, Network, Sparkles, Activity, Radio, Cpu } from "lucide-react";

interface ProjectVisualHeaderProps {
  projectId: string;
}

export function ProjectVisualHeader({ projectId }: ProjectVisualHeaderProps) {
  if (projectId === "fraud-guard-ai") {
    return (
      <div className="w-full h-36 rounded-xl bg-slate-950 border border-slate-800 relative overflow-hidden mb-5 group-hover:border-lime/40 transition-colors select-none">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:16px_16px]" />

        {/* Dynamic Sweeping Radar Line */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="w-full h-[1.5px] bg-gradient-to-r from-transparent via-[#39FF14] to-transparent animate-cyber-scan" />
        </div>

        {/* Animated ROC Decision Curve SVG */}
        <svg className="w-full h-full" viewBox="0 0 200 120" preserveAspectRatio="none">
          {/* Baseline diagonal */}
          <line x1="20" y1="100" x2="180" y2="20" stroke="rgba(100,116,139,0.3)" strokeDasharray="3,3" strokeWidth="1" />
          {/* Precision ROC Curve */}
          <path
            d="M 20 100 Q 25 22, 180 20"
            fill="none"
            stroke="#39FF14"
            strokeWidth="2.5"
            className="drop-shadow-[0_0_8px_rgba(57,255,20,0.6)]"
          />
          {/* Operating Point */}
          <circle cx="50" cy="28" r="4.5" fill="#39FF14" className="animate-pulse" />
          <circle cx="50" cy="28" r="9" fill="none" stroke="#39FF14" strokeWidth="1" opacity="0.6" />
        </svg>

        {/* Tactical HUD Overlays */}
        <div className="absolute top-2 left-2.5 px-2 py-0.5 rounded bg-black/90 border border-slate-800 text-[10px] font-mono text-lime flex items-center space-x-1 rtl:space-x-reverse">
          <ShieldCheck className="w-3 h-3 text-lime" />
          <span>AUC: 0.994 // REAL-TIME RISK</span>
        </div>

        <div className="absolute bottom-2 right-2.5 px-2 py-0.5 rounded bg-black/90 border border-slate-800 text-[9px] font-mono text-slate-300">
          ANOMALY_RATE: 0.17%
        </div>
      </div>
    );
  }

  if (projectId === "customer-persona-clustering") {
    return (
      <div className="w-full h-36 rounded-xl bg-slate-950 border border-slate-800 relative overflow-hidden mb-5 group-hover:border-cyan-400/40 transition-colors select-none">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:16px_16px]" />

        {/* 3D PCA Point Cloud Simulation SVG */}
        <svg className="w-full h-full" viewBox="0 0 200 120">
          {/* Synapses between centroids */}
          <line x1="55" y1="45" x2="135" y2="40" stroke="rgba(0,229,255,0.25)" strokeDasharray="2,2" strokeWidth="1" />
          <line x1="55" y1="45" x2="105" y2="90" stroke="rgba(57,255,20,0.25)" strokeDasharray="2,2" strokeWidth="1" />
          <line x1="135" y1="40" x2="105" y2="90" stroke="rgba(255,180,0,0.25)" strokeDasharray="2,2" strokeWidth="1" />

          {/* Cluster 1: Stars (Affluent) */}
          <circle cx="55" cy="45" r="5" fill="#00E5FF" className="animate-pulse drop-shadow-[0_0_8px_#00E5FF]" />
          <circle cx="45" cy="38" r="2.5" fill="#00E5FF" opacity="0.7" />
          <circle cx="68" cy="42" r="2" fill="#00E5FF" opacity="0.6" />
          <circle cx="58" cy="55" r="2" fill="#00E5FF" opacity="0.6" />

          {/* Cluster 2: Promising */}
          <circle cx="135" cy="40" r="5" fill="#39FF14" className="animate-pulse drop-shadow-[0_0_8px_#39FF14]" />
          <circle cx="125" cy="35" r="2.5" fill="#39FF14" opacity="0.7" />
          <circle cx="148" cy="46" r="2" fill="#39FF14" opacity="0.6" />
          <circle cx="140" cy="52" r="2" fill="#39FF14" opacity="0.6" />

          {/* Cluster 3: Value/Budget */}
          <circle cx="105" cy="90" r="5" fill="#FFB703" className="animate-pulse drop-shadow-[0_0_8px_#FFB703]" />
          <circle cx="95" cy="85" r="2.5" fill="#FFB703" opacity="0.7" />
          <circle cx="118" cy="95" r="2" fill="#FFB703" opacity="0.6" />
          <circle cx="112" cy="80" r="2" fill="#FFB703" opacity="0.6" />
        </svg>

        {/* Tactical HUD Overlays */}
        <div className="absolute top-2 left-2.5 px-2 py-0.5 rounded bg-black/90 border border-slate-800 text-[10px] font-mono text-cyan-400 flex items-center space-x-1 rtl:space-x-reverse">
          <Network className="w-3 h-3 text-cyan-400" />
          <span>PCA 3D // K-MEANS++ (k=4)</span>
        </div>

        <div className="absolute bottom-2 right-2.5 px-2 py-0.5 rounded bg-black/90 border border-slate-800 text-[9px] font-mono text-slate-300">
          VARIANCE_EXP: 84.2%
        </div>
      </div>
    );
  }

  // Semantic Recommender
  return (
    <div className="w-full h-36 rounded-xl bg-slate-950 border border-slate-800 relative overflow-hidden mb-5 group-hover:border-emerald-400/40 transition-colors select-none">
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:16px_16px]" />

      {/* Vector Frequency Waveform Bars */}
      <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex items-center justify-between gap-1 h-14">
        {[40, 65, 25, 85, 45, 95, 30, 70, 90, 55, 35, 80, 60, 100, 45, 75].map((h, i) => (
          <div
            key={i}
            style={{ height: `${h}%` }}
            className="flex-1 bg-gradient-to-t from-emerald-600/40 via-lime/70 to-lime rounded-full transition-all duration-500 hover:scale-y-125 shadow-[0_0_6px_rgba(57,255,20,0.3)]"
          />
        ))}
      </div>

      {/* Tactical HUD Overlays */}
      <div className="absolute top-2 left-2.5 px-2 py-0.5 rounded bg-black/90 border border-slate-800 text-[10px] font-mono text-lime flex items-center space-x-1 rtl:space-x-reverse">
        <Sparkles className="w-3 h-3 text-lime" />
        <span>TF-IDF // COSINE SIMILARITY</span>
      </div>

      <div className="absolute bottom-2 right-2.5 px-2 py-0.5 rounded bg-black/90 border border-slate-800 text-[9px] font-mono text-slate-300">
        VOCAB: 5,420 TOKENS
      </div>
    </div>
  );
}
