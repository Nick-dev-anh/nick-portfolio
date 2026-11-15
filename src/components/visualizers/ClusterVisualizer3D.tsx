"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import { RotateCcw, ZoomIn, ZoomOut, Compass } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

interface Point3D {
  x: number;
  y: number;
  z: number;
  cluster: number;
  color: string;
  size?: number;
}

interface ClusterVisualizer3DProps {
  currentPoint: {
    pc1: number;
    pc2: number;
    pc3: number;
  };
  clusterId: number;
  clusterColor: string;
  clusterName: string;
}

// Fixed centroids in PCA space based on trained K-Means model
const CLUSTER_CENTROIDS = [
  { id: 0, name: "Gourmet Loyalists", pc1: 2.8, pc2: 1.4, pc3: 0.2, color: "#16E064" },
  { id: 1, name: "Budget Family", pc1: -2.4, pc2: -1.2, pc3: -0.6, color: "#38BDF8" },
  { id: 2, name: "Tech Enthusiasts", pc1: 1.2, pc2: -2.1, pc3: 1.5, color: "#A855F7" },
  { id: 3, name: "At-Risk Inactive", pc1: -1.8, pc2: 2.2, pc3: -1.4, color: "#F43F5E" },
];

// Seeded pseudo-random point cloud representing historical dataset (120 background customer points)
const BACKGROUND_POINTS: Point3D[] = [];
function initBackgroundPoints() {
  if (BACKGROUND_POINTS.length > 0) return;
  const counts = [30, 30, 30, 30];
  CLUSTER_CENTROIDS.forEach((c, idx) => {
    for (let i = 0; i < counts[idx]; i++) {
      // Gaussian-like scatter around centroid
      const spread = 0.9;
      const angle = (i / counts[idx]) * Math.PI * 2 + (idx * 1.5);
      const r = Math.sin(i * 13.37) * spread;
      BACKGROUND_POINTS.push({
        x: c.pc1 + Math.cos(angle) * r + (Math.sin(i * 7.7) * 0.4),
        y: c.pc2 + Math.sin(angle) * r + (Math.cos(i * 5.5) * 0.4),
        z: c.pc3 + (Math.sin(i * 9.9) * 0.7),
        cluster: c.id,
        color: c.color,
      });
    }
  });
}
initBackgroundPoints();

