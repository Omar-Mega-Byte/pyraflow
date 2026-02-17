"use client";

import React, { Suspense, useEffect, useRef, useState, useCallback } from "react";
import { useLanguage } from "@/context/LanguageContext";
import GlossyButton from "@/components/ui/GlossyButton";
import content from "@/data/content.json";
import dynamic from "next/dynamic";
import { ArrowRight, ArrowLeft, ChevronDown, Terminal, Cpu, Wifi, Shield, CheckCircle2, Rocket } from "lucide-react";

/* Lazy-load FloatingShapes so Three.js is only loaded client-side */
const FloatingShapes = dynamic(() => import("@/components/three/FloatingShapes"), {
  ssr: false,
  loading: () => null,
});

const techPills = [
  { en: "Backend Engineering", ar: "هندسة الأنظمة الخلفية" },
  { en: "System Architecture", ar: "هندسة معمارية الأنظمة" },
  { en: "QA Automation", ar: "أتمتة ضمان الجودة" },
  { en: "Performance Testing", ar: "اختبارات الأداء" },
  { en: "AI Solutions", ar: "حلول الذكاء الاصطناعي" },
  { en: "Intelligent Automation", ar: "الأتمتة الذكية" },
  { en: "Cloud Infrastructure", ar: "البنية السحابية" },
  { en: "DevOps", ar: "ديف أوبس" },
];

/* ============================================================
   Enhanced Boot Sequence — cinematic Startup Launch Sequence
   ============================================================ */
const bootModules = [
  { icon: Terminal, label: "Core Engine", status: "Loaded", delay: 300 },
  { icon: Cpu, label: "Render Pipeline", status: "Compiled", delay: 700 },
  { icon: Wifi, label: "Service Mesh", status: "Connected", delay: 1100 },
  { icon: Shield, label: "Security Layer", status: "Verified", delay: 1500 },
  { icon: CheckCircle2, label: "Diagnostics", status: "Passed", delay: 1900 },
  { icon: Rocket, label: "Interface", status: "Deployed", delay: 2300 },
];

