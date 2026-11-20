"use client";

import React from "react";
import { ArrowUp, Github, Linkedin, Mail, RotateCcw } from "lucide-react";
import { profileData } from "@/data/profile";
import { NickLogo } from "@/components/NickLogo";
import { useLanguage } from "@/context/LanguageContext";

export interface FooterProps {
  onReplayIntro?: () => void;
}

export function Footer({ onReplayIntro }: FooterProps) {
  const { language } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-slate-800 bg-slate-950 text-slate-300 py-10 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand & Stack */}
        <div className="flex flex-col items-center md:items-start space-y-1">
          <div className="flex items-center space-x-2.5 rtl:space-x-reverse">
            <NickLogo size={28} />
            <span className="font-mono font-bold text-sm text-white">
              Nick<span className="text-lime">.dev</span>
            </span>
          </div>
          <p className="text-xs text-slate-400 font-mono">
            {language === "fa"
              ? "توسعه‌یافته با Next.js 15 • React 19 • Tailwind CSS"
              : "Engineered with Next.js 15, React 19 & Tailwind CSS"}
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex items-center space-x-4 rtl:space-x-reverse text-slate-300">
          <a
            href={profileData.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="hover:text-white hover:text-lime transition-colors p-1.5"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="hover:text-[#0A66C2] transition-colors p-1.5"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${profileData.email}?subject=Engineering%20Inquiry%20-%20Nick.dev`}
            title={`Email Nick (${profileData.email})`}
            aria-label="Email"
            className="hover:text-lime transition-colors p-1.5"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Back to top & Replay */}
        <div className="flex items-center space-x-3 rtl:space-x-reverse">
          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              aria-label={language === "fa" ? "اجرای مجدد توالی معرفی سیستم" : "Replay System Boot Sequence"}
              title={language === "fa" ? "اجرای مجدد توالی معرفی سیستم" : "Replay System Boot Sequence"}
              className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-xs text-slate-400 hover:text-lime font-mono transition-all shadow-sm cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-lime shrink-0" />
              <span className="hidden sm:inline">
                {language === "fa" ? "اجرای مجدد بوت" : "Replay Boot"}
              </span>
            </button>
          )}

          <span className="text-xs text-slate-400 font-mono">
            © 2026 Nick. {language === "fa" ? "تمامی حقوق محفوظ است." : "All rights reserved."}
          </span>
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-lime transition-all shadow-sm cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
