"use client";

import React, { useEffect, useRef } from "react";
import { X, CheckCircle2, GitBranch, ExternalLink, Terminal } from "lucide-react";
import { Project } from "@/types";

interface ArchModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ArchModal({ project, onClose }: ArchModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  // Close on ESC key press & trap initial focus
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
      setTimeout(() => closeBtnRef.current?.focus(), 50);
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="arch-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-hidden bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
    >
      
      {/* Click outside backdrop */}
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      {/* Modal Window Container (Flex Column with Locked Header/Footer) */}
      <div className="relative w-full max-w-3xl bg-slate-950 text-white border border-slate-800 rounded-2xl shadow-2xl flex flex-col max-h-[90vh] z-10 overflow-hidden">
        
        {/* Top Header Bar */}
        <div className="shrink-0 flex items-center justify-between p-4 sm:p-6 border-b border-slate-800 bg-slate-900">
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <div className="w-9 h-9 rounded-xl bg-slate-950 text-lime border border-slate-800 dark:bg-lime/10 dark:border-lime/30 flex items-center justify-center shrink-0">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300">
                  {project.category}
                </span>
                <span className="text-xs font-mono text-lime font-bold">Architecture Deep-Dive</span>
              </div>
              <h3 id="arch-modal-title" className="text-lg sm:text-xl font-bold text-white mt-1">
                {project.title}
              </h3>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="p-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 border border-transparent hover:border-slate-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
            aria-label="Close Architecture Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-6 space-y-6 overflow-y-auto flex-1">
          
          {/* Subtitle / Objective */}
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
            <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1 font-bold">
              System Core Objective
            </h4>
            <p className="text-sm text-slate-200 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Under-the-Hood Data Pipeline Flow */}
          <div>
            <div className="flex items-center space-x-2 rtl:space-x-reverse mb-3">
              <GitBranch className="w-4 h-4 text-lime" />
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Under-The-Hood Data Pipeline
              </h4>
            </div>

            <div className="space-y-3">
              {project.pipeline.map((step) => (
                <div
                  key={step.step}
                  className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-lime/40 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                      <span className="w-5 h-5 rounded-full bg-slate-950 text-lime border border-slate-800 flex items-center justify-center text-[11px] font-mono font-bold shrink-0">
                        {step.step}
                      </span>
                      <span className="text-sm font-bold text-white">
                        {step.title}
                      </span>
                    </div>

                    {step.badge && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-slate-300">
                        {step.badge}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-300 mb-2 leading-relaxed">
                    {step.description}
                  </p>

                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-300 leading-relaxed">
                    <span className="text-lime font-bold">↳ Implementation: </span>
                    {step.technicalDetail}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Architectural Trade-offs & Decisions */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono mb-3">
              Key Engineering Decisions & Trade-offs
            </h4>
            <ul className="space-y-2">
              {project.keyDecisions.map((decision, i) => (
                <li
                  key={i}
                  className="flex items-start space-x-2 rtl:space-x-reverse text-xs text-slate-200 leading-relaxed p-2.5 rounded-lg bg-slate-900/60 border border-slate-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-lime shrink-0 mt-0.5" />
                  <span>{decision}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Modal Footer with Actions */}
        <div className="shrink-0 p-4 sm:p-5 border-t border-slate-800 bg-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs font-mono text-slate-400 truncate">
            Repository: <span className="text-white font-bold">{project.githubUrl.replace("https://github.com/", "")}</span>
          </div>

          <div className="flex items-center space-x-3 rtl:space-x-reverse justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white transition-colors"
            >
              Close
            </button>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 rtl:space-x-reverse px-4 py-2 rounded-xl bg-slate-950 hover:bg-black text-white hover:text-lime border border-slate-700 font-semibold text-xs transition-all shadow-md active:scale-[0.98]"
            >
              <span>Inspect Source on GitHub</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
