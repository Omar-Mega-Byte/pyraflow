"use client";

import React from "react";

/**
 * GlowBorder - Wraps children with an animated gradient border that slowly sweeps.
 * The "expensive/luxury" slow gradient animation. Uses a conic-gradient rotating pseudo-element.
 */
interface GlowBorderProps {
  children: React.ReactNode;
  className?: string;
  borderRadius?: string;
  glowColor?: string;
  speed?: string; // CSS animation duration, e.g. "6s"
}

export default function GlowBorder({
  children,
  className = "",
  borderRadius = "1rem",
  speed = "6s",
}: GlowBorderProps) {
  return (
    <div
      className={`glow-border-wrapper ${className}`}
      style={
        {
          "--glow-speed": speed,
          "--glow-radius": borderRadius,
          position: "relative",
          borderRadius,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
