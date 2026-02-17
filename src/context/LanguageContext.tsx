"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

/**
 * LanguageContext provides English/Arabic bilingual support.
 * Handles RTL/LTR layout direction and font family switching.
 */
type Language = "en" | "ar";

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  isArabic: boolean;
  t: (en: string, ar: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  const [mounted, setMounted] = useState(false);

  // Initialize language from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("pyraflow-lang") as Language | null;
    if (stored === "en" || stored === "ar") {
      setLanguage(stored);
    }
    // Set initial font class
    const root = document.documentElement;
    const lang = stored || "en";
    if (lang === "ar") {
      root.classList.add("font-arabic");
      root.classList.remove("font-sans");
    } else {
      root.classList.add("font-sans");
      root.classList.remove("font-arabic");
    }
    setMounted(true);
  }, []);

  // Apply RTL/LTR direction and font to <html>
  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    root.dir = language === "ar" ? "rtl" : "ltr";
    root.lang = language;

    if (language === "ar") {
      root.classList.add("font-arabic");
      root.classList.remove("font-sans");
    } else {
      root.classList.add("font-sans");
      root.classList.remove("font-arabic");
    }

    localStorage.setItem("pyraflow-lang", language);
  }, [language, mounted]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "ar" : "en"));
  };

  /** Helper to pick the right translation string */
  const t = (en: string, ar: string) => (language === "en" ? en : ar);

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, isArabic: language === "ar", t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within a LanguageProvider");
  return context;
}
