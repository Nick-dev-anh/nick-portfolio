"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProjectCard } from "@/components/ProjectCard";
import { ArchModal } from "@/components/ArchModal";
import { SkillsMatrix } from "@/components/SkillsMatrix";
import { AboutSection } from "@/components/AboutSection";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { projectsData } from "@/data/projects";
import { Project } from "@/types";
import { Terminal } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/animation/Reveal";
import { Preloader } from "@/components/Preloader";

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [showPreloader, setShowPreloader] = useState<boolean>(true);
  const { t } = useLanguage();

  const handlePreloaderComplete = React.useCallback(() => {
    setIsLoading(false);
    setShowPreloader(false);
  }, []);

  return (
    <>
      {/* Animated Opening High-Tech Preloader with Flight Transition */}
      {showPreloader && <Preloader onComplete={handlePreloaderComplete} />}

      <div className="min-h-screen flex flex-col bg-[#a8b5c4] dark:bg-obsidian text-slate-950 dark:text-slate-light relative selection:bg-lime selection:text-black transition-colors duration-300">
        
        {/* Top Navigation with smooth downward cascade */}
        <motion.div
          initial={false}
          animate={{
            opacity: isLoading ? 0 : 1,
            y: isLoading ? -16 : 0,
          }}
          transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
        >
          <Navbar />
        </motion.div>

        <main className="flex-1">
          {/* Bento Hero Section with synchronized avatar dock & cascade */}
          <Hero isLoading={isLoading} />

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

              {/* Project Cards Grid with Staggered Entrance */}
              <StaggerContainer staggerDelay={0.12} className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                {projectsData.map((project) => (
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

          {/* Skills & Technical Matrix */}
          <SkillsMatrix />

          {/* Engineering Philosophy & About */}
          <AboutSection />

          {/* Contact & Socials */}
          <ContactForm />
        </main>

        {/* Footer */}
        <Footer />

        {/* Interactive Architecture Modal */}
        <ArchModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

      </div>
    </>
  );
}
