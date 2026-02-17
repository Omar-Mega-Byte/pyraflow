"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";

/**
 * CustomCursor - A subtle glowing dot that follows the mouse.
 * Only rendered on devices with a pointer (no touch).
 * Uses requestAnimationFrame for butter-smooth tracking with lerp.
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const dotPos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    mouse.current = { x: e.clientX, y: e.clientY };
    if (!visible) setVisible(true);
  }, [visible]);

  useEffect(() => {
    // Skip on touch devices
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) return;

    document.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", () => setVisible(false));
    document.addEventListener("mouseenter", () => setVisible(true));

    // Detect hovering over interactive elements
    const handleHoverCheck = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.closest("button, a, input, textarea, select, [role='button']");
      setHovering(!!isInteractive);
    };
    document.addEventListener("mouseover", handleHoverCheck, { passive: true });

    // Animation loop
    let raf: number;
    const animate = () => {
      // Lerp for smooth following
      dotPos.current.x += (mouse.current.x - dotPos.current.x) * 0.25;
      dotPos.current.y += (mouse.current.y - dotPos.current.y) * 0.25;
      ringPos.current.x += (mouse.current.x - ringPos.current.x) * 0.12;
      ringPos.current.y += (mouse.current.y - ringPos.current.y) * 0.12;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dotPos.current.x - 4}px, ${dotPos.current.y - 4}px)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringPos.current.x - 18}px, ${ringPos.current.y - 18}px) scale(${hovering ? 1.6 : 1})`;
      }
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleHoverCheck);
    };
  }, [handleMouseMove, hovering]);

  return (
    <>
      {/* Inner dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9999] pointer-events-none mix-blend-difference"
        style={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          backgroundColor: "#FACC15",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.2s",
          willChange: "transform",
        }}
      />
      {/* Outer ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[9998] pointer-events-none"
        style={{
          width: 36,
          height: 36,
          borderRadius: "50%",
          border: "1.5px solid rgba(250,204,21,0.35)",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.2s, width 0.3s, height 0.3s",
          willChange: "transform",
        }}
      />
    </>
  );
}
