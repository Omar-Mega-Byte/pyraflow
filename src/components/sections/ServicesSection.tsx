"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionTitle from "@/components/ui/SectionTitle";
import content from "@/data/content.json";
import {
  Globe,
  Smartphone,
  Brain,
  Cloud,
  Palette,
  LineChart,
} from "lucide-react";

/**
 * ServicesSection - Responsive grid of service cards with animated
 * gradient glow borders and neon accents.
 */

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe,
  Smartphone,
  Brain,
  Cloud,
  Palette,
  LineChart,
};

export default function ServicesSection() {
  const { t } = useLanguage();
  const services = content.services;

  return (
    <SectionWrapper id="services" gradient>
      <SectionTitle
        title={t(services.title.en, services.title.ar)}
        subtitle={t(services.subtitle.en, services.subtitle.ar)}
      />

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.items.map((service, index) => {
          const Icon = iconMap[service.icon] || Globe;
          return (
            <div key={service.id} className="group">
              {/* Glow border wrapper */}
              <div className="relative p-[1px] rounded-2xl overflow-hidden glow-card-border h-full">
                {/* Animated border gradient */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, #FACC15, #EAB308, #FACC15, transparent)",
                    backgroundSize: "300% 100%",
                    animation: "border-sweep 6s linear infinite",
                  }}
                />

                {/* Card content */}
                <div
                  className="relative h-full p-6 md:p-8 rounded-2xl bg-white/90 dark:bg-dark-700/60 backdrop-blur-sm border border-gray-200/50 dark:border-neon-400/10 group-hover:border-transparent transition-all duration-500"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  {/* Icon Container */}
                  <div className="w-14 h-14 rounded-xl bg-neon-400/10 flex items-center justify-center mb-5 group-hover:bg-neon-400/20 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                    <Icon className="w-7 h-7 text-neon-500 dark:text-neon-400" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-dark-900 dark:text-white mb-3">
                    {t(service.title.en, service.title.ar)}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {t(service.description.en, service.description.ar)}
                  </p>

                  {/* Hover accent line */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-2/3 h-[2px] bg-gradient-to-r from-transparent via-neon-400 to-transparent rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(250,204,21,0.5)]" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
