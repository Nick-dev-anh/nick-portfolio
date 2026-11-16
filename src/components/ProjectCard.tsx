"use client";

import React from "react";
import Link from "next/link";
import { GitBranch, ArrowUpRight, Play } from "lucide-react";
import { Project } from "@/types";
import { useLanguage } from "@/context/LanguageContext";
import { CardTilt } from "@/components/animation/CardTilt";
import { ProjectVisualHeader } from "@/components/ProjectVisualHeader";

interface ProjectCardProps {
  project: Project;
  onOpenArch: (project: Project) => void;
}

export function ProjectCard({ project, onOpenArch }: ProjectCardProps) {
  const { t, isRTL } = useLanguage();
  const tr = t.projects.items[project.id] || {
    title: project.title,
    subtitle: project.subtitle,
    category: project.category,
    description: project.description,
  };

  return (
    <CardTilt maxTilt={3.5} className="h-full">
      <article className="h-full bg-[#c4cfda] dark:bg-obsidian-surface border border-slate-500/50 dark:border-obsidian-border rounded-2xl p-5 sm:p-7 flex flex-col justify-between hover:border-slate-600 dark:hover:border-lime/40 transition-all duration-300 shadow-lg shadow-slate-600/15 dark:shadow-none group relative overflow-hidden">
        
        {/* Accent Corner Glow */}
        <div className="absolute -top-12 -right-12 rtl:-right-auto rtl:-left-12 w-32 h-32 bg-lime/5 rounded-full blur-2xl group-hover:bg-lime/10 transition-colors pointer-events-none" />

      <div>
        {/* Dynamic Interactive Visualizer Header */}
        <ProjectVisualHeader projectId={project.id} />

        {/* Category & Badge */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="font-mono text-xs px-3 py-1 rounded-full bg-slate-950 text-slate-200 border border-slate-800 shadow-sm">
            {tr.category}
          </span>
          <span className="text-[11px] font-mono text-emerald-700 dark:text-lime flex items-center space-x-1 rtl:space-x-reverse select-none font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-lime animate-pulse"></span>
            <span>{t.projects.verified}</span>
          </span>
        </div>

        {/* Project Title & Subtitle */}
        <h3 className="text-xl sm:text-2xl font-bold text-slate-950 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-lime transition-colors mb-2">
          {tr.title}
        </h3>
        <p className="text-xs sm:text-sm font-mono text-slate-700 dark:text-slate-muted mb-4 leading-snug font-medium">
          {tr.subtitle}
        </p>

        {/* Concise Overview */}
        <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-muted leading-relaxed mb-6 font-medium">
          {tr.description}
        </p>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 gap-2.5 mb-6">
          {project.metrics.map((metric, i) => (
            <div
              key={i}
              className="p-2.5 rounded-lg bg-slate-950 dark:bg-obsidian border border-slate-800 dark:border-obsidian-border/60 text-center transition-colors shadow-sm"
            >
              <div className="text-base sm:text-lg font-bold font-mono text-lime group-hover:text-lime-vibrant transition-colors">
                {metric.value}
              </div>
              <div className="text-[11px] font-mono text-slate-300 dark:text-slate-dim font-medium">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-950 text-slate-200 border border-slate-800 font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-4 border-t border-slate-500/30 dark:border-obsidian-border flex flex-col space-y-2.5">
        
        {/* Primary Row: View Live Demo Button */}
        <Link
          href={`/demo/${project.id}`}
          className="w-full inline-flex items-center justify-center space-x-2 rtl:space-x-reverse py-2.5 px-4 rounded-xl bg-slate-950 hover:bg-black text-white hover:text-lime ring-1 ring-slate-800 dark:ring-0 dark:bg-lime dark:hover:bg-lime-vibrant dark:text-black font-bold text-xs font-mono transition-all shadow-md hover:shadow-lg active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
        >
          <Play className="w-3.5 h-3.5 fill-current text-lime" />
          <span>{t.projects.demoBtn}</span>
        </Link>

        {/* Secondary Row: Architecture Modal + GitHub Code */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={() => onOpenArch(project)}
            aria-haspopup="dialog"
            className="inline-flex items-center space-x-1.5 rtl:space-x-reverse text-xs font-mono text-slate-900 dark:text-slate-muted hover:text-black dark:hover:text-white py-1.5 px-2.5 rounded-lg hover:bg-slate-950/10 dark:hover:bg-obsidian-card border border-transparent hover:border-slate-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime font-medium"
          >
            <GitBranch className="w-3.5 h-3.5 text-slate-950 dark:text-lime" />
            <span>{t.projects.howItWorksBtn}</span>
          </button>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1 rtl:space-x-reverse text-xs font-mono text-slate-900 dark:text-slate-muted hover:text-black dark:hover:text-white py-1.5 px-2.5 rounded-lg hover:bg-slate-950/10 dark:hover:bg-obsidian-card border border-transparent hover:border-slate-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime font-medium"
          >
            <span>{t.projects.githubBtn}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-700 dark:text-slate-dim group-hover:text-slate-950 dark:group-hover:text-white" />
          </a>
        </div>

      </div>

    </article>
    </CardTilt>
  );
}
