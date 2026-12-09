"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProjectCard } from "@/components/ProjectCard";
import { ArchModal } from "@/components/ArchModal";
import { SkillsMatrix } from "@/components/SkillsMatrix";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { projectsData } from "@/data/projects";
import { Project } from "@/types";
import { Terminal } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/animation/Reveal";
import { Preloader } from "@/components/Preloader";
import { NeuralBackground } from "@/components/background/NeuralBackground";
import { QuantumShockwave } from "@/components/animation/QuantumShockwave";

const INTRO_SEEN_KEY = "nick_portfolio_intro_seen";

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Lazy initializers read sessionStorage synchronously on first render (client only),
  // eliminating any 1-frame flash on returning visits.
  const [showPreloader, setShowPreloader] = useState<boolean>(() => {
    if (typeof window === "undefined") return false; // SSR: never render preloader
    try {
      return sessionStorage.getItem(INTRO_SEEN_KEY) !== "true";
    } catch {
      return true;
    }
  });
  const [isAscending, setIsAscending] = useState<boolean>(false);
  const [isDocked, setIsDocked] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return sessionStorage.getItem(INTRO_SEEN_KEY) === "true";
    } catch {
      return false;
    }
  });
  const [triggerWave, setTriggerWave] = useState<boolean>(false);
  const [skipWave, setSkipWave] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return sessionStorage.getItem(INTRO_SEEN_KEY) === "true";
    } catch {
      return false;
    }
  });
  const { t } = useLanguage();

  const handleAscendStart = React.useCallback(() => {
    setIsAscending(true);
  }, []);

  const handlePreloaderComplete = React.useCallback(() => {
    setIsDocked(true);
    setIsAscending(false);
    setShowPreloader(false);
    setTriggerWave(true);
    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, "true");
    } catch {}
  }, []);

  const handleWaveComplete = React.useCallback(() => {
    setTriggerWave(false);
  }, []);

  const handleReplayIntro = React.useCallback(() => {
    try {
      sessionStorage.removeItem(INTRO_SEEN_KEY);
    } catch {}
    window.scrollTo({ top: 0, behavior: "instant" });
    setSkipWave(false);
    setIsDocked(false);
    setIsAscending(false);
    setTriggerWave(false);
    setShowPreloader(true);
  }, []);

  return (
    <>
      {/* Animated Opening High-Tech Preloader with Flight Transition */}
      {showPreloader && (
        <Preloader
          onAscend={handleAscendStart}
          onComplete={handlePreloaderComplete}
        />
      )}

      <div className="min-h-screen flex flex-col bg-[#a8b5c4] dark:bg-obsidian text-slate-950 dark:text-slate-light relative selection:bg-lime selection:text-black transition-colors duration-300">
        {/* Radial Quantum Shockwave Awakening: Sweeps entire viewport on meteorite dock */}
        <QuantumShockwave active={triggerWave} onComplete={handleWaveComplete} />

        {/* Interactive Neural Tensor Graph Background (Mounts smoothly once preloader finishes to avoid duplicate RAF loops) */}
        {!showPreloader && <NeuralBackground />}

        {/* Top Navigation Bar (Revealed at t = 0ms of ascension with tactical docking reticle at z-[59]) */}
        <Navbar
          isLoading={!isDocked}
          isDocking={isAscending && !isDocked}
          isDocked={isDocked}
          skipWave={skipWave}
        />

        <main className="flex-1">
          {/* Bento Hero Section with synchronized avatar dock & cascade */}
          <Hero isLoading={!isDocked} skipWave={skipWave} />

          {/* Skills & Technical Matrix */}
          <SkillsMatrix />

          {/* Featured Projects Section */}
          <section id="projects" className="py-16 md:py-24 border-t border-slate-500/40 dark:border-obsidian-border/70 relative">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              
              {/* Section Header */}
              <Reveal direction="up" className="mb-12">
                <div className="inline-flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-lime px-3 py-1 rounded-full bg-slate-950 border border-slate-800 dark:bg-lime/10 dark:border-lime/20 mb-3 select-none shadow-sm">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>{t.projects.badge}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
                  {t.projects.heading}
                </h2>
                <p className="text-sm sm:text-base text-slate-800 dark:text-slate-muted mt-2 max-w-2xl font-medium">
                  {t.projects.subheading}
                </p>
              </Reveal>

              {/* Project Cards Grid with Staggered Entrance (Active Featured Projects) */}
              <StaggerContainer staggerDelay={0.12} className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                {projectsData
                  .filter((project) => project.featured)
                  .map((project) => (
                    <StaggerItem key={project.id} className="h-full">
                      <ProjectCard
                        project={project}
                        onOpenArch={(p) => setSelectedProject(p)}
                      />
                    </StaggerItem>
                  ))}
              </StaggerContainer>

            </div>
          </section>

          {/* Contact & Socials */}
          <ContactForm />
        </main>

        {/* Footer with Replay Intro Capability */}
        <Footer onReplayIntro={handleReplayIntro} />

        {/* Interactive Architecture Modal */}
        <ArchModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

      </div>
    </>
  );
}
