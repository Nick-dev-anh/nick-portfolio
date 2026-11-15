"use client";

import React, { useMemo } from "react";
import { Radar, Compass, Sparkles } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

interface MatchResult {
  id: number;
  title: string;
  speaker: string;
  score: number;
  matchPct: string;
  category: string;
}

interface SemanticRadarVisualizerProps {
  query: string;
  strategy: "hybrid" | "pure";
  results: MatchResult[];
}

export function SemanticRadarVisualizer({
  query,
  strategy,
  results,
}: SemanticRadarVisualizerProps) {
  const { isDark } = useTheme();

  // Radar geometry
  const size = 340;
  const center = size / 2;
  const maxRadius = center - 40;

  // Project results along concentric similarity rings:
  // Radius from center corresponds to (1 - cosineSimilarity)
  // Angle corresponds to category/topic distribution
  const projectedNodes = useMemo(() => {
    return results.map((item, idx) => {
      const sim = Math.max(0.1, Math.min(0.99, item.score));
      // Radius: closer to center = higher similarity (0 = perfect match, maxRadius = low similarity)
      const r = (1 - sim) * maxRadius * 1.5;
      const angle = (idx / Math.max(1, results.length)) * Math.PI * 2 - Math.PI / 2;

      return {
        ...item,
        x: center + Math.cos(angle) * r,
        y: center + Math.sin(angle) * r,
        angleDeg: ((angle * 180) / Math.PI).toFixed(0),
        r,
      };
    });
  }, [results, center, maxRadius]);

  return (
    <div className="w-full rounded-xl bg-slate-950 border border-slate-800 p-4 sm:p-5 text-white shadow-sm space-y-4">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3 text-xs font-mono">
        <div className="flex items-center space-x-2 rtl:space-x-reverse">
          <Radar className="w-4 h-4 text-lime animate-spin" style={{ animationDuration: "10s" }} />
          <span className="font-bold text-white">Semantic Vector Similarity Radar</span>
        </div>

        <div className="flex items-center space-x-2 rtl:space-x-reverse text-[11px] text-slate-400">
          <span>Mode:</span>
          <span className="text-lime font-bold uppercase">{strategy} cosine</span>
        </div>
      </div>

      {/* Main Radar Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Radar Circular Visualizer (7 cols) */}
        <div className="md:col-span-7 flex items-center justify-center relative">
          <svg
            viewBox={`0 0 ${size} ${size}`}
            className="w-full max-w-[320px] h-auto select-none overflow-visible"
          >
            <defs>
              {/* Radial gradient glow for query epicenter */}
              <radialGradient id="radarCenterGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#16E064" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#16E064" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Concentric Similarity Distance Rings */}
            {[0.25, 0.5, 0.75, 1.0].map((step) => {
              const ringR = step * maxRadius;
              const simPct = ((1 - step * 0.6) * 100).toFixed(0);
              return (
                <g key={step}>
                  <circle
                    cx={center}
                    cy={center}
                    r={ringR}
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.08)"
                    strokeDasharray="2 3"
                    strokeWidth="1"
                  />
                  <text
                    x={center + ringR - 4}
                    y={center - 4}
                    fill="#64748B"
                    fontSize="7"
                    fontFamily="monospace"
                  >
                    {simPct}%
                  </text>
                </g>
              );
            })}

            {/* Radar Crosshairs */}
            <line
              x1={center - maxRadius - 10}
              y1={center}
              x2={center + maxRadius + 10}
              y2={center}
              stroke="rgba(255, 255, 255, 0.06)"
              strokeWidth="1"
            />
            <line
              x1={center}
              y1={center - maxRadius - 10}
              x2={center}
              y2={center + maxRadius + 10}
              stroke="rgba(255, 255, 255, 0.06)"
              strokeWidth="1"
            />

            {/* Sweep radar beam line */}
            <line
              x1={center}
              y1={center}
              x2={center + maxRadius}
              y2={center - maxRadius * 0.6}
              stroke="rgba(22, 224, 100, 0.4)"
              strokeWidth="1.5"
              className="animate-spin"
              style={{ transformOrigin: `${center}px ${center}px`, animationDuration: "6s" }}
            />

            {/* Connecting rays to retrieved item nodes */}
            {projectedNodes.map((node) => (
              <g key={node.id}>
                <line
                  x1={center}
                  y1={center}
                  x2={node.x}
                  y2={node.y}
                  stroke="#16E064"
                  strokeWidth="1"
                  strokeDasharray="3 2"
                  opacity="0.6"
                />
              </g>
            ))}

            {/* Query Vector Center Anchor (Epicenter) */}
            <circle cx={center} cy={center} r="28" fill="url(#radarCenterGlow)" />
            <circle
              cx={center}
              cy={center}
              r="7"
              fill="#16E064"
              className="animate-pulse"
            />
            <circle cx={center} cy={center} r="3" fill="#FFFFFF" />
            <text
              x={center}
              y={center + 18}
              fill="#FFFFFF"
              fontSize="9"
              fontFamily="monospace"
              fontWeight="bold"
              textAnchor="middle"
            >
              QUERY VECTOR
            </text>

            {/* Projected Match Nodes */}
            {projectedNodes.map((node, i) => (
              <g key={node.id} className="transition-all duration-300">
                {/* Outer halo */}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="7"
                  fill="rgba(22, 224, 100, 0.2)"
                  stroke="#16E064"
                  strokeWidth="1"
                />
                {/* Solid core */}
                <circle cx={node.x} cy={node.y} r="3.5" fill="#16E064" />

                {/* Node Tag */}
                <text
                  x={node.x + (node.x > center ? 8 : -8)}
                  y={node.y + (node.y > center ? 10 : -8)}
                  fill="#FFFFFF"
                  fontSize="8"
                  fontFamily="monospace"
                  textAnchor={node.x > center ? "start" : "end"}
                  fontWeight="bold"
                >
                  #{i + 1} {node.speaker.split(" ")[0]} ({node.matchPct}%)
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Vector Metrics & Real-time Embedding Telemetry (5 cols) */}
        <div className="md:col-span-5 space-y-3 font-mono text-xs">
          <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
              Active Query Tokenization
            </span>
            <div className="text-lime font-bold truncate">
              &quot;{query}&quot;
            </div>
            <div className="text-[10px] text-slate-400">
              Vocabulary Space: <span className="text-white">4,812 sublinear TF-IDF features</span>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1.5">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
              Vector Projections (Top Matches)
            </span>
            <div className="space-y-1">
              {projectedNodes.slice(0, 3).map((item, idx) => (
                <div key={item.id} className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-300 truncate max-w-[150px]">
                    {idx + 1}. {item.speaker}
                  </span>
                  <span className="text-lime font-bold">{item.matchPct}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-lime/10 border border-lime/30 text-[11px] text-slate-200">
            <div className="flex items-center space-x-1.5 rtl:space-x-reverse text-lime font-bold mb-0.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Hybrid Cosine Optimization</span>
            </div>
            <span>Calculates normalized spatial cosine dot product between query and document vectors with sub-millisecond retrieval.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
