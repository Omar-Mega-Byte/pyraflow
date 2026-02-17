"use client";

import React, { useRef, useCallback } from "react";

/**
 * GlossyButton - Magnetic glossy button with neon accents.
 * On hover the button subtly follows the mouse (magnetic effect),
 * lifts up with translateY(-4px), and intensifies its glow.
 */
interface GlossyButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
  glow?: boolean;
  glowIntensity?: "soft" | "strong";
}

export default function GlossyButton({
  children,
  variant = "primary",
  size = "md",
  onClick,
  className = "",
  type = "button",
  glow = false,
  glowIntensity = "strong",
}: GlossyButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    // Magnetic pull - button subtly follows cursor
    btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15 - 4}px) scale(1.04)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    const btn = btnRef.current;
    if (!btn) return;
    btn.style.transform = "translate(0, 0) scale(1)";
  }, []);

  const sizeStyles = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const variantStyles = {
    primary:
      "bg-gradient-to-r from-neon-400 to-neon-500 text-dark-900 hover:from-neon-300 hover:to-neon-400 shadow-lg hover:shadow-neon-400/50 hover:shadow-xl",
    secondary:
      "bg-dark-600 dark:bg-dark-600 text-white hover:bg-dark-500 border border-neon-400/30 hover:border-neon-400/60 shadow-lg hover:shadow-xl",
    outline:
      "bg-transparent border-2 border-neon-400 text-neon-400 hover:bg-neon-400/10 hover:shadow-neon-400/30 shadow-lg hover:shadow-xl",
  };

  const glowClass = glow
    ? glowIntensity === "soft"
      ? "[animation:pulse-neon-soft_2.8s_ease-in-out_infinite]"
      : "animate-pulse-neon"
    : "";

  return (
    <button
      ref={btnRef}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`
        relative overflow-hidden font-semibold rounded-xl
        transition-[box-shadow,background,border-color] duration-300
        active:scale-95 cursor-pointer will-change-transform
        ${sizeStyles[size]} ${variantStyles[variant]}
        ${glowClass}
        ${className}
      `}
      style={{ transition: "transform 0.25s cubic-bezier(0.33,1,0.68,1), box-shadow 0.3s, background 0.3s, border-color 0.3s" }}
    >
      {/* Glossy reflection overlay */}
      <span className="absolute inset-0 bg-gradient-to-b from-white/25 to-transparent pointer-events-none rounded-xl" />
      {/* Shimmer on hover */}
      <span className="absolute inset-0 opacity-0 hover:opacity-100 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none rounded-xl transition-opacity duration-500" />
      <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
    </button>
  );
}
