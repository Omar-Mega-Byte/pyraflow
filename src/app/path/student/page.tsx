"use client";

import React from "react";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";
import { Triangle, GraduationCap, BookOpen, Code2, Lightbulb, Presentation, PenTool, ArrowLeft, ArrowRight, Sun, Moon, Globe, Star, Trophy, Sparkles, Heart } from "lucide-react";
import Link from "next/link";

export default function StudentPath() {
  const { isDark, toggleTheme } = useTheme();
  const { t, isArabic, toggleLanguage, language } = useLanguage();
  const Arrow = isArabic ? ArrowRight : ArrowLeft;

  const offerings = [
    {
      icon: Code2,
      title: t("Project Development", "تطوير المشاريع"),
      desc: t(
        "We help you build your graduation project, hackathon submission, or personal portfolio from the ground up. Full-stack, mobile, AI — we cover every tech stack you need.",
        "نساعدك في بناء مشروع تخرجك أو مشاركتك في الهاكاثون أو محفظتك الشخصية من الصفر. فل ستاك، موبايل، ذكاء اصطناعي — نغطي كل حزمة تقنية تحتاجها."
      ),
    },
    {
      icon: BookOpen,
      title: t("Learn by Building", "تعلّم بالبناء"),
      desc: t(
        "We don't just build it for you — we build it with you. Pair programming sessions, code reviews, and hands-on mentorship so you learn real-world skills while your project takes shape.",
        "لا نبني فقط من أجلك — نبني معك. جلسات برمجة مشتركة ومراجعات كود وإرشاد عملي لتتعلم مهارات حقيقية بينما يتشكل مشروعك."
      ),
    },
    {
      icon: Lightbulb,
      title: t("Idea Refinement", "تحسين الفكرة"),
      desc: t(
        "Not sure what to build? We brainstorm with you, help you pick a project that impresses professors and employers alike, and scope it to be achievable within your timeline.",
        "غير متأكد ماذا تبني؟ نبتكر معك ونساعدك في اختيار مشروع يُبهر الأساتذة وأصحاب العمل، ونحدد نطاقه ليكون قابلاً للتحقيق ضمن جدولك الزمني."
      ),
    },
    {
      icon: PenTool,
      title: t("UI/UX for Students", "تصميم واجهات للطلاب"),
      desc: t(
        "Professional-grade designs for your project. Figma mockups, responsive layouts, and polished interfaces that make your project stand out in every presentation.",
        "تصاميم احترافية لمشروعك. نماذج Figma وتخطيطات متجاوبة وواجهات مصقولة تجعل مشروعك يبرز في كل عرض تقديمي."
      ),
    },
    {
      icon: Presentation,
      title: t("Demo Preparation", "تحضير العرض التقديمي"),
      desc: t(
        "We help you prepare a killer demo — from presentation slides to live demo rehearsals. Nail your defense, competition pitch, or investor day presentation.",
        "نساعدك في تحضير عرض تقديمي مبهر — من شرائح العرض إلى بروفات العرض الحي. أتقن دفاعك أو عرض المسابقة أو عرض يوم المستثمرين."
      ),
    },
    {
      icon: Sparkles,
      title: t("Portfolio Building", "بناء المحفظة"),
      desc: t(
        "Turn your project into a portfolio piece that gets you hired. GitHub optimization, project documentation, README design, and deployment to live URLs for your resume.",
        "حوّل مشروعك إلى قطعة في محفظتك تحصل لك على وظيفة. تحسين GitHub وتوثيق المشروع وتصميم README والنشر على روابط حية لسيرتك الذاتية."
      ),
    },
  ];

  const packages = [
    {
      name: t("Starter", "مبتدئ"),
      desc: t("Perfect for small class projects and personal experiments.", "مثالي لمشاريع الفصل الصغيرة والتجارب الشخصية."),
      features: [
        t("Up to 5 pages/screens", "حتى 5 صفحات/شاشات"),
        t("Basic responsive design", "تصميم متجاوب أساسي"),
        t("Source code delivery", "تسليم الكود المصدري"),
        t("1 revision round", "جولة مراجعة واحدة"),
      ],
      highlight: false,
    },
    {
      name: t("Pro", "احترافي"),
      desc: t("For graduation projects and hackathon submissions that need to impress.", "لمشاريع التخرج ومشاركات الهاكاثون التي تحتاج للإبهار."),
      features: [
        t("Unlimited pages/screens", "صفحات/شاشات غير محدودة"),
        t("Full-stack development", "تطوير فل ستاك"),
        t("Database & API design", "تصميم قاعدة بيانات و API"),
        t("2 pair-programming sessions", "جلستا برمجة مشتركة"),
        t("Demo preparation help", "مساعدة في تحضير العرض"),
        t("3 revision rounds", "3 جولات مراجعة"),
      ],
      highlight: true,
    },
    {
      name: t("Mentor", "مرشد"),
      desc: t("Learn everything while we build together. Maximum knowledge transfer.", "تعلّم كل شيء بينما نبني معاً. أقصى نقل للمعرفة."),
      features: [
        t("Everything in Pro", "كل ما في الاحترافي"),
        t("Weekly mentorship calls", "مكالمات إرشاد أسبوعية"),
        t("Code review sessions", "جلسات مراجعة كود"),
        t("Architecture deep-dives", "تعمق في التصميم المعماري"),
        t("Career guidance", "إرشاد مهني"),
        t("Unlimited revisions", "مراجعات غير محدودة"),
      ],
      highlight: false,
    },
  ];

  const stats = [
    { icon: GraduationCap, value: "100+", label: t("Projects Completed", "مشاريع منجزة") },
    { icon: Trophy, value: "15+", label: t("Competition Wins", "فوز في مسابقات") },
    { icon: Star, value: "4.9/5", label: t("Student Rating", "تقييم الطلاب") },
    { icon: Heart, value: "100%", label: t("Would Recommend", "يوصون بنا") },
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
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-400/20 mb-8">
            <GraduationCap className="w-4 h-4 text-emerald-400" />
            <span className="text-emerald-400 text-sm font-medium">{t("Student Path", "مسار الطلاب")}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-dark-900 dark:text-white mb-6 leading-tight">
            {t("Learn by", "تعلّم")}
            <br />
            <span className="text-emerald-400">{t("Building.", "بالبناء.")}</span>
            <br />
            {t("From Idea to Demo.", "من الفكرة إلى العرض.")}
          </h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-10">
            {t(
              "Whether it's a graduation project, hackathon, or personal portfolio — we help students build impressive projects while learning real-world development skills.",
              "سواء كان مشروع تخرج أو هاكاثون أو محفظة شخصية — نساعد الطلاب في بناء مشاريع مبهرة مع تعلم مهارات تطوير حقيقية."
            )}
          </p>
          <Link href="/#contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-emerald-500 text-white font-bold text-lg hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:scale-105">
            {t("Start Your Project", "ابدأ مشروعك")}
            <GraduationCap className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 sm:px-6 border-y border-gray-200/10 dark:border-dark-600/30">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <s.icon className="w-6 h-6 text-emerald-400 mx-auto mb-3" />
              <div className="text-3xl font-extrabold text-dark-900 dark:text-white">{s.value}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Offerings */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-dark-900 dark:text-white mb-4">
              {t("What We Offer Students", "ما نقدمه للطلاب")}
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              {t("Everything you need to build, learn, and impress.", "كل ما تحتاجه للبناء والتعلم والإبهار.")}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {offerings.map((o, i) => (
              <div key={i} className="group p-8 rounded-2xl bg-gray-50 dark:bg-dark-800/50 border border-gray-200/50 dark:border-dark-600/30 hover:border-emerald-400/30 transition-all duration-300 hover:-translate-y-1">
                <o.icon className="w-10 h-10 text-emerald-400 mb-5 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-dark-900 dark:text-white mb-3">{o.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{o.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="py-20 px-4 sm:px-6 bg-gray-50/50 dark:bg-dark-800/20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark-900 dark:text-white mb-4 text-center">
            {t("Packages", "الباقات")}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-center max-w-lg mx-auto mb-14">
            {t("Flexible options designed for student budgets.", "خيارات مرنة مصممة لميزانيات الطلاب.")}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.map((pkg, i) => (
              <div key={i} className={`p-8 rounded-2xl border transition-all ${pkg.highlight ? "bg-emerald-500/5 dark:bg-emerald-500/5 border-emerald-400/30 scale-[1.02] shadow-lg shadow-emerald-500/10" : "bg-white dark:bg-dark-800/60 border-gray-200/50 dark:border-dark-600/30"}`}>
                {pkg.highlight && (
                  <div className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-4">{t("Most Popular", "الأكثر شعبية")}</div>
                )}
                <h3 className="text-2xl font-extrabold text-dark-900 dark:text-white mb-2">{pkg.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">{pkg.desc}</p>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                      <Star className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/#contact" className={`block text-center py-3 rounded-xl font-bold transition-all ${pkg.highlight ? "bg-emerald-500 text-white hover:bg-emerald-400" : "bg-gray-100 dark:bg-dark-700 text-dark-900 dark:text-white hover:bg-gray-200 dark:hover:bg-dark-600"}`}>
                  {t("Get Started", "ابدأ الآن")}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-5xl mb-6">💬</div>
          <blockquote className="text-xl sm:text-2xl font-medium text-dark-900 dark:text-white mb-6 leading-relaxed italic">
            {t(
              "\"PyraFlow didn't just build my graduation project — they taught me how to think like a real developer. I got the highest grade in my class and landed my first internship.\"",
              "\"بيرافلو لم تبنِ مشروع تخرجي فحسب — علموني كيف أفكر كمطور حقيقي. حصلت على أعلى درجة في صفي وحصلت على أول تدريب عملي.\""
            )}
          </blockquote>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            — {t("Computer Science Student, Cairo University", "طالب علوم حاسوب، جامعة القاهرة")}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark-900 dark:text-white mb-6">
            {t("Let's Build Something Amazing", "لنصنع شيئاً مذهلاً")}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-10">
            {t("Your next project starts here. Let's make it unforgettable.", "مشروعك القادم يبدأ هنا. لنجعله لا يُنسى.")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/#contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-emerald-500 text-white font-bold hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20">
              {t("Contact Us", "تواصل معنا")}
            </Link>
            <Link href="/" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl border border-gray-300 dark:border-dark-600 text-dark-900 dark:text-white font-bold hover:border-emerald-400/30 transition-all">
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
