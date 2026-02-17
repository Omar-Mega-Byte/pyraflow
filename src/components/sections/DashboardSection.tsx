"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import TiltCard from "@/components/ui/TiltCard";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionTitle from "@/components/ui/SectionTitle";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import content from "@/data/content.json";
import { TrendingUp, ArrowUpRight } from "lucide-react";

/**
 * DashboardSection - Analytics dashboard with animated stat counters,
 * bar chart visualization, and neon yellow accents.
 */
export default function DashboardSection() {
  const { t } = useLanguage();
  const dashboard = content.dashboard;

  // Find max revenue for chart scaling
  const maxRevenue = Math.max(...dashboard.chartData.map((d) => d.revenue));

  return (
    <SectionWrapper id="dashboard" gradient>
      <SectionTitle
        title={t(dashboard.title.en, dashboard.title.ar)}
        subtitle={t(dashboard.subtitle.en, dashboard.subtitle.ar)}
      />

      {/* Stats Row with AnimatedCounters */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
        {dashboard.stats.map((stat, index) => (
          <TiltCard
            key={index}
            options={{ max: 8, speed: 400, glare: true, "max-glare": 0.15 }}
          >
            <div className="relative p-5 md:p-6 rounded-2xl bg-white/80 dark:bg-dark-700/50 backdrop-blur-sm border border-gray-200/50 dark:border-neon-400/10 hover:border-neon-400/30 transition-all duration-300 group">
              {/* Glossy reflection */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />

              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                {t(stat.label.en, stat.label.ar)}
              </p>
              <div className="text-3xl md:text-4xl font-bold text-dark-900 dark:text-white">
                <AnimatedCounter value={stat.value} duration={2000} />
              </div>
              <div className="flex items-center gap-1 mt-2 text-green-500 text-sm font-medium">
                <ArrowUpRight className="w-4 h-4" />
                {stat.change}
              </div>

              {/* Corner accent */}
              <div className="absolute top-3 right-3 rtl:right-auto rtl:left-3 w-8 h-8 rounded-lg bg-neon-400/10 flex items-center justify-center group-hover:bg-neon-400/20 transition-colors">
                <TrendingUp className="w-4 h-4 text-neon-500 dark:text-neon-400" />
              </div>
            </div>
          </TiltCard>
        ))}
      </div>

      {/* Chart Area */}
      <div className="rounded-2xl bg-white/80 dark:bg-dark-700/50 backdrop-blur-sm border border-gray-200/50 dark:border-neon-400/10 p-6 md:p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-lg font-bold text-dark-900 dark:text-white">
              {t("Revenue Overview", "نظرة عامة على الإيرادات")}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {t("Monthly performance", "الأداء الشهري")}
            </p>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-neon-400" />
              <span className="text-gray-600 dark:text-gray-400">
                {t("Revenue", "الإيرادات")}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-neon-400/30" />
              <span className="text-gray-600 dark:text-gray-400">
                {t("Projects", "المشاريع")}
              </span>
            </div>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="flex items-end justify-between gap-3 h-48 md:h-64">
          {dashboard.chartData.map((data, index) => (
            <div key={index} className="flex-1 flex flex-col items-center gap-2">
              {/* Bars */}
              <div className="w-full flex items-end justify-center gap-1 h-full">
                {/* Revenue bar */}
                <div
                  className="w-1/2 rounded-t-lg bg-gradient-to-t from-neon-500 to-neon-300 transition-all duration-700 hover:from-neon-400 hover:to-neon-200 relative group cursor-pointer"
                  style={{
                    height: `${(data.revenue / maxRevenue) * 100}%`,
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  {/* Tooltip */}
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 rounded bg-dark-800 text-white text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                    ${(data.revenue / 1000).toFixed(0)}k
                  </div>
                </div>
                {/* Projects bar */}
                <div
                  className="w-1/2 rounded-t-lg bg-neon-400/20 transition-all duration-700 hover:bg-neon-400/40 cursor-pointer"
                  style={{
                    height: `${(data.projects / 10) * 100}%`,
                    animationDelay: `${index * 100 + 50}ms`,
                  }}
                />
              </div>
              {/* Label */}
              <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {t(data.month.en, data.month.ar)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
