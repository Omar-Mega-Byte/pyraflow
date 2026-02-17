"use client";

/**
 * PyraFlow – Main Landing Page
 * Composes all sections into a single-page application.
 * Features: Choose Your Path (opens after 5min or via Navbar),
 * Scroll = Code Compilation (tiny indicator), Timeline Climb sidebar,
 * Startup Launch Sequence in Hero.
 * Theme & language persist across reloads via localStorage.
 */

import React, { lazy, Suspense, useState, useEffect, useCallback } from "react";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import DashboardSection from "@/components/sections/DashboardSection";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import ScrollProgress from "@/components/ui/ScrollProgress";

/* Lazy-load heavy components with prefetch disabled for better initial load */
const CustomCursor = lazy(() => import("@/components/ui/CustomCursor"));
const CodeCompilation = lazy(() => import("@/components/ui/CodeCompilation"));
const ClimbTimeline = lazy(() => import("@/components/ui/ClimbTimeline"));
const ChoosePathOverlay = lazy(() => import("@/components/ui/ChoosePathOverlay"));

function AppContent() {
  const [showPathOverlay, setShowPathOverlay] = useState(false);

  // Auto-show path overlay after 5 minutes — but only once ever
  useEffect(() => {
    const alreadyShown = localStorage.getItem("pyraflow-path-shown");
    if (alreadyShown) return; // Never auto-show again

    const timer = setTimeout(() => {
      const alreadyShownNow = localStorage.getItem("pyraflow-path-shown");
      if (!alreadyShownNow) {
        setShowPathOverlay(true);
        localStorage.setItem("pyraflow-path-shown", "true");
      }
    }, 5 * 60 * 1000); // 5 minutes

    return () => clearTimeout(timer);
  }, []);

  const openPathOverlay = useCallback(() => {
    setShowPathOverlay(true);
    // Mark as shown so auto-timer doesn't fire again
    localStorage.setItem("pyraflow-path-shown", "true");
  }, []);

  const closePathOverlay = useCallback(() => {
    setShowPathOverlay(false);
  }, []);

  return (
    <div className="min-h-screen bg-light-100 dark:bg-dark-900" style={{ transition: "background-color 0.7s ease" }}>
      {/* Choose Your Path — overlay (opened by Navbar button or after 5min) */}
      {showPathOverlay && (
        <Suspense fallback={null}>
          <ChoosePathOverlay onClose={closePathOverlay} />
        </Suspense>
      )}

      {/* Scroll Progress Bar */}
      <ScrollProgress />

      {/* Custom Cursor (desktop only, lazy-loaded) */}
      <Suspense fallback={null}>
        <CustomCursor />
      </Suspense>

      {/* Scroll = Code Compilation tiny indicator (desktop only) */}
      <Suspense fallback={null}>
        <CodeCompilation />
      </Suspense>

      {/* Climb Timeline sidebar */}
      <Suspense fallback={null}>
        <ClimbTimeline />
      </Suspense>

      {/* Fixed Navigation — pass callback to open path overlay */}
      <Navbar onOpenPath={openPathOverlay} />

      {/* Page Sections */}
      <main>
        <HeroSection />
        <ServicesSection />
        <PortfolioSection />
        <DashboardSection />
        <AboutSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default function Home() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}
