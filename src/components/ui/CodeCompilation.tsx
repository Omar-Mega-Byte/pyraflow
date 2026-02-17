"use client";

import React, { useEffect, useState } from "react";

/**
 * CodeCompilation — A tiny, minimal scroll-progress indicator
 * in the bottom-right corner. Shows abstract "compilation" effect
 * as user scrolls: small glowing bar + status text.
 * Absolutely minimal footprint — no real code displayed.
 */

export default function CodeCompilation() {
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (docH <= 0) return;
      setScrollPct(Math.min(window.scrollY / docH, 1));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const pct = Math.round(scrollPct * 100);
  const phase =
    pct < 20 ? "Initializing" :
    pct < 45 ? "Compiling" :
    pct < 70 ? "Linking" :
    pct < 90 ? "Optimizing" :
    "Build Complete";

  const isComplete = pct >= 90;

  // Don't render until user has scrolled a bit
  if (pct < 3) return null;

  return (
    <div
      className="fixed bottom-6 right-6 z-30 hidden md:flex items-center gap-2.5 pointer-events-none select-none"
      style={{ direction: "ltr" }}
    >
      {/* Tiny compilation status */}
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 dark:bg-dark-800/80 backdrop-blur-sm border border-gray-300/60 dark:border-dark-600/50">
        {/* Pulsing dot */}
        <div
          className={`w-1.5 h-1.5 rounded-full transition-colors duration-500 ${
            isComplete ? "bg-green-400 shadow-[0_0_6px_rgba(74,222,128,0.6)]" : "bg-neon-400 animate-pulse shadow-[0_0_4px_rgba(250,204,21,0.4)]"
          }`}
        />

        {/* Status label */}
        <span
          className={`text-[10px] font-mono tracking-wider transition-colors duration-500 ${
            isComplete ? "text-green-500/80 dark:text-green-400/80" : "text-gray-700 dark:text-gray-400"
          }`}
        >
          {phase}
        </span>

        {/* Mini progress bar */}
        <div className="w-12 h-[3px] rounded-full bg-gray-300/70 dark:bg-dark-600/40 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              isComplete
                ? "bg-green-400"
                : "bg-gradient-to-r from-neon-400/60 to-neon-400"
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>

        {/* Percentage */}
        <span
          className={`text-[10px] font-mono tabular-nums transition-colors duration-500 ${
            isComplete ? "text-green-500/80 dark:text-green-400/80" : "text-gray-700 dark:text-gray-400"
          }`}
        >
          {pct}%
        </span>
      </div>

      {/* Success checkmark when complete */}
      {isComplete && (
        <span className="text-green-400/70 text-xs font-mono animate-fade-in">✓</span>
      )}
    </div>
  );
}
