"use client";

import React, { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

/**
 * ClimbTimeline — A vertical timeline that shows the user's "ascent" 
 * through the site. Each section = a climb stage.
 * Background darkens slightly as user ascends.
 * Final summit glows bright at the top.
 */

const stages = [
  { id: "hero", en: "Home", ar: "الرئيسية", icon: "🏠" },
  { id: "services", en: "Services", ar: "خدماتنا", icon: "⚡" },
  { id: "portfolio", en: "Portfolio", ar: "أعمالنا", icon: "📁" },
  { id: "dashboard", en: "Dashboard", ar: "لوحة التحكم", icon: "📊" },
  { id: "about", en: "About", ar: "من نحن", icon: "👥" },
  { id: "contact", en: "Contact", ar: "تواصل معنا", icon: "✉️" },
];

export default function ClimbTimeline() {
  const { t } = useLanguage();
  const [scrollPct, setScrollPct] = useState(0);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const pct = window.scrollY / docHeight;
      setScrollPct(pct);

      // Determine active stage based on section positions
      const sectionIds = stages.map(s => s.id);
      let current = 0;
      sectionIds.forEach((id, i) => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 200) {
          current = i;
        }
      });
      setActiveStage(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Fixed sidebar climb indicator (desktop only) */}
      <div className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-0">
        {/* Vertical line */}
        <div className="absolute inset-0 flex justify-center pointer-events-none">
          <div className="w-px h-full bg-gradient-to-b from-neon-400/5 via-neon-400/20 to-neon-400/5">
            {/* Progress fill */}
            <div
              className="w-full bg-neon-400/50 transition-all duration-300 rounded-full"
              style={{ height: `${scrollPct * 100}%` }}
            />
          </div>
        </div>

        {/* Stage dots */}
        {stages.map((stage, i) => {
          const isPassed = i <= activeStage;
          const isActive = i === activeStage;
          return (
            <button
              key={stage.id}
              onClick={() => {
                const el = document.getElementById(stage.id);
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="relative z-10 group cursor-pointer my-3"
              title={t(stage.en, stage.ar)}
            >
              {/* Dot */}
              <div
                className={`w-3 h-3 rounded-full border-2 transition-all duration-500 ${
                  isActive
                    ? "bg-neon-400 border-neon-400 scale-125 shadow-[0_0_12px_rgba(250,204,21,0.5)]"
                    : isPassed
                    ? "bg-neon-400/60 border-neon-400/60"
                    : "bg-dark-700 border-dark-600 dark:bg-dark-600 dark:border-dark-500"
                }`}
              />

              {/* Label tooltip */}
              <div
                className={`absolute left-6 top-1/2 -translate-y-1/2 whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 ${
                  isActive
                    ? "opacity-100 translate-x-0 bg-neon-400/10 text-neon-400 border border-neon-400/20"
                    : "opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 bg-dark-800/90 text-gray-400 border border-dark-600/50"
                }`}
              >
                <span className="mr-1.5">{stage.icon}</span>
                {t(stage.en, stage.ar)}
              </div>
            </button>
          );
        })}
      </div>

      {/* Background gradient overlay that darkens as you scroll up (climb) */}
      <div
        className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-500"
        style={{
          background: `linear-gradient(to top, 
            rgba(0,0,0,0) 0%, 
            rgba(0,0,0,${Math.min(scrollPct * 0.15, 0.12)}) 50%,
            rgba(0,0,0,${Math.min(scrollPct * 0.25, 0.2)}) 100%
          )`,
        }}
      />

      {/* Summit glow when at the very top (contact section) */}
      {scrollPct > 0.85 && (
        <div
          className="fixed top-0 left-0 right-0 h-32 pointer-events-none z-0 transition-opacity duration-1000"
          style={{
            background: "radial-gradient(ellipse at top, rgba(250,204,21,0.08) 0%, transparent 70%)",
            opacity: Math.min((scrollPct - 0.85) * 6, 1),
          }}
        />
      )}
    </>
  );
}
