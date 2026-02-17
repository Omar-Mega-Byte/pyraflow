"use client";

import React from "react";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";
import { Triangle, Building2, Server, Lock, BarChart3, Cpu, Cog, ArrowLeft, ArrowRight, Sun, Moon, Globe, CheckCircle2, Users, Shield, Database } from "lucide-react";
import Link from "next/link";

export default function EnterprisePath() {
  const { isDark, toggleTheme } = useTheme();
  const { t, isArabic, toggleLanguage, language } = useLanguage();
  const Arrow = isArabic ? ArrowRight : ArrowLeft;

  const capabilities = [
    {
      icon: Server,
      title: t("Enterprise Infrastructure", "البنية التحتية للمؤسسات"),
      desc: t(
        "Fault-tolerant, multi-region architectures deployed on AWS, Azure, or GCP. Auto-scaling, load balancing, and 99.99% uptime SLAs with disaster recovery built in.",
        "بنيات متعددة المناطق ومتسامحة مع الأعطال على AWS أو Azure أو GCP. توسع تلقائي وموازنة حمل واتفاقيات مستوى خدمة بوقت تشغيل 99.99% مع استعادة الكوارث."
      ),
    },
    {
      icon: Lock,
      title: t("Security & Compliance", "الأمان والامتثال"),
      desc: t(
        "SOC 2, GDPR, HIPAA, and ISO 27001 compliant systems. End-to-end encryption, zero-trust architecture, penetration testing, and regular security audits.",
        "أنظمة متوافقة مع SOC 2 وGDPR وHIPAA وISO 27001. تشفير شامل وبنية انعدام الثقة واختبار اختراق ومراجعات أمنية دورية."
      ),
    },
    {
      icon: Database,
      title: t("Data Engineering & Analytics", "هندسة البيانات والتحليلات"),
      desc: t(
        "Real-time data pipelines, data lakes, and business intelligence dashboards. Transform raw data into actionable insights with custom ETL workflows and ML models.",
        "خطوط بيانات فورية وبحيرات بيانات ولوحات ذكاء أعمال. حوّل البيانات الخام إلى رؤى قابلة للتنفيذ مع سير عمل ETL مخصص ونماذج تعلم آلي."
      ),
    },
    {
      icon: Cpu,
      title: t("System Integration", "تكامل الأنظمة"),
      desc: t(
        "Connect legacy systems with modern platforms. API development, middleware solutions, ERP integrations, and seamless data synchronization across your entire tech ecosystem.",
        "اربط الأنظمة القديمة بالمنصات الحديثة. تطوير واجهات برمجة وحلول وسيطة وتكاملات ERP ومزامنة بيانات سلسة عبر نظامك التقني بالكامل."
      ),
    },
    {
      icon: Cog,
      title: t("DevOps & Automation", "DevOps والأتمتة"),
      desc: t(
        "CI/CD pipelines, infrastructure-as-code, containerization with Docker and Kubernetes, and automated testing frameworks that reduce deployment time by 80%.",
        "خطوط CI/CD والبنية التحتية كشفرة والحاويات مع Docker وKubernetes وأطر اختبار آلية تقلل وقت النشر بنسبة 80%."
      ),
    },
    {
      icon: BarChart3,
      title: t("Performance Optimization", "تحسين الأداء"),
      desc: t(
        "Load testing, database query optimization, caching strategies, and CDN configuration. We ensure your systems handle millions of concurrent users effortlessly.",
        "اختبار الحمل وتحسين استعلامات قاعدة البيانات واستراتيجيات التخزين المؤقت وتهيئة CDN. نضمن أن أنظمتك تتعامل مع ملايين المستخدمين المتزامنين بسهولة."
      ),
    },
  ];

  const caseStudies = [
    {
      title: t("Banking Platform Migration", "ترحيل منصة بنكية"),
      result: t("Migrated a legacy banking system serving 2M+ users to cloud-native microservices with zero downtime.", "ترحيل نظام بنكي قديم يخدم 2 مليون+ مستخدم إلى خدمات مصغرة سحابية بدون وقت تعطل."),
      metric: "99.99%",
      metricLabel: t("Uptime Achieved", "وقت التشغيل المحقق"),
    },
    {
      title: t("Healthcare Data Pipeline", "خط بيانات الرعاية الصحية"),
      result: t("Built a HIPAA-compliant real-time analytics platform processing 50M+ patient records daily.", "بناء منصة تحليلات فورية متوافقة مع HIPAA تعالج 50 مليون+ سجل مريض يومياً."),
      metric: "50M+",
      metricLabel: t("Records/Day", "سجل/يوم"),
    },
    {
      title: t("Retail Inventory System", "نظام مخزون التجزئة"),
      result: t("Deployed an AI-powered inventory management system across 500+ retail locations with real-time sync.", "نشر نظام إدارة مخزون مدعوم بالذكاء الاصطناعي عبر 500+ موقع بيع بالتجزئة مع مزامنة فورية."),
      metric: "500+",
      metricLabel: t("Locations", "موقع"),
    },
  ];

  const stats = [
    { icon: Building2, value: "20+", label: t("Enterprise Clients", "عملاء مؤسسيون") },
    { icon: Users, value: "50M+", label: t("End Users Served", "مستخدمين نهائيين") },
    { icon: Shield, value: "100%", label: t("Security Compliance", "الامتثال الأمني") },
    { icon: CheckCircle2, value: "24/7", label: t("Support & Monitoring", "الدعم والمراقبة") },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-dark-900 transition-colors duration-700">
      {/* Top bar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/70 dark:bg-dark-900/70 backdrop-blur-2xl border-b border-gray-200/20 dark:border-neon-400/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <Arrow className="w-4 h-4 text-gray-400 group-hover:text-neon-400 transition-colors" />
            <Triangle className="w-6 h-6 text-neon-400 fill-neon-400/20" strokeWidth={2} />
            {isArabic ? (
              <span className="text-lg font-bold text-dark-900 dark:text-white font-arabic"><span className="text-neon-400">بيرا</span>فلو</span>
            ) : (
              <span className="text-lg font-bold text-dark-900 dark:text-white tracking-tight">Pyra<span className="text-neon-400">Flow</span></span>
            )}
          </Link>
          <div className="flex items-center gap-2">
            <button onClick={toggleLanguage} className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm text-gray-600 dark:text-gray-300 hover:bg-neon-400/10 transition-all cursor-pointer" aria-label="Toggle Language">
              <Globe className="w-4 h-4" /><span>{language === "en" ? "عربي" : "EN"}</span>
            </button>
            <button onClick={toggleTheme} className="p-2.5 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-neon-400/10 transition-all cursor-pointer" aria-label="Toggle Theme">
              <div className="relative w-5 h-5">
                <Sun className={`w-5 h-5 absolute inset-0 transition-all duration-500 ${isDark ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-0 opacity-0"}`} />
                <Moon className={`w-5 h-5 absolute inset-0 transition-all duration-500 ${isDark ? "-rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"}`} />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 sm:px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-400/20 mb-8">
            <Building2 className="w-4 h-4 text-blue-400" />
            <span className="text-blue-400 text-sm font-medium">{t("Enterprise Path", "مسار المؤسسات")}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-dark-900 dark:text-white mb-6 leading-tight">
            {t("Robust Systems.", "أنظمة متينة.")}
            <br />
            <span className="text-blue-400">{t("Enterprise Security.", "أمان مؤسسي.")}</span>
            <br />
            {t("Infinite Scale.", "توسع لا نهائي.")}
          </h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-10">
            {t(
              "We build mission-critical systems for organizations that demand reliability, security, and performance at scale. From banking to healthcare — we handle the complexity.",
              "نبني أنظمة حرجة للمؤسسات التي تتطلب الموثوقية والأمان والأداء على نطاق واسع. من البنوك إلى الرعاية الصحية — نتعامل مع التعقيد."
            )}
          </p>
          <Link href="/#contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-blue-500 text-white font-bold text-lg hover:bg-blue-400 transition-all shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 hover:scale-105">
            {t("Schedule a Consultation", "احجز استشارة")}
            <Building2 className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 sm:px-6 border-y border-gray-200/10 dark:border-dark-600/30">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <s.icon className="w-6 h-6 text-blue-400 mx-auto mb-3" />
              <div className="text-3xl font-extrabold text-dark-900 dark:text-white">{s.value}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-dark-900 dark:text-white mb-4">
              {t("Enterprise Capabilities", "قدرات المؤسسات")}
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              {t("Battle-tested solutions for the world's most demanding organizations.", "حلول مختبرة لأكثر المؤسسات تطلباً في العالم.")}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((c, i) => (
              <div key={i} className="group p-8 rounded-2xl bg-gray-50 dark:bg-dark-800/50 border border-gray-200/50 dark:border-dark-600/30 hover:border-blue-400/30 transition-all duration-300 hover:-translate-y-1">
                <c.icon className="w-10 h-10 text-blue-400 mb-5 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-dark-900 dark:text-white mb-3">{c.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 px-4 sm:px-6 bg-gray-50/50 dark:bg-dark-800/20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark-900 dark:text-white mb-4 text-center">
            {t("Case Studies", "دراسات حالة")}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-center max-w-lg mx-auto mb-14">
            {t("Real results from real enterprise projects.", "نتائج حقيقية من مشاريع مؤسسية حقيقية.")}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseStudies.map((cs, i) => (
              <div key={i} className="p-8 rounded-2xl bg-white dark:bg-dark-800/60 border border-gray-200/50 dark:border-dark-600/30">
                <div className="text-4xl font-extrabold text-blue-400 mb-2">{cs.metric}</div>
                <div className="text-xs text-gray-400 uppercase tracking-widest mb-4">{cs.metricLabel}</div>
                <h3 className="text-lg font-bold text-dark-900 dark:text-white mb-3">{cs.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{cs.result}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark-900 dark:text-white mb-6">
            {t("Let's Build Your Infrastructure", "لنبني بنيتك التحتية")}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-10">
            {t("Enterprise-grade solutions, startup-level agility.", "حلول على مستوى المؤسسات، مرونة على مستوى الشركات الناشئة.")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/#contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-blue-500 text-white font-bold hover:bg-blue-400 transition-all shadow-lg shadow-blue-500/20">
              {t("Contact Us", "تواصل معنا")}
            </Link>
            <Link href="/" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl border border-gray-300 dark:border-dark-600 text-dark-900 dark:text-white font-bold hover:border-blue-400/30 transition-all">
              <Arrow className="w-4 h-4" /> {t("Back to Home", "العودة للرئيسية")}
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-gray-200/20 dark:border-dark-600/30 text-center">
        <p className="text-xs text-gray-400">{t("© 2026 PyraFlow. All rights reserved.", "© 2026 بيرافلو. جميع الحقوق محفوظة.")}</p>
      </footer>
    </div>
  );
}
