"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import TiltCard from "@/components/ui/TiltCard";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionTitle from "@/components/ui/SectionTitle";
import content from "@/data/content.json";
import { ExternalLink, X } from "lucide-react";

/**
 * PortfolioSection - Project showcase with tiltable cards, tag pills,
 * color accents, and an expandable modal for project details.
 */
export default function PortfolioSection() {
  const { t } = useLanguage();
  const portfolio = content.portfolio;
  const [selectedProject, setSelectedProject] = useState<(typeof portfolio.projects)[0] | null>(
    null
  );

  return (
    <SectionWrapper id="portfolio">
      <SectionTitle
        title={t(portfolio.title.en, portfolio.title.ar)}
        subtitle={t(portfolio.subtitle.en, portfolio.subtitle.ar)}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {portfolio.projects.map((project) => (
          <TiltCard
            key={project.id}
            className="group cursor-pointer"
            options={{ max: 10, speed: 400, glare: true, "max-glare": 0.15 }}
          >
            <div
              onClick={() => setSelectedProject(project)}
              className="relative h-full rounded-2xl overflow-hidden bg-white dark:bg-dark-700/50 border border-gray-200/50 dark:border-dark-600/50 hover:border-neon-400/30 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {/* Project Image Placeholder with color accent */}
              <div
                className="h-48 relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${project.color}20, ${project.color}40)`,
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold text-white"
                    style={{ backgroundColor: project.color }}
                  >
                    {project.id.charAt(0).toUpperCase()}
                  </div>
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-dark-900/0 group-hover:bg-dark-900/40 transition-all duration-300 flex items-center justify-center">
                  <ExternalLink className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-100 scale-50" />
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-bold text-dark-900 dark:text-white mb-2">
                  {t(project.title.en, project.title.ar)}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                  {t(project.description.en, project.description.ar)}
                </p>
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs font-medium rounded-full bg-gray-100 dark:bg-dark-600 text-gray-600 dark:text-gray-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </TiltCard>
        ))}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-900/70 backdrop-blur-sm animate-fade-in"
          onClick={() => setSelectedProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-2xl bg-white dark:bg-dark-800 border border-gray-200 dark:border-dark-600 shadow-2xl p-6 md:p-8 animate-scale-in"
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 rtl:right-auto rtl:left-4 p-1 rounded-lg text-gray-500 hover:text-dark-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div
              className="w-full h-32 rounded-xl mb-6 flex items-center justify-center"
              style={{
                background: `linear-gradient(135deg, ${selectedProject.color}30, ${selectedProject.color}60)`,
              }}
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center text-xl font-bold text-white"
                style={{ backgroundColor: selectedProject.color }}
              >
                {selectedProject.id.charAt(0).toUpperCase()}
              </div>
            </div>

            <h3 className="text-2xl font-bold text-dark-900 dark:text-white mb-3">
              {t(selectedProject.title.en, selectedProject.title.ar)}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-5 leading-relaxed">
              {t(selectedProject.description.en, selectedProject.description.ar)}
            </p>
            <div className="flex flex-wrap gap-2">
              {selectedProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-sm font-medium rounded-full border border-neon-400/30 text-neon-600 dark:text-neon-400 bg-neon-400/5"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </SectionWrapper>
  );
}
