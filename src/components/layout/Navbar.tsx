"use client";

import React, { useState, useEffect } from "react";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";
import { Sun, Moon, Globe, Menu, X, Triangle, Compass } from "lucide-react";
import content from "@/data/content.json";

/**
 * Navbar - Fixed navigation with glassmorphism, animated glow underlines,
 * and smooth animated theme toggle.
 */
interface NavbarProps {
  onOpenPath?: () => void;
}

export default function Navbar({ onOpenPath }: NavbarProps) {
  const { isDark, toggleTheme } = useTheme();
  const { language, toggleLanguage, isArabic, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");

  const nav = content.nav;

  // Track scroll for glassmorphism + active section
  useEffect(() => {
    const sections = ["hero", "services", "portfolio", "dashboard", "about", "contact"];
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      // Determine active section
      let current = "#hero";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          current = `#${id}`;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#hero", label: t(nav.home.en, nav.home.ar) },
    { href: "#services", label: t(nav.services.en, nav.services.ar) },
    { href: "#portfolio", label: t(nav.portfolio.en, nav.portfolio.ar) },
    { href: "#dashboard", label: t(nav.dashboard.en, nav.dashboard.ar) },
    { href: "#about", label: t(nav.about.en, nav.about.ar) },
    { href: "#contact", label: t(nav.contact.en, nav.contact.ar) },
  ];

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-500
        ${scrolled
          ? "bg-white/70 dark:bg-dark-900/70 backdrop-blur-2xl shadow-lg shadow-neon-400/5 border-b border-white/10 dark:border-neon-400/10"
          : "bg-transparent"
        }
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={() => scrollTo("#hero")}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="relative w-9 h-9 flex items-center justify-center">
              <Triangle
                className="w-8 h-8 text-neon-400 fill-neon-400/20 group-hover:fill-neon-400/40 transition-all duration-500 group-hover:rotate-[20deg] group-hover:scale-110"
                strokeWidth={2}
              />
              {/* Logo glow */}
              <div className="absolute inset-0 rounded-full bg-neon-400/0 group-hover:bg-neon-400/10 blur-lg transition-all duration-500" />
            </div>
            {isArabic ? (
              <span className="text-xl font-bold text-dark-900 dark:text-white font-arabic">
                <span className="text-neon-400">بيرا</span>فلو
              </span>
            ) : (
              <span className="text-xl font-bold text-dark-900 dark:text-white tracking-tight">
                Pyra<span className="text-neon-400">Flow</span>
              </span>
            )}
          </button>

          {/* Desktop Nav Links with glow underlines */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="nav-link-glow relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 cursor-pointer group"
              >
                <span
                  className={`relative z-10 transition-colors duration-300 ${
                    activeSection === link.href
                      ? "text-neon-500 dark:text-neon-400"
                      : "text-gray-600 dark:text-gray-300 group-hover:text-neon-500 dark:group-hover:text-neon-400"
                  }`}
                >
                  {link.label}
                </span>
                {/* Glow underline - expands from center */}
                <span
                  className={`absolute bottom-0 left-1/2 h-[2px] bg-gradient-to-r from-neon-400/0 via-neon-400 to-neon-400/0 rounded-full transition-all duration-500 -translate-x-1/2 ${
                    activeSection === link.href
                      ? "w-3/4 opacity-100 shadow-[0_0_8px_rgba(250,204,21,0.6)]"
                      : "w-0 opacity-0 group-hover:w-3/4 group-hover:opacity-100 group-hover:shadow-[0_0_8px_rgba(250,204,21,0.4)]"
                  }`}
                />
                {/* Subtle bg hover */}
                <span className="absolute inset-0 rounded-lg bg-neon-400/0 group-hover:bg-neon-400/5 transition-all duration-300" />
              </button>
            ))}
          </div>

          {/* Right-side Controls */}
          <div className="flex items-center gap-2">
            {/* Choose Your Path */}
            {onOpenPath && (
              <button
                onClick={onOpenPath}
                className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-neon-400/10 hover:text-neon-500 dark:hover:text-neon-400 transition-all duration-300 cursor-pointer border border-transparent hover:border-neon-400/20"
                aria-label="Choose Your Path"
              >
                <Compass className="w-4 h-4" />
                <span className="hidden md:inline">{t("Your Path", "مسارك")}</span>
              </button>
            )}

            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-neon-400/10 hover:text-neon-500 dark:hover:text-neon-400 transition-all duration-300 cursor-pointer border border-transparent hover:border-neon-400/20"
              aria-label="Toggle Language"
            >
              <Globe className="w-4 h-4" />
              <span>{language === "en" ? "عربي" : "EN"}</span>
            </button>

            {/* Animated Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="relative p-2.5 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-neon-400/10 hover:text-neon-500 dark:hover:text-neon-400 transition-all duration-300 cursor-pointer border border-transparent hover:border-neon-400/20 overflow-hidden"
              aria-label="Toggle Theme"
            >
              <div className="relative w-5 h-5">
                {/* Sun icon - visible in dark mode */}
                <Sun
                  className={`w-5 h-5 absolute inset-0 transition-all duration-500 ${
                    isDark
                      ? "rotate-0 scale-100 opacity-100"
                      : "rotate-90 scale-0 opacity-0"
                  }`}
                />
                {/* Moon icon - visible in light mode */}
                <Moon
                  className={`w-5 h-5 absolute inset-0 transition-all duration-500 ${
                    isDark
                      ? "-rotate-90 scale-0 opacity-0"
                      : "rotate-0 scale-100 opacity-100"
                  }`}
                />
              </div>
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-neon-400/10 transition-all duration-300 cursor-pointer"
              aria-label="Toggle Mobile Menu"
            >
              <div className="relative w-6 h-6">
                <X
                  className={`w-6 h-6 absolute inset-0 transition-all duration-300 ${
                    mobileOpen ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-0 opacity-0"
                  }`}
                />
                <Menu
                  className={`w-6 h-6 absolute inset-0 transition-all duration-300 ${
                    mobileOpen ? "-rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu with slide animation */}
      <div
        className={`
          md:hidden transition-all duration-500 overflow-hidden
          ${mobileOpen ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0"}
          bg-white/90 dark:bg-dark-900/90 backdrop-blur-2xl border-b border-white/10 dark:border-neon-400/10
        `}
      >
        <div className="px-4 py-3 space-y-1">
          {navLinks.map((link, i) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className={`block w-full text-left rtl:text-right px-4 py-3 text-base font-medium rounded-xl transition-all duration-300 cursor-pointer ${
                activeSection === link.href
                  ? "text-neon-500 dark:text-neon-400 bg-neon-400/10"
                  : "text-gray-600 dark:text-gray-300 hover:text-neon-500 dark:hover:text-neon-400 hover:bg-neon-400/5"
              }`}
              style={{ transitionDelay: mobileOpen ? `${i * 50}ms` : "0ms" }}
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
