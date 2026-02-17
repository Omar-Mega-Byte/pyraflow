"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import TiltCard from "@/components/ui/TiltCard";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionTitle from "@/components/ui/SectionTitle";
import content from "@/data/content.json";
import { Lightbulb, Shield, Heart, Zap } from "lucide-react";

/**
 * AboutSection - Company story, core values with icons, and team showcase.
 */

const valueIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Lightbulb,
  Shield,
  Heart,
  Zap,
};

export default function AboutSection() {
  const { t } = useLanguage();
  const about = content.about;

  return (
    <SectionWrapper id="about">
      <SectionTitle
        title={t(about.title.en, about.title.ar)}
        subtitle={t(about.subtitle.en, about.subtitle.ar)}
      />

      {/* Story */}
      <div className="max-w-3xl mx-auto mb-16">
        <div className="relative p-8 rounded-2xl bg-white/80 dark:bg-dark-700/30 backdrop-blur-sm border border-gray-200/50 dark:border-neon-400/10">
          {/* Decorative quote mark */}
          <span className="absolute -top-4 left-6 rtl:left-auto rtl:right-6 text-6xl text-neon-400/20 font-serif leading-none">
            &ldquo;
          </span>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
            {t(about.story.en, about.story.ar)}
          </p>
        </div>
      </div>

      {/* Values */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {about.values.map((value, index) => {
          const Icon = valueIconMap[value.icon] || Lightbulb;
          return (
            <TiltCard
              key={index}
              options={{ max: 10, speed: 400, glare: true, "max-glare": 0.15 }}
            >
              <div className="text-center p-6 rounded-2xl bg-white/80 dark:bg-dark-700/30 backdrop-blur-sm border border-gray-200/50 dark:border-neon-400/10 hover:border-neon-400/30 transition-all duration-300 h-full group">
                <div className="w-14 h-14 rounded-xl bg-neon-400/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-neon-400/20 group-hover:scale-110 transition-all duration-300">
                  <Icon className="w-7 h-7 text-neon-500 dark:text-neon-400" />
                </div>
                <h3 className="text-base font-bold text-dark-900 dark:text-white mb-2">
                  {t(value.title.en, value.title.ar)}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {t(value.description.en, value.description.ar)}
                </p>
              </div>
            </TiltCard>
          );
        })}
      </div>

      {/* Team */}
      <div>
        <h3 className="text-2xl font-bold text-center text-dark-900 dark:text-white mb-8">
          {t("Meet Our Team", "تعرف على فريقنا")}
        </h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {about.team.map((member, index) => (
            <TiltCard
              key={index}
              options={{ max: 8, speed: 400, glare: true, "max-glare": 0.1 }}
            >
              <div className="text-center p-6 rounded-2xl bg-white/80 dark:bg-dark-700/30 backdrop-blur-sm border border-gray-200/50 dark:border-neon-400/10 hover:border-neon-400/30 transition-all duration-300 group">
                {/* Avatar */}
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-neon-400 to-neon-500 flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-neon-400/30 transition-shadow duration-300">
                  <span className="text-xl font-bold text-dark-900">{member.avatar}</span>
                </div>
                <h4 className="text-base font-bold text-dark-900 dark:text-white">
                  {t(member.name.en, member.name.ar)}
                </h4>
                <p className="text-sm text-neon-600 dark:text-neon-400 mt-1">
                  {t(member.role.en, member.role.ar)}
                </p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
