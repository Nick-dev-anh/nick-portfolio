"use client";

import React from "react";
import { BrainCircuit, Server, Database, Bot, Code2 } from "lucide-react";
import { skillsData } from "@/data/skills";
import { useLanguage } from "@/context/LanguageContext";
import { CardTilt } from "@/components/animation/CardTilt";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/animation/Reveal";

const iconMap: Record<string, React.ReactNode> = {
  BrainCircuit: <BrainCircuit className="w-5 h-5 text-lime" />,
  Server: <Server className="w-5 h-5 text-lime" />,
  Database: <Database className="w-5 h-5 text-lime" />,
  Bot: <Bot className="w-5 h-5 text-lime" />,
  Code2: <Code2 className="w-5 h-5 text-lime" />,
};

export function SkillsMatrix() {
  const { t, language } = useLanguage();

  const categoryTranslations: Record<string, { title: string; desc: string }> = {
    "LLMs, RAG & AI Agents": t.skills.categories.llmRag,
    "Python Backend & APIs": t.skills.categories.pythonBackend,
    "Databases & Vector Stores": t.skills.categories.databases,
    "Core ML & Developer Tools": t.skills.categories.mlTools,
  };

  return (
    <section id="skills" className="py-16 md:py-24 border-t border-slate-500/40 dark:border-obsidian-border/70 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <Reveal direction="up" className="mb-12">
          <div className="inline-flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-lime px-3 py-1 rounded-full bg-slate-950 dark:bg-lime/10 border border-slate-800 dark:border-lime/20 mb-3 select-none shadow-sm">
            <span>{t.skills.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
            {t.skills.heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-800 dark:text-slate-muted mt-2 max-w-2xl font-medium">
            {t.skills.subheading}
          </p>
        </Reveal>

        {/* 4-Category Bento Grid */}
        <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillsData.map((category) => {
            const tr = categoryTranslations[category.title] || {
              title: category.title,
              desc: category.description,
            };

            return (
              <StaggerItem key={category.title} className="h-full">
                <CardTilt maxTilt={3} className="h-full">
                  <div className="h-full bg-[#c4cfda] dark:bg-obsidian-surface border border-slate-500/50 dark:border-obsidian-border rounded-2xl p-6 sm:p-7 flex flex-col justify-between hover:border-slate-600 dark:hover:border-obsidian-highlight transition-all shadow-lg shadow-slate-600/15 dark:shadow-none group">
                    <div>
                      {/* Category Header */}
                      <div className="flex items-center space-x-3 rtl:space-x-reverse mb-3">
                        <div className="w-10 h-10 rounded-xl bg-slate-950 text-lime border border-slate-800 flex items-center justify-center group-hover:border-lime/40 transition-colors shadow-sm">
                          {iconMap[category.iconName]}
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-slate-950 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-lime transition-colors">
                            {tr.title}
                          </h3>
                          <p className="text-xs text-slate-700 dark:text-slate-dim font-medium">
                            {tr.desc}
                          </p>
                        </div>
                      </div>

                      {/* Skills Tags List */}
                      <div className="flex flex-wrap gap-2 mt-5">
                        {category.skills.map((skill) => (
                          <div
                            key={skill.name}
                            className={`flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-1.5 rounded-lg text-xs font-mono border transition-all cursor-default ${
                              skill.highlight
                                ? "bg-slate-950 dark:bg-obsidian-card border-slate-800 dark:border-obsidian-border text-lime dark:text-white font-bold hover:border-lime shadow-sm"
                                : "bg-[#b0bcc9] dark:bg-obsidian border-slate-500/50 dark:border-obsidian-border/60 text-slate-950 dark:text-slate-muted hover:text-black dark:hover:text-white hover:border-slate-700 font-medium"
                            }`}
                          >
                            {skill.highlight && (
                              <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse"></span>
                            )}
                            <span>{skill.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardTilt>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

      </div>
    </section>
  );
}