export function ClusterVisualizer3D({
  currentPoint,
  clusterId,
  clusterColor,
  clusterName,
}: ClusterVisualizer3DProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { isDark } = useTheme();

  // 3D Camera Angles & Distance
  const [yaw, setYaw] = useState<number>(0.65); // Horizontal rotation (radians)
  const [pitch, setPitch] = useState<number>(0.35); // Vertical tilt (radians)
  const [zoom, setZoom] = useState<number>(45); // Scale factor
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Reset Camera to standard isometric angle
  const handleResetCamera = () => {
    setYaw(0.65);
    setPitch(0.35);
    setZoom(45);
  };

  // Mouse interaction handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStart.x;
      const dy = e.clientY - dragStart.y;
      setYaw((prev) => prev + dx * 0.008);
      setPitch((prev) => Math.max(-1.4, Math.min(1.4, prev + dy * 0.008)));
      setDragStart({ x: e.clientX, y: e.clientY });
    },
    [isDragging, dragStart]
  );

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Touch handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      setDragStart({ x: e.touches[0].clientX, y: e.touches[0].clientY });
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - dragStart.x;
    const dy = e.touches[0].clientY - dragStart.y;
    setYaw((prev) => prev + dx * 0.01);
    setPitch((prev) => Math.max(-1.4, Math.min(1.4, prev + dy * 0.01)));
    setDragStart({ x: e.touches[0].clientX, y: e.touches[0].clientY });
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  // Wheel zoom handler
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    setZoom((prev) => Math.max(25, Math.min(75, prev - e.deltaY * 0.04)));
  };

  // Global mouseup / mousemove attachment
  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp]);

  // Main 3D Canvas Rendering Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;

    const render = () => {
      // Handle high-DPI retina display resolution
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const dpr = window.devicePixelRatio || 1;

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      // 3D Projection Transformation Functions
      // Rotate around Y axis (yaw), then X axis (pitch)
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      const project = (x: number, y: number, z: number) => {
        // Rotate around Y
        const x1 = x * cosY - z * sinY;
        const z1 = z * cosY + x * sinY;

        // Rotate around X
        const y2 = y * cosP - z1 * sinP;
        const z2 = z1 * cosP + y * sinP;

        // Perspective scale factor
        const distance = 9;
        const depth = distance / (distance + z2);

        return {
          px: centerX + x1 * zoom * depth,
          py: centerY - y2 * zoom * depth,
          depth: z2,
        };
      };

      // 1. Draw 3D Cartesian Grid & Coordinate Axes
      const gridExtent = 4;
      const gridColor = isDark ? "rgba(255, 255, 255, 0.06)" : "rgba(15, 23, 42, 0.12)";
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 1;

      // Ground plane grid (Y = -2.5)
      const groundY = -2.5;
      for (let i = -gridExtent; i <= gridExtent; i += 2) {
        // Lines parallel to X
        const p1 = project(-gridExtent, groundY, i);
        const p2 = project(gridExtent, groundY, i);
        ctx.beginPath();
        ctx.moveTo(p1.px, p1.py);
        ctx.lineTo(p2.px, p2.py);
        ctx.stroke();

        // Lines parallel to Z
        const p3 = project(i, groundY, -gridExtent);
        const p4 = project(i, groundY, gridExtent);
        ctx.beginPath();
        ctx.moveTo(p3.px, p3.py);
        ctx.lineTo(p4.px, p4.py);
        ctx.stroke();
      }

      // Draw Axis Lines (PC1 = X, PC2 = Y, PC3 = Z)
      const origin = project(0, groundY, 0);
      const axisLen = 3.5;

      // X-Axis (PC1 - Variance 42.1%)
      const pc1End = project(axisLen, groundY, 0);
      ctx.strokeStyle = isDark ? "rgba(22, 224, 100, 0.6)" : "rgba(22, 224, 100, 0.8)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(origin.px, origin.py);
      ctx.lineTo(pc1End.px, pc1End.py);
      ctx.stroke();

      // Z-Axis (PC3 - Variance 18.5%)
      const pc3End = project(0, groundY, axisLen);
      ctx.strokeStyle = isDark ? "rgba(56, 189, 248, 0.6)" : "rgba(14, 165, 233, 0.8)";
      ctx.beginPath();
      ctx.moveTo(origin.px, origin.py);
      ctx.lineTo(pc3End.px, pc3End.py);
      ctx.stroke();

      // Y-Axis (PC2 - Variance 23.6%)
      const pc2End = project(0, groundY + axisLen, 0);
      ctx.strokeStyle = isDark ? "rgba(168, 85, 247, 0.6)" : "rgba(147, 51, 234, 0.8)";
      ctx.beginPath();
      ctx.moveTo(origin.px, origin.py);
      ctx.lineTo(pc2End.px, pc2End.py);
      ctx.stroke();

      // Axis text labels
      ctx.font = "10px monospace";
      ctx.fillStyle = isDark ? "#94A3B8" : "#334155";
      ctx.fillText("PC1 (Income/Spend)", pc1End.px + 5, pc1End.py);
      ctx.fillText("PC2 (Family/Age)", pc2End.px + 5, pc2End.py);
      ctx.fillText("PC3 (Web/Deal)", pc3End.px + 5, pc3End.py);

      // 2. Render Historical Customer Scatter Points
      BACKGROUND_POINTS.forEach((pt) => {
        const { px, py } = project(pt.x, pt.y, pt.z);
        const alpha = pt.cluster === clusterId ? 0.85 : 0.25;
        const radius = pt.cluster === clusterId ? 3.5 : 2;

        ctx.fillStyle = pt.color;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      // 3. Render 4 Centroids with Outer Rings
      CLUSTER_CENTROIDS.forEach((c) => {
        const { px, py } = project(c.pc1, c.pc2, c.pc3);
        const isCurrentCluster = c.id === clusterId;

        // Outer glow circle
        ctx.strokeStyle = c.color;
        ctx.lineWidth = isCurrentCluster ? 2 : 1;
        ctx.globalAlpha = isCurrentCluster ? 0.9 : 0.4;
        ctx.beginPath();
        ctx.arc(px, py, isCurrentCluster ? 9 : 6, 0, Math.PI * 2);
        ctx.stroke();

        // Inner solid core
        ctx.fillStyle = c.color;
        ctx.globalAlpha = isCurrentCluster ? 1 : 0.6;
        ctx.beginPath();
        ctx.arc(px, py, isCurrentCluster ? 4 : 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Label above centroid
        ctx.font = "bold 9px monospace";
        ctx.fillStyle = isDark ? "#FFFFFF" : "#0F172A";
        ctx.globalAlpha = isCurrentCluster ? 1 : 0.6;
        ctx.fillText(`C${c.id}: ${c.name}`, px + 12, py + 3);
      });
      ctx.globalAlpha = 1;

      // 4. Render Active Current Customer Position
      const cur = project(currentPoint.pc1, currentPoint.pc2, currentPoint.pc3);
      const activeCentroid = CLUSTER_CENTROIDS.find((c) => c.id === clusterId) || CLUSTER_CENTROIDS[0];
      const targetCentroid = project(activeCentroid.pc1, activeCentroid.pc2, activeCentroid.pc3);

      // Dotted vector line connecting customer to assigned centroid
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = clusterColor;
      ctx.lineWidth = 1.5;
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.moveTo(cur.px, cur.py);
      ctx.lineTo(targetCentroid.px, targetCentroid.py);
      ctx.stroke();
      ctx.setLineDash([]); // Reset line dash

      // Pulsing radar ping around current customer point
      const pulseTime = Date.now() * 0.003;
      const pulseRadius = 8 + (Math.sin(pulseTime) + 1) * 4;

      ctx.strokeStyle = clusterColor;
      ctx.lineWidth = 1.5;
      ctx.globalAlpha = 0.6;
      ctx.beginPath();
      ctx.arc(cur.px, cur.py, pulseRadius, 0, Math.PI * 2);
      ctx.stroke();

      // Current customer core point (High contrast diamond/star)
      ctx.fillStyle = "#FFFFFF";
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.arc(cur.px, cur.py, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = clusterColor;
      ctx.beginPath();
      ctx.arc(cur.px, cur.py, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Label current customer
      ctx.font = "bold 10px monospace";
      ctx.fillStyle = isDark ? "#FFFFFF" : "#05070A";
      ctx.fillText(`YOU: ${clusterName}`, cur.px + 10, cur.py - 10);

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [yaw, pitch, zoom, currentPoint, clusterId, clusterColor, clusterName, isDark]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[360px] sm:h-[420px] rounded-xl overflow-hidden bg-slate-950 border border-slate-800 shadow-inner select-none cursor-grab active:cursor-grabbing"
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onWheel={handleWheel}
      title="Click and drag to rotate 3D cluster space. Scroll to zoom."
    >
      {/* 3D Canvas Element */}
      <canvas ref={canvasRef} className="w-full h-full block" />

      {/* Floating HUD Controls Overlay */}
      <div className="absolute top-3 left-3 flex items-center space-x-2 rtl:space-x-reverse pointer-events-none">
        <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-slate-900/90 border border-slate-800 text-[10px] font-mono text-slate-300 backdrop-blur-sm shadow-sm">
          <Compass className="w-3.5 h-3.5 text-lime animate-spin" style={{ animationDuration: "12s" }} />
          <span>3D PCA Cluster Space (360° Drag & Zoom)</span>
        </div>
      </div>

      {/* Interactive Quick-Action HUD Buttons */}
      <div className="absolute top-3 right-3 flex items-center space-x-1.5 rtl:space-x-reverse">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(75, z + 6))}
          className="p-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition-all shadow-sm"
          title="Zoom In"
        >
          <ZoomIn className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(25, z - 6))}
          className="p-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition-all shadow-sm"
          title="Zoom Out"
        >
          <ZoomOut className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={handleResetCamera}
          className="p-1.5 rounded-lg bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-lime transition-all shadow-sm"
          title="Reset 3D Camera View"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Dynamic Legend / Coordinate Overlay at Bottom */}
      <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 text-[11px] font-mono text-slate-300 backdrop-blur-sm pointer-events-none">
        <div className="flex items-center space-x-3 rtl:space-x-reverse">
          <span className="flex items-center space-x-1 rtl:space-x-reverse">
            <span className="w-2 h-2 rounded-full bg-lime"></span>
            <span>C0: Gourmet</span>
          </span>
          <span className="flex items-center space-x-1 rtl:space-x-reverse">
            <span className="w-2 h-2 rounded-full bg-sky-400"></span>
            <span>C1: Budget</span>
          </span>
          <span className="flex items-center space-x-1 rtl:space-x-reverse">
            <span className="w-2 h-2 rounded-full bg-purple-400"></span>
            <span>C2: Tech</span>
          </span>
          <span className="flex items-center space-x-1 rtl:space-x-reverse">
            <span className="w-2 h-2 rounded-full bg-rose-400"></span>
            <span>C3: At-Risk</span>
          </span>
        </div>

        <div className="text-[10px] text-slate-400">
          Target: [{currentPoint.pc1.toFixed(2)}, {currentPoint.pc2.toFixed(2)}, {currentPoint.pc3.toFixed(2)}]
        </div>
      </div>
    </div>
  );
}
