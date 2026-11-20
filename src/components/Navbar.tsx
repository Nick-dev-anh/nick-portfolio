"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Github, Linkedin, Menu, X, ArrowUpRight, Sun, Moon, Languages } from "lucide-react";
import { profileData } from "@/data/profile";
import { NickLogo } from "@/components/NickLogo";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";

export interface NavbarProps {
  isLoading?: boolean;
  isDocking?: boolean;
  isDocked?: boolean;
  skipWave?: boolean;
}

export function Navbar({
  isLoading = false,
  isDocking = false,
  isDocked = false,
  skipWave = false,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, toggleLanguage, t, isRTL } = useLanguage();
  const { theme, toggleTheme, isDark } = useTheme();

  // Close mobile drawer on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    if (mobileMenuOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: t.nav.skills, href: "#skills" },
    { label: t.nav.projects, href: "#projects" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <header
      className={`sticky top-0 w-full border-b border-slate-800 bg-slate-950/95 backdrop-blur-md transition-all duration-200 ease-out shadow-md ${
        isDocking
          ? "z-[59] opacity-100 translate-y-0 pointer-events-none"
          : isLoading && !isDocked
          ? "z-40 opacity-0 -translate-y-1.5 pointer-events-none"
          : "z-40 opacity-100 translate-y-0 pointer-events-auto"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        
        {/* Brand Logo with Custom Nick Monogram */}
        <Link
          href="/"
          className="flex items-center space-x-2.5 rtl:space-x-reverse group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime relative"
        >
          <div
            id="navbar-logo-target"
            className="w-[36px] h-[36px] shrink-0 relative flex items-center justify-center"
          >
            {/* 1. Magnetic Docking Target Reticle: Active while meteorite is in flight */}
            {isDocking && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                {/* Tactical Radar Beacon */}
                <span className="w-8 h-8 rounded-full border border-lime animate-ping opacity-60" />
                <span className="w-7 h-7 rounded-full border border-lime/50 animate-pulse bg-lime/10" />
                {/* Tactical HUD Corner Ticks */}
                <div className="absolute -top-0.5 -left-0.5 w-1.5 h-1.5 border-t-2 border-l-2 border-lime shadow-[0_0_6px_#39FF14]" />
                <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 border-t-2 border-r-2 border-lime shadow-[0_0_6px_#39FF14]" />
                <div className="absolute -bottom-0.5 -left-0.5 w-1.5 h-1.5 border-b-2 border-l-2 border-lime shadow-[0_0_6px_#39FF14]" />
                <div className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 border-b-2 border-r-2 border-lime shadow-[0_0_6px_#39FF14]" />
              </div>
            )}

            {/* 2. Kinetic Impact Shockwave: Explodes when meteorite arrives & docks */}
            {isDocked && (
              <div className="absolute inset-0 rounded-full border-2 border-lime animate-ping pointer-events-none opacity-80 duration-500" />
            )}

            {/* 3. Static Nick Monogram Logo: Revealed when docked or preloader complete */}
            <div
              className={`w-full h-full flex items-center justify-center transition-opacity duration-200 ${
                isLoading && !isDocked ? "opacity-0" : "opacity-100"
              }`}
            >
              <NickLogo size={36} />
            </div>
          </div>
          <motion.span
            initial={false}
            animate={
              skipWave
                ? { opacity: 1, y: 0 }
                : isLoading && !isDocked
                ? { opacity: 0, y: 24 }
                : { opacity: [0, 1, 1], y: [24, -12, 0] }
            }
            transition={
              skipWave
                ? { duration: 0 }
                : { duration: 0.85, delay: isDocked ? 0.35 : 0, times: [0, 0.42, 1] }
            }
            className="font-mono font-bold text-lg text-white tracking-tight inline-block"
          >
            Nick<span className="text-lime group-hover:animate-pulse">.dev</span>
          </motion.span>
        </Link>

        {/* Desktop Navigation Links: Awaken sequentially with buoyant sea wave surge */}
        <nav aria-label="Main Navigation" className="hidden md:flex items-center space-x-7 rtl:space-x-reverse text-sm font-semibold text-slate-300">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              initial={false}
              animate={
                skipWave
                  ? { opacity: 1, y: 0 }
                  : isLoading && !isDocked
                  ? { opacity: 0, y: 28 }
                  : { opacity: [0, 1, 1], y: [28, -14, 0] }
              }
              transition={
                skipWave
                  ? { duration: 0 }
                  : { duration: 0.90, delay: isDocked ? 0.45 + i * 0.18 : 0, times: [0, 0.42, 1] }
              }
              className="hover:text-white dark:hover:text-lime transition-colors duration-200 rounded-md py-1 px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
            >
              {link.label}
            </motion.a>
          ))}
        </nav>

        {/* Action Controls: Language + Theme + Socials - Buoyant wave lift */}
        <motion.div
          initial={false}
          animate={
            skipWave
              ? { opacity: 1, y: 0 }
              : isLoading && !isDocked
              ? { opacity: 0, y: 28 }
              : { opacity: [0, 1, 1], y: [28, -12, 0] }
          }
          transition={
            skipWave
              ? { duration: 0 }
              : { duration: 0.95, delay: isDocked ? 1.15 : 0, times: [0, 0.42, 1] }
          }
          className="flex items-center space-x-2.5 rtl:space-x-reverse"
        >
          
          {/* Bilingual Language Switcher Button */}
          <button
            id="nav-lang-toggle"
            type="button"
            onClick={toggleLanguage}
            aria-label={language === "en" ? "Switch language to Persian (FA)" : "تغییر زبان به انگلیسی (ENG)"}
            title={language === "en" ? "تغییر زبان به فارسی (FA)" : "Switch to English (ENG)"}
            className="flex items-center space-x-1.5 rtl:space-x-reverse px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-white hover:text-lime transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime cursor-pointer"
          >
            <Languages className="w-3.5 h-3.5 text-lime shrink-0" />
            <span className="font-bold min-w-[26px] text-center tracking-wider">
              {language === "en" ? "FA" : "ENG"}
            </span>
          </button>

          {/* Dark / Light Mode Switcher Button */}
          <button
            type="button"
            onClick={toggleTheme}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle theme"
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white hover:text-lime transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-300" />
            )}
          </button>

          {/* Quick Socials (Desktop) */}
          <div className="hidden sm:flex items-center space-x-1.5 rtl:space-x-reverse pl-2 rtl:pl-0 rtl:pr-2 border-l rtl:border-l-0 rtl:border-r border-slate-800 text-slate-300">
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2 rounded-lg hover:text-white hover:bg-slate-900 transition-all"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2 rounded-lg hover:text-[#0A66C2] hover:bg-slate-900 transition-all"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-lime"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </motion.div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav"
          className="md:hidden border-b border-slate-800 bg-slate-950 px-4 pt-3 pb-6 space-y-4 animate-in fade-in slide-in-from-top-2"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1 pt-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-200 hover:text-lime hover:bg-slate-900 px-3 py-2.5 rounded-xl transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center space-x-3 rtl:space-x-reverse pt-3 border-t border-slate-800">
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 rtl:space-x-reverse px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-slate-300 hover:text-lime transition-all"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3 text-slate-400" />
            </a>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 rtl:space-x-reverse px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-slate-300 hover:text-lime transition-all"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3 text-slate-400" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
