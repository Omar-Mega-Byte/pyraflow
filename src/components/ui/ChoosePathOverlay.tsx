"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { Rocket, Building2, GraduationCap, ArrowRight, ArrowLeft, X } from "lucide-react";
import Link from "next/link";

/**
 * ChoosePathOverlay — "What are you building?" overlay.
 * Not shown on load. Triggered by Navbar button OR auto after 5 min.
 * Each path links to a dedicated page with tons of content.
 * Fully bilingual EN/AR.
 */

const paths = [
  {
    id: "startup",
    href: "/path/startup",
    icon: Rocket,
    title: { en: "Startup", ar: "شركة ناشئة" },
    description: {
      en: "Move fast. Ship faster. Scale smart. We partner with founders to turn bold ideas into production-ready MVPs.",
      ar: "تحرك بسرعة. أطلق أسرع. توسع بذكاء. نتشارك مع المؤسسين لتحويل الأفكار الجريئة إلى منتجات جاهزة.",
    },
    gradient: "from-neon-400 to-yellow-300",
    hoverBorder: "hover:border-neon-400/30",
  },
  {
    id: "enterprise",
    href: "/path/enterprise",
    icon: Building2,
    title: { en: "Enterprise", ar: "مؤسسة" },
    description: {
      en: "Robust systems. Enterprise-grade security. Infinite scale. Mission-critical solutions for demanding organizations.",
      ar: "أنظمة متينة. أمان على مستوى المؤسسات. توسع لا نهائي. حلول حرجة للمؤسسات الأكثر تطلباً.",
    },
    gradient: "from-blue-400 to-cyan-300",
    hoverBorder: "hover:border-blue-400/30",
  },
  {
    id: "student",
    href: "/path/student",
    icon: GraduationCap,
    title: { en: "Student Project", ar: "مشروع طلابي" },
    description: {
      en: "Learn by building. From idea to demo. We help students build impressive projects while learning real-world skills.",
      ar: "تعلّم بالبناء. من الفكرة إلى العرض. نساعد الطلاب في بناء مشاريع مبهرة مع تعلم مهارات حقيقية.",
    },
    gradient: "from-emerald-400 to-green-300",
    hoverBorder: "hover:border-emerald-400/30",
  },
];

interface ChoosePathOverlayProps {
  onClose: () => void;
}

export default function ChoosePathOverlay({ onClose }: ChoosePathOverlayProps) {
  const { t, isArabic } = useLanguage();
  const { isDark } = useTheme();
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const [exiting, setExiting] = useState(false);

  const handleClose = () => {
    setExiting(true);
    setTimeout(onClose, 400);
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center transition-all duration-500 ${
        exiting ? "opacity-0 scale-105" : "opacity-100 scale-100"
      }`}
      style={{
        background: isDark
          ? "radial-gradient(ellipse at center, rgba(17,17,17,0.97) 0%, rgba(7,7,7,0.99) 100%)"
          : "radial-gradient(ellipse at center, rgba(250,250,250,0.97) 0%, rgba(245,245,245,0.99) 100%)"
      }}
    >
      {/* Close button */}
      <button
        onClick={handleClose}
        className="absolute top-6 right-6 z-10 p-3 rounded-xl text-gray-500 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200/60 dark:hover:bg-white/10 transition-all cursor-pointer"
        aria-label="Close"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-neon-400/20 dark:bg-neon-400/15"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${4 + Math.random() * 6}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-4xl w-full px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-400/10 border border-neon-400/20 mb-6">
            <div className="w-2 h-2 rounded-full bg-neon-400 animate-pulse" />
            <span className="text-neon-400 font-mono text-xs tracking-widest uppercase">PyraFlow</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
            {t("What are you building?", "ماذا تبني؟")}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-xl mx-auto">
            {t(
              "Choose your path to see how we can help.",
              "اختر مسارك لترى كيف يمكننا مساعدتك."
            )}
          </p>
        </div>

        {/* Path Cards — link to dedicated pages */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {paths.map((path) => {
            const Icon = path.icon;
            const isHovered = hoveredPath === path.id;
            return (
              <Link
                key={path.id}
                href={path.href}
                onClick={handleClose}
                onMouseEnter={() => setHoveredPath(path.id)}
                onMouseLeave={() => setHoveredPath(null)}
                className={`path-card group p-8 rounded-2xl bg-white/60 dark:bg-dark-800/60 border border-gray-300/50 dark:border-dark-600/50 text-center backdrop-blur-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-neon-400/30 block transition-all duration-300 ${path.hoverBorder}`}
              >
                {/* Icon */}
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-all duration-500 ${
                    isHovered
                      ? `bg-gradient-to-br ${path.gradient} shadow-lg`
                      : "bg-gray-100 dark:bg-dark-700/80"
                  }`}
                >
                  <Icon
                    className={`w-8 h-8 transition-colors duration-300 ${
                      isHovered ? "text-dark-900" : "text-gray-400"
                    }`}
                  />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-neon-600 dark:group-hover:text-neon-400 transition-colors duration-300">
                  {t(path.title.en, path.title.ar)}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 dark:text-gray-500 group-hover:text-gray-900 dark:group-hover:text-gray-300 transition-colors duration-300 mb-4 leading-relaxed">
                  {t(path.description.en, path.description.ar)}
                </p>

                {/* Arrow */}
                <div className={`inline-flex items-center gap-1 text-xs font-medium transition-all duration-300 ${
                  isHovered ? "text-neon-600 dark:text-neon-400 translate-x-0 opacity-100" : "text-gray-400 dark:text-gray-600 -translate-x-2 opacity-0"
                }`}>
                  {t("Explore", "استكشف")}
                  {isArabic ? <ArrowLeft className="w-3 h-3" /> : <ArrowRight className="w-3 h-3" />}
                </div>
              </Link>
            );
          })}
        </div>

        {/* Skip / close option */}
        <div className="text-center mt-8">
          <button
            onClick={handleClose}
            className="text-sm text-gray-500 dark:text-gray-600 hover:text-gray-900 dark:hover:text-gray-400 transition-colors duration-300 cursor-pointer"
          >
            {t("Close — Just explore the site", "إغلاق — استكشف الموقع مباشرة")}
          </button>
        </div>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-6 left-6 w-16 h-16 border-t border-l border-neon-400/10 rounded-tl-2xl" />
      <div className="absolute top-6 right-6 w-16 h-16 border-t border-r border-neon-400/10 rounded-tr-2xl" />
      <div className="absolute bottom-6 left-6 w-16 h-16 border-b border-l border-neon-400/10 rounded-bl-2xl" />
      <div className="absolute bottom-6 right-6 w-16 h-16 border-b border-r border-neon-400/10 rounded-br-2xl" />
    </div>
  );
}
