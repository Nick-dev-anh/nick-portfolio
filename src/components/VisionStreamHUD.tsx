"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Scan,
  Layers,
  Activity,
  Crosshair,
  Cpu,
  Zap,
  Target,
  Maximize2,
  CheckCircle2,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

type InspectionMode = "detection" | "segmentation" | "heatmap";

interface BoundingBox {
  id: string;
  label: string;
  confidence: number;
  top: number; // percentage
  left: number; // percentage
  width: number; // percentage
  height: number; // percentage
  color: string;
}

const DETECTIONS: BoundingBox[] = [
  {
    id: "TRK-01",
    label: "lead_vehicle",
    confidence: 0.992,
    top: 50,
    left: 42,
    width: 20,
    height: 25,
    color: "#39FF14",
  },
  {
    id: "TRK-02",
    label: "flank_vehicle",
    confidence: 0.978,
    top: 55,
    left: 14,
    width: 22,
    height: 27,
    color: "#00E5FF",
  },
  {
    id: "TRK-03",
    label: "nav_corridor",
    confidence: 0.954,
    top: 48,
    left: 70,
    width: 18,
    height: 22,
    color: "#16E064",
  },
];

export default function VisionStreamHUD() {
  const { t, isRTL } = useLanguage();
  const [mode, setMode] = useState<InspectionMode>("detection");
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number; isInside: boolean }>({
    x: 0,
    y: 0,
    isInside: false,
  });
  const [latency, setLatency] = useState(11.2);
  const [fps, setFps] = useState(60.1);
  const [activeTargetIndex, setActiveTargetIndex] = useState<number | null>(null);
  const viewfinderRef = useRef<HTMLDivElement>(null);

  // Dynamic telemetry micro-fluctuation simulating real GPU inference jitter
  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(Number((11.1 + Math.random() * 0.6).toFixed(1)));
      setFps(Number((59.8 + Math.random() * 0.5).toFixed(1)));
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!viewfinderRef.current) return;
    const rect = viewfinderRef.current.getBoundingClientRect();
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);
    setCursorPos({ x, y, isInside: true });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setCursorPos((prev) => ({ ...prev, isInside: false }));
  }, []);

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col rounded-2xl border border-slate-800 bg-[#070B11] shadow-[0_12px_40px_rgba(0,0,0,0.85)] overflow-hidden transition-all duration-300 hover:border-lime/40">
      {/* Top HUD Telemetry Bar */}
      <div className="flex items-center justify-between px-3.5 py-2.5 bg-slate-950/90 border-b border-slate-800 text-xs font-mono select-none">
        <div className="flex items-center space-x-2 rtl:space-x-reverse">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-lime" />
          </span>
          <span className="font-bold text-white tracking-wider text-[11px]">
            {t.visionHud.badge}
          </span>
        </div>

        <div className="flex items-center space-x-3 rtl:space-x-reverse text-[11px] text-slate-400">
          <span className="hidden sm:inline-flex items-center space-x-1 rtl:space-x-reverse text-slate-400">
            <Cpu className="w-3 h-3 text-lime" />
            <span>{t.visionHud.modelInfo}</span>
          </span>
          <span className="px-2 py-0.5 rounded bg-lime/10 text-lime font-bold border border-lime/30 text-[10px]">
            {fps} FPS
          </span>
        </div>
      </div>

      {/* Main Interactive Viewfinder Feed */}
      <div
        ref={viewfinderRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full aspect-[16/10] bg-black overflow-hidden select-none cursor-crosshair group"
      >
        {/* Background Tactical Sensor Feed Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/assets/cv_feed_scene.jpg"
            alt="Autonomous Computer Vision Camera Feed"
            fill
            sizes="(max-width: 768px) 100vw, 560px"
            priority
            className="object-cover opacity-85 group-hover:scale-[1.01] transition-transform duration-700 ease-out"
          />
          {/* Subtle Sensor Scanline & Dark Vignette Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.85)_100%)] pointer-events-none" />
          {/* Moving Laser Sweep Line */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
            <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-[#39FF14] to-transparent animate-cyber-scan" />
          </div>
        </div>

        {/* Tactical Corner HUD Ticks */}
        <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t-2 border-l-2 border-lime/80 pointer-events-none z-20" />
        <div className="absolute top-2 right-2 w-3.5 h-3.5 border-t-2 border-r-2 border-lime/80 pointer-events-none z-20" />
        <div className="absolute bottom-2 left-2 w-3.5 h-3.5 border-b-2 border-l-2 border-lime/80 pointer-events-none z-20" />
        <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b-2 border-r-2 border-lime/80 pointer-events-none z-20" />

        {/* Live Top Watermark Coordinates */}
        <div className="absolute top-3 left-3 z-20 pointer-events-none flex flex-col font-mono text-[10px] text-white/90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
          <span className="flex items-center space-x-1 rtl:space-x-reverse font-bold text-lime">
            <Crosshair className="w-3 h-3" />
            <span>SENSOR_STREAM_01</span>
          </span>
          <span className="text-slate-300">ISO 100 • 1920x1080 • RAW</span>
        </div>

        <div className="absolute top-3 right-3 z-20 pointer-events-none flex flex-col items-end font-mono text-[10px] text-white/90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
          <span className="text-lime font-bold">LATENCY: {latency}ms</span>
          <span className="text-slate-300">GPU_VRAM: 342MB</span>
        </div>

        {/* MODE 1: Animated Bounding Boxes & Confidence Tags */}
        <AnimatePresence>
          {mode === "detection" && (
            <motion.div
              key="mode-detection"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 z-10 pointer-events-none"
            >
              {DETECTIONS.map((box, index) => {
                const isSelected = activeTargetIndex === index;
                return (
                  <motion.div
                    key={box.id}
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.35, delay: index * 0.08 }}
                    style={{
                      top: `${box.top}%`,
                      left: `${box.left}%`,
                      width: `${box.width}%`,
                      height: `${box.height}%`,
                    }}
                    className="absolute pointer-events-auto cursor-pointer"
                    onClick={() => setActiveTargetIndex(index === activeTargetIndex ? null : index)}
                  >
                    {/* Glowing Bounding Box Frame */}
                    <div
                      style={{
                        borderColor: box.color,
                        boxShadow: isSelected
                          ? `0 0 20px ${box.color}, inset 0 0 10px ${box.color}33`
                          : `0 0 10px ${box.color}66`,
                      }}
                      className="w-full h-full border-2 rounded-sm relative transition-all duration-300"
                    >
                      {/* Tactical HUD Corner Marks on Bounding Box */}
                      <span className="absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 border-white" />
                      <span className="absolute -top-1 -right-1 w-2 h-2 border-t-2 border-r-2 border-white" />
                      <span className="absolute -bottom-1 -left-1 w-2 h-2 border-b-2 border-l-2 border-white" />
                      <span className="absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 border-white" />

                      {/* Top Label Tag */}
                      <div
                        style={{ backgroundColor: box.color }}
                        className="absolute -top-5 left-0 px-1.5 py-0.5 text-black font-mono font-bold text-[9px] sm:text-[10px] tracking-wider rounded-t flex items-center space-x-1 rtl:space-x-reverse whitespace-nowrap shadow-md"
                      >
                        <span>{box.label}</span>
                        <span>{(box.confidence * 100).toFixed(1)}%</span>
                      </div>

                      {/* Bottom Tracking ID Tag */}
                      <div className="absolute -bottom-4 right-0 px-1 py-0.2 bg-black/90 border border-slate-700 text-slate-300 font-mono text-[8px] rounded-b">
                        [{box.id}]
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* MODE 2: Polygonal Neural Segmentation Masks */}
        <AnimatePresence>
          {mode === "segmentation" && (
            <motion.div
              key="mode-segmentation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 z-10 pointer-events-none"
            >
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                {/* Road Corridor Polygon */}
                <polygon
                  points="20,100 44,48 56,48 88,100"
                  fill="rgba(57, 255, 20, 0.18)"
                  stroke="#39FF14"
                  strokeWidth="0.8"
                  strokeDasharray="2,1"
                  className="animate-pulse"
                />
                {/* Vehicle 1 Polygon */}
                <polygon
                  points="42,75 42,52 62,50 62,75"
                  fill="rgba(0, 229, 255, 0.28)"
                  stroke="#00E5FF"
                  strokeWidth="0.8"
                />
                {/* Vehicle 2 Polygon */}
                <polygon
                  points="14,82 14,57 36,55 36,82"
                  fill="rgba(22, 224, 100, 0.28)"
                  stroke="#16E064"
                  strokeWidth="0.8"
                />
              </svg>
              <div className="absolute bottom-3 left-3 bg-black/90 border border-lime/60 px-2.5 py-1 rounded text-[10px] font-mono text-lime flex items-center space-x-1.5 rtl:space-x-reverse">
                <CheckCircle2 className="w-3 h-3 text-lime" />
                <span>Instance Polygons: 3 Masks Active (mIoU: 88.4%)</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* MODE 3: Feature Heatmap / Grad-CAM Attention Map */}
        <AnimatePresence>
          {mode === "heatmap" && (
            <motion.div
              key="mode-heatmap"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 z-10 pointer-events-none mix-blend-screen"
            >
              <div className="w-full h-full relative">
                {/* High Activation Center 1 (Lead Vehicle) */}
                <div className="absolute top-[48%] left-[40%] w-[32%] h-[32%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,50,50,0.8)_0%,rgba(255,200,0,0.6)_35%,rgba(57,255,20,0.3)_60%,transparent_80%)] blur-lg animate-pulse" />
                {/* High Activation Center 2 (Left Lane Vehicle) */}
                <div className="absolute top-[56%] left-[24%] w-[28%] h-[28%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,220,0,0.75)_0%,rgba(0,229,255,0.4)_50%,transparent_80%)] blur-md" />
                {/* Road Attention Heat Corridor */}
                <div className="absolute bottom-[10%] left-[50%] w-[45%] h-[40%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(57,255,20,0.45)_0%,rgba(0,100,255,0.25)_60%,transparent_85%)] blur-xl" />
              </div>

              {/* Heatmap Spectrum Gradient Legend */}
              <div className="absolute bottom-3 right-3 bg-black/90 border border-slate-700 px-2 py-1 rounded flex items-center space-x-2 rtl:space-x-reverse text-[9px] font-mono text-white">
                <span>Low</span>
                <div className="w-16 h-2 rounded bg-gradient-to-r from-blue-600 via-green-400 via-yellow-400 to-red-500" />
                <span className="text-red-400 font-bold">Max Activation</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Interactive Cursor Reticle following mouse */}
        {cursorPos.isInside && (
          <div
            style={{
              left: `${cursorPos.x}px`,
              top: `${cursorPos.y}px`,
              transform: "translate(-50%, -50%)",
            }}
            className="absolute pointer-events-none z-30 transition-transform duration-75 ease-out"
          >
            {/* Precision Crosshair Target Circle */}
            <div className="relative flex items-center justify-center">
              <div className="w-10 h-10 border border-lime/70 rounded-full animate-spin-slow" />
              <div className="w-2 h-2 bg-lime rounded-full absolute shadow-[0_0_8px_#39FF14]" />
              <div className="absolute -top-3 w-0.5 h-2 bg-lime/80" />
              <div className="absolute -bottom-3 w-0.5 h-2 bg-lime/80" />
              <div className="absolute -left-3 h-0.5 w-2 bg-lime/80" />
              <div className="absolute -right-3 h-0.5 w-2 bg-lime/80" />
            </div>

            {/* Dynamic Cursor Readout Pill */}
            <div className="absolute top-6 left-6 px-2 py-0.5 bg-black/95 border border-lime/60 rounded text-[9px] font-mono text-lime whitespace-nowrap shadow-lg">
              X:{cursorPos.x} Y:{cursorPos.y} • {t.visionHud.targetLock}
            </div>
          </div>
        )}

        {/* Bottom Viewfinder Hint */}
        {!cursorPos.isInside && (
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 pointer-events-none px-3 py-1 rounded-full bg-black/80 border border-slate-700/80 text-[10px] font-mono text-slate-300 flex items-center space-x-1.5 rtl:space-x-reverse backdrop-blur-md">
            <Crosshair className="w-3 h-3 text-lime" />
            <span>{t.visionHud.interactiveHint}</span>
          </div>
        )}
      </div>

      {/* Interactive Mode Switcher Strip */}
      <div className="p-3 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center space-x-1.5 rtl:space-x-reverse w-full sm:w-auto">
          {/* Object Detection Mode Button */}
          <button
            type="button"
            onClick={() => setMode("detection")}
            className={`flex-1 sm:flex-initial inline-flex items-center justify-center space-x-1.5 rtl:space-x-reverse px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              mode === "detection"
                ? "bg-lime text-black font-bold shadow-[0_0_12px_rgba(57,255,20,0.45)]"
                : "bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"
            }`}
          >
            <Scan className="w-3.5 h-3.5" />
            <span>{t.visionHud.modeDetection}</span>
          </button>

          {/* Segmentation Mode Button */}
          <button
            type="button"
            onClick={() => setMode("segmentation")}
            className={`flex-1 sm:flex-initial inline-flex items-center justify-center space-x-1.5 rtl:space-x-reverse px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              mode === "segmentation"
                ? "bg-lime text-black font-bold shadow-[0_0_12px_rgba(57,255,20,0.45)]"
                : "bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{t.visionHud.modeSegmentation}</span>
          </button>

          {/* Heatmap Mode Button */}
          <button
            type="button"
            onClick={() => setMode("heatmap")}
            className={`flex-1 sm:flex-initial inline-flex items-center justify-center space-x-1.5 rtl:space-x-reverse px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              mode === "heatmap"
                ? "bg-lime text-black font-bold shadow-[0_0_12px_rgba(57,255,20,0.45)]"
                : "bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>{t.visionHud.modeHeatmap}</span>
          </button>
        </div>

        {/* Live Target Status Counter */}
        <div className="hidden sm:flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-slate-400">
          <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
          <span className="text-white font-semibold">3 {t.visionHud.activeTargets}</span>
        </div>
      </div>
    </div>
  );
}
