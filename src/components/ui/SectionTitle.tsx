"use client";

import React from "react";

/**
 * SectionTitle - Consistent section heading with neon accent underline.
 * Supports bilingual text through the t() helper.
 */
interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export default function SectionTitle({
  title,
  subtitle,
  centered = true,
  className = "",
}: SectionTitleProps) {
  return (
    <div className={`mb-16 ${centered ? "text-center" : ""} ${className}`}>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-dark-900 dark:text-white mb-4">
        {title}
        <span className="block w-20 h-1 bg-gradient-to-r from-neon-400 to-neon-500 rounded-full mt-4 mx-auto" />
      </h2>
      {subtitle && (
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mt-4">
          {subtitle}
        </p>
      )}
    </div>
  );
}