export default function HeroSection() {
  const { t, isArabic } = useLanguage();
  const hero = content.hero;
  const ArrowIcon = isArabic ? ArrowLeft : ArrowRight;
  const containerRef = useRef<HTMLElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  /* ---- Boot Sequence State ---- */
  const [bootPhase, setBootPhase] = useState<"boot" | "modules" | "launch" | "ready">("boot");
  const [loadedModules, setLoadedModules] = useState(0);
  const [progress, setProgress] = useState(0);
  const [typedText, setTypedText] = useState("");

  // Typewriter for initial line
  useEffect(() => {
    const fullText = "> Initializing PyraFlow v2.0...";
    let idx = 0;
    const typeTimer = setInterval(() => {
      idx++;
      setTypedText(fullText.slice(0, idx));
      if (idx >= fullText.length) {
        clearInterval(typeTimer);
        setTimeout(() => setBootPhase("modules"), 400);
      }
    }, 35);
    return () => clearInterval(typeTimer);
  }, []);

  // Module loading sequence
  useEffect(() => {
    if (bootPhase !== "modules") return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    bootModules.forEach((mod, i) => {
      timers.push(setTimeout(() => setLoadedModules(i + 1), mod.delay));
    });
    timers.push(setTimeout(() => setBootPhase("launch"), 2600));
    return () => timers.forEach(clearTimeout);
  }, [bootPhase]);

  // Progress bar in launch phase
  useEffect(() => {
    if (bootPhase !== "launch") return;
    let p = 0;
    const interval = setInterval(() => {
      p += 3;
      setProgress(Math.min(p, 100));
      if (p >= 100) {
        clearInterval(interval);
        setTimeout(() => setBootPhase("ready"), 500);
      }
    }, 25);
    return () => clearInterval(interval);
  }, [bootPhase]);

  // Mouse parallax for content
  const handleMouseMove = useCallback((e: MouseEvent) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    setMousePos({
      x: (e.clientX - cx) / cx,
      y: (e.clientY - cy) / cy,
    });
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* ===== Subtle Gradient Mesh Background ===== */}
      <div className="absolute inset-0 bg-white dark:bg-dark-900 transition-colors duration-700">
        <div
          className="absolute w-[400px] h-[400px] rounded-full opacity-15 dark:opacity-10 blur-[140px]"
          style={{
            top: "15%",
            left: "25%",
            background: "linear-gradient(135deg, #FACC15 0%, #EAB308 100%)",
            backgroundSize: "400% 400%",
            animation: "gradient-mesh 14s ease-in-out infinite",
          }}
        />
        <div
          className="absolute w-[300px] h-[300px] rounded-full opacity-10 dark:opacity-[0.06] blur-[100px]"
          style={{
            bottom: "20%",
            right: "20%",
            background: "linear-gradient(225deg, #FDE047 0%, #FACC15 100%)",
            backgroundSize: "400% 400%",
            animation: "gradient-mesh 18s ease-in-out infinite reverse",
          }}
        />
      </div>

      {/* Floating 3D Shapes Background */}
      <Suspense fallback={null}>
        <FloatingShapes />
      </Suspense>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02] dark:opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(250,204,21,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(250,204,21,0.2) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* ===== ENHANCED BOOT SEQUENCE OVERLAY ===== */}
      <div
        className={`absolute inset-0 z-30 flex items-center justify-center transition-all duration-700 ${
          bootPhase === "ready" ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
        style={{ background: "radial-gradient(ellipse at center, #111111 0%, #0A0A0A 100%)" }}
      >
        <div className="max-w-md w-full px-6">
          {/* PyraFlow logo top */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 mb-3">
              <div className="w-3 h-3 rounded-full bg-neon-400 animate-pulse shadow-[0_0_12px_rgba(250,204,21,0.6)]" />
              <span className="text-neon-400 font-mono text-xs tracking-[0.3em] uppercase">PyraFlow System</span>
              <div className="w-3 h-3 rounded-full bg-neon-400 animate-pulse shadow-[0_0_12px_rgba(250,204,21,0.6)]" />
            </div>
          </div>

          {/* Typewriter line */}
          <div className="font-mono text-sm text-neon-400 mb-6 h-6">
            {typedText}
            <span className="animate-pulse text-neon-300">█</span>
          </div>

          {/* Module loading cards */}
          {bootPhase !== "boot" && (
            <div className="space-y-2 mb-6">
              {bootModules.map((mod, i) => {
                const Icon = mod.icon;
                const isLoaded = i < loadedModules;
                return (
                  <div
                    key={i}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-lg border transition-all duration-500 ${
                      isLoaded
                        ? "bg-neon-400/5 border-neon-400/20"
                        : "bg-dark-800/50 border-dark-700/50 opacity-30"
                    }`}
                    style={{ transitionDelay: isLoaded ? "0ms" : "0ms" }}
                  >
                    <Icon className={`w-4 h-4 transition-colors duration-300 ${isLoaded ? "text-neon-400" : "text-dark-600"}`} />
                    <span className={`font-mono text-xs flex-1 transition-colors duration-300 ${isLoaded ? "text-gray-300" : "text-dark-600"}`}>
                      {mod.label}
                    </span>
                    <span className={`font-mono text-xs transition-all duration-300 ${isLoaded ? "text-green-400" : "text-dark-600"}`}>
                      {isLoaded ? mod.status : "Waiting..."}
                    </span>
                    {isLoaded && <span className="text-green-400 text-xs">✓</span>}
                  </div>
                );
              })}
            </div>
          )}

          {/* Launch progress */}
          {bootPhase === "launch" && (
            <div className="space-y-3 animate-fade-in">
              <div className="flex justify-between items-center">
                <span className="font-mono text-xs text-neon-400 flex items-center gap-2">
                  <Rocket className="w-3.5 h-3.5" />
                  Launching...
                </span>
                <span className="font-mono text-xs text-neon-400 tabular-nums">{progress}%</span>
              </div>
              <div className="w-full h-1.5 bg-dark-700 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-none"
                  style={{
                    width: `${progress}%`,
                    background: "linear-gradient(90deg, #FACC15, #FDE047, #FACC15)",
                    boxShadow: "0 0 12px rgba(250,204,21,0.5)",
                  }}
                />
              </div>
              {progress >= 100 && (
                <div className="text-center font-mono text-sm text-neon-400 font-bold animate-pulse mt-2">
                  System Online ▸
                </div>
              )}
            </div>
          )}
        </div>

        {/* Decorative corner brackets */}
        <div className="absolute top-8 left-8 w-12 h-12 border-t-2 border-l-2 border-neon-400/20 rounded-tl-lg" />
        <div className="absolute top-8 right-8 w-12 h-12 border-t-2 border-r-2 border-neon-400/20 rounded-tr-lg" />
        <div className="absolute bottom-8 left-8 w-12 h-12 border-b-2 border-l-2 border-neon-400/20 rounded-bl-lg" />
        <div className="absolute bottom-8 right-8 w-12 h-12 border-b-2 border-r-2 border-neon-400/20 rounded-br-lg" />
      </div>

      {/* ===== Main Content with mouse parallax ===== */}
      <div
        className={`relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto transition-all duration-700 ${
          bootPhase === "ready" ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
        style={{
          transform: bootPhase === "ready"
            ? `translate(${mousePos.x * 10}px, ${mousePos.y * 6}px)`
            : undefined,
          transition: bootPhase === "ready"
            ? "transform 0.4s cubic-bezier(0.33,1,0.68,1)"
            : "opacity 0.7s, transform 0.7s",
        }}
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-400/10 border border-neon-400/20 text-neon-600 dark:text-neon-400 text-sm font-medium mb-8 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-neon-400 animate-pulse" />
          {t("Software House • Est. 2026", "شركة برمجيات • تأسست 2026")}
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-dark-900 dark:text-white leading-tight tracking-tight mb-6">
          {t(hero.title.en, hero.title.ar).split(" ").map((word, i) => (
            <span key={i}>
              {i === 2 || i === 1 ? (
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-400 to-neon-500">
                  {word}{" "}
                </span>
              ) : (
                <>{word} </>
              )}
            </span>
          ))}
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          {t(hero.subtitle.en, hero.subtitle.ar)}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <GlossyButton
            variant="primary"
            size="lg"
            glow
            glowIntensity="soft"
            onClick={() =>
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            {t(hero.cta.en, hero.cta.ar)}
            <ArrowIcon className="w-5 h-5" />
          </GlossyButton>

          <GlossyButton
            variant="outline"
            size="lg"
            onClick={() =>
              document.querySelector("#portfolio")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            {t(hero.ctaSecondary.en, hero.ctaSecondary.ar)}
          </GlossyButton>
        </div>
      </div>

      {/* ===== Tech Stack Marquee — truly looping with duplicated track ===== */}
      <div
        className={`absolute bottom-20 left-0 right-0 overflow-hidden pointer-events-none transition-opacity duration-700 ${
          bootPhase === "ready" ? "opacity-100" : "opacity-0"
        }`}
        style={{ direction: "ltr" }}
      >
        <div className="marquee-track">
          <div className="marquee-content">
            {[...techPills, ...techPills].map((tech, i) => (
              <span
                key={`a-${i}`}
                className="inline-flex items-center mx-3 px-4 py-1.5 text-xs font-medium rounded-full bg-white/60 dark:bg-dark-700/40 backdrop-blur-sm text-gray-600 dark:text-gray-400 border border-gray-200/50 dark:border-neon-400/10 shadow-sm"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-neon-400 mr-2 opacity-60" />
                {t(tech.en, tech.ar)}
              </span>
            ))}
          </div>
          <div className="marquee-content" aria-hidden="true">
            {[...techPills, ...techPills].map((tech, i) => (
              <span
                key={`b-${i}`}
                className="inline-flex items-center mx-3 px-4 py-1.5 text-xs font-medium rounded-full bg-white/60 dark:bg-dark-700/40 backdrop-blur-sm text-gray-600 dark:text-gray-400 border border-gray-200/50 dark:border-neon-400/10 shadow-sm"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-neon-400 mr-2 opacity-60" />
                {t(tech.en, tech.ar)}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-10 transition-opacity duration-700 ${
          bootPhase === "ready" ? "opacity-100 animate-bounce" : "opacity-0"
        }`}
      >
        <ChevronDown className="w-6 h-6 text-neon-400" />
      </div>
    </section>
  );
}
