"use client";

import React from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";

/**
 * SectionWrapper - Reusable section container with consistent spacing,
 * optional gradient background, and scroll-reveal animation.
 */
interface SectionWrapperProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  gradient?: boolean;
}

export default function SectionWrapper({
  children,
  id,
  className = "",
  gradient = false,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`
        relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden
        ${gradient
          ? "bg-gradient-to-b from-white via-gray-50 to-neon-50 dark:from-dark-800 dark:via-dark-900 dark:to-dark-800"
          : ""
        }
        ${className}
      `}
    >
      <ScrollReveal>
        <div className="max-w-7xl mx-auto relative z-10">{children}</div>
      </ScrollReveal>
    </section>
  );
}
