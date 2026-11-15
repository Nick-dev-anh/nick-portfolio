"use client";

import React, { useState } from "react";
import { Mail, Check, Github, Linkedin, ArrowUpRight, MapPin, Clock } from "lucide-react";
import { profileData } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";
import { CardTilt } from "@/components/animation/CardTilt";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/animation/Reveal";

export function ContactForm() {
  const [copied, setCopied] = useState(false);
  const { t, isRTL } = useLanguage();

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(profileData.email);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = profileData.email;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        textArea.remove();
      }
    } catch {
      // Fallback
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-16 md:py-24 border-t border-slate-500/40 dark:border-obsidian-border/70 relative">
      {/* Background glow */}
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] bg-lime/5 blur-[120px] pointer-events-none rounded-full" />

      {/* Copy Email Toast Floating Alert */}
      {copied && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center space-x-3 rtl:space-x-reverse px-4 py-3 rounded-xl bg-slate-950 text-white border border-lime shadow-lime-md backdrop-blur-md animate-in fade-in slide-in-from-bottom-3 duration-200"
        >
          <div className="w-7 h-7 rounded-lg bg-lime/20 border border-lime flex items-center justify-center text-lime">
            <Check className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-mono font-bold text-white">
              {t.contact.copiedText}
            </div>
            <div className="text-[11px] font-mono text-lime font-bold">
              {profileData.email}
            </div>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <Reveal direction="up" className="mb-12">
          <div className="inline-flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-lime px-3 py-1 rounded-full bg-slate-950 dark:bg-lime/10 border border-slate-800 dark:border-lime/20 mb-3 select-none shadow-sm">
            <span>{t.contact.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
            {t.contact.heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-800 dark:text-slate-muted mt-2 max-w-2xl font-medium">
            {t.contact.subheading}
          </p>
        </Reveal>

        {/* Contact Grid with Stagger & 3D Tilt */}
        <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Card 1: Direct Email & 1-Click Copy */}
          <StaggerItem className="h-full">
            <CardTilt maxTilt={3.5} className="h-full">
              <div className="h-full bg-[#c4cfda] dark:bg-obsidian-surface border border-slate-500/50 dark:border-obsidian-border rounded-2xl p-6 flex flex-col justify-between hover:border-slate-600 dark:hover:border-lime/40 transition-all shadow-lg shadow-slate-600/15 dark:shadow-none group">
                <div>
                  <div className="flex items-center space-x-3 rtl:space-x-reverse mb-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-950 text-lime border border-slate-800 dark:bg-lime/10 dark:border-lime/30 flex items-center justify-center shrink-0 shadow-sm">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-950 dark:text-white">{t.contact.emailTitle}</h3>
                      <p className="text-xs text-slate-700 dark:text-slate-muted font-mono font-medium">{profileData.email}</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-800 dark:text-slate-muted leading-relaxed mb-6 font-medium">
                    {t.contact.emailDesc}
                  </p>
                </div>

                <div className="flex items-center space-x-3 rtl:space-x-reverse pt-4 border-t border-slate-500/30 dark:border-obsidian-border/70">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="flex-1 inline-flex items-center justify-center space-x-2 rtl:space-x-reverse px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-black text-white hover:text-lime ring-1 ring-slate-800 dark:ring-0 dark:bg-lime dark:hover:bg-lime-vibrant dark:text-black font-semibold text-xs transition-all shadow-md active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-lime" />
                        <span className="text-lime font-mono">{t.contact.copiedText}</span>
                      </>
                    ) : (
                      <>
                        <Mail className="w-4 h-4 text-lime" />
                        <span>{t.contact.copyEmailBtn}</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`mailto:${profileData.email}`}
                    className="p-2.5 rounded-xl bg-slate-950 hover:bg-black text-white hover:text-lime border border-slate-800 text-xs font-mono shadow-sm transition-all"
                    aria-label="Send Email via mail client"
                  >
                    <ArrowUpRight className="w-4 h-4 rtl:rotate-180" />
                  </a>
                </div>
              </div>
            </CardTilt>
          </StaggerItem>

          {/* Card 2: LinkedIn */}
          <StaggerItem className="h-full">
            <CardTilt maxTilt={3.5} className="h-full">
              <div className="h-full bg-[#c4cfda] dark:bg-obsidian-surface border border-slate-500/50 dark:border-obsidian-border rounded-2xl p-6 flex flex-col justify-between hover:border-slate-600 dark:hover:border-lime/40 transition-all shadow-lg shadow-slate-600/15 dark:shadow-none group">
                <div>
                  <div className="flex items-center space-x-3 rtl:space-x-reverse mb-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-950 text-lime border border-slate-800 flex items-center justify-center group-hover:text-lime transition-colors shrink-0 shadow-sm">
                      <Linkedin className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-950 dark:text-white">{t.contact.linkedinTitle}</h3>
                      <p className="text-xs text-slate-700 dark:text-slate-muted font-mono font-medium">/in/nick-dev-anh</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-800 dark:text-slate-muted leading-relaxed mb-6 font-medium">
                    {t.contact.linkedinDesc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-500/30 dark:border-obsidian-border/70">
                  <a
                    href={profileData.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center space-x-2 rtl:space-x-reverse px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-black text-white hover:text-[#0A66C2] border border-slate-800 font-semibold text-xs transition-all shadow-sm"
                  >
                    <span>{t.contact.linkedinBtn}</span>
                    <ArrowUpRight className="w-4 h-4 text-lime rtl:rotate-180" />
                  </a>
                </div>
              </div>
            </CardTilt>
          </StaggerItem>

          {/* Card 3: GitHub */}
          <StaggerItem className="h-full">
            <CardTilt maxTilt={3.5} className="h-full">
              <div className="h-full bg-[#c4cfda] dark:bg-obsidian-surface border border-slate-500/50 dark:border-obsidian-border rounded-2xl p-6 flex flex-col justify-between hover:border-slate-600 dark:hover:border-lime/40 transition-all shadow-lg shadow-slate-600/15 dark:shadow-none group">
                <div>
                  <div className="flex items-center space-x-3 rtl:space-x-reverse mb-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-950 text-lime border border-slate-800 flex items-center justify-center group-hover:text-lime transition-colors shrink-0 shadow-sm">
                      <Github className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-950 dark:text-white">{t.contact.githubTitle}</h3>
                      <p className="text-xs text-slate-700 dark:text-slate-muted font-mono font-medium">@Nick-dev-anh</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-800 dark:text-slate-muted leading-relaxed mb-6 font-medium">
                    {t.contact.githubDesc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-500/30 dark:border-obsidian-border/70">
                  <a
                    href={profileData.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center space-x-2 rtl:space-x-reverse px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-black text-white hover:text-lime border border-slate-800 font-semibold text-xs transition-all shadow-sm"
                  >
                    <span>{t.contact.githubBtn}</span>
                    <ArrowUpRight className="w-4 h-4 text-lime rtl:rotate-180" />
                  </a>
                </div>
              </div>
            </CardTilt>
          </StaggerItem>

        </StaggerContainer>

        {/* Bottom Status & Response Guarantee Banner */}
        <Reveal direction="up" delay={0.15}>
          <div className="mt-8 p-4 sm:p-5 rounded-2xl bg-slate-950 text-slate-300 border border-slate-800 dark:bg-obsidian-surface dark:text-slate-muted dark:border-obsidian-border flex flex-wrap items-center justify-between gap-4 text-xs font-mono shadow-xl">
            <div className="flex items-center space-x-2.5 rtl:space-x-reverse">
              <span className="w-2.5 h-2.5 rounded-full bg-lime animate-pulse"></span>
              <span className="text-white font-bold">{t.contact.bannerStatus}</span>
              <span>{t.contact.bannerScope}</span>
            </div>

            <div className="flex items-center space-x-6 rtl:space-x-reverse">
              <div className="flex items-center space-x-1.5 rtl:space-x-reverse">
                <Clock className="w-3.5 h-3.5 text-lime" />
                <span>{t.contact.bannerResponse}</span>
              </div>
              <div className="flex items-center space-x-1.5 rtl:space-x-reverse">
                <MapPin className="w-3.5 h-3.5 text-lime" />
                <span>{t.contact.bannerLocation}</span>
              </div>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
