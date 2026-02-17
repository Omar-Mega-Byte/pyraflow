"use client";

import React, { useEffect, useState } from "react";

/**
 * ScrollProgress - A neon-glowing progress bar fixed at the very top of the page.
 * Width tracks how far the user has scrolled. GPU-accelerated with will-change.
 */
export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollTop = window.scrollY;
          const docHeight = document.documentElement.scrollHeight - window.innerHeight;
          const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
          setProgress(pct);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent pointer-events-none">
      <div
        className="h-full bg-gradient-to-r from-neon-400 via-neon-300 to-neon-500 will-change-transform origin-left"
        style={{
          transform: `scaleX(${progress / 100})`,
          boxShadow:
            progress > 0
              ? "0 0 8px rgba(250,204,21,0.6), 0 0 20px rgba(250,204,21,0.3)"
              : "none",
          transition: "none", // no transition → silky raw tracking
        }}
      />
    </div>
  );
}
