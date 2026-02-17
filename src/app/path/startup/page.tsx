"use client";

import React from "react";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";
import { Triangle, Rocket, Zap, Target, TrendingUp, Shield, ArrowLeft, ArrowRight, Sun, Moon, Globe, CheckCircle2, Clock, DollarSign, Users } from "lucide-react";
import Link from "next/link";

export default function StartupPath() {
  const { isDark, toggleTheme } = useTheme();
  const { t, isArabic, toggleLanguage, language } = useLanguage();
  const Arrow = isArabic ? ArrowRight : ArrowLeft;

  const services = [
    {
      icon: Rocket,
      title: t("MVP Development", "تطوير النموذج الأولي"),
      desc: t(
        "Launch your minimum viable product in weeks, not months. We use agile sprints to get your core idea into users' hands fast — with real-time feedback loops built in from day one.",
        "أطلق نموذجك الأولي في أسابيع، وليس أشهر. نستخدم سباقات أجايل لإيصال فكرتك الأساسية للمستخدمين بسرعة — مع حلقات تغذية راجعة مدمجة من اليوم الأول."
      ),
    },
    {
      icon: TrendingUp,
      title: t("Growth Architecture", "هندسة النمو"),
      desc: t(
        "Build systems that scale from 100 to 1,000,000 users without breaking. Microservices, auto-scaling infrastructure, and performance-first design patterns that grow with your business.",
        "ابنِ أنظمة تتوسع من 100 إلى 1,000,000 مستخدم دون انهيار. خدمات مصغرة وبنية تحتية تلقائية التوسع وأنماط تصميم تركز على الأداء تنمو مع عملك."
      ),
    },
    {
      icon: Zap,
      title: t("Rapid Prototyping", "النمذجة السريعة"),
      desc: t(
        "Interactive prototypes and clickable mockups to validate your concept with real users before writing a single line of production code. Fail fast, learn faster.",
        "نماذج تفاعلية ومحاكيات قابلة للنقر للتحقق من مفهومك مع مستخدمين حقيقيين قبل كتابة سطر واحد من كود الإنتاج. افشل سريعاً، تعلّم أسرع."
      ),
    },
    {
      icon: Target,
      title: t("Product Strategy", "استراتيجية المنتج"),
      desc: t(
        "From market research to competitive analysis, we help you define your product roadmap, identify your ideal customer profile, and prioritize features that drive traction.",
        "من أبحاث السوق إلى التحليل التنافسي، نساعدك في تحديد خارطة طريق منتجك وتحديد ملف العميل المثالي وترتيب الميزات التي تدفع النمو."
      ),
    },
    {
      icon: Shield,
      title: t("Investor-Ready Tech", "تقنية جاهزة للمستثمرين"),
      desc: t(
        "Clean code, proper documentation, automated testing, and CI/CD pipelines that impress technical due diligence reviewers. Your codebase becomes an asset, not a liability.",
        "كود نظيف وتوثيق سليم واختبارات آلية وخطوط CI/CD تُبهر مراجعي العناية التقنية الواجبة. تصبح قاعدة الكود أصلاً وليست عبئاً."
      ),
    },
    {
      icon: DollarSign,
      title: t("Cost-Efficient Stack", "حزمة تقنية فعالة التكلفة"),
      desc: t(
        "We choose technologies that minimize hosting costs, reduce development time, and maximize output. Open-source first, cloud-native, and built for startup budgets.",
        "نختار تقنيات تقلل تكاليف الاستضافة وتقلص وقت التطوير وتزيد الإنتاجية. مفتوحة المصدر أولاً، سحابية أصلية، ومبنية لميزانيات الشركات الناشئة."
      ),
    },
  ];

  const process = [
    { step: "01", title: t("Discovery Call", "مكالمة الاستكشاف"), desc: t("We understand your vision, your market, and your constraints.", "نفهم رؤيتك وسوقك وقيودك.") },
    { step: "02", title: t("Sprint Planning", "تخطيط السباق"), desc: t("Break the product into 2-week delivery cycles with clear milestones.", "تقسيم المنتج إلى دورات تسليم كل أسبوعين مع معالم واضحة.") },
    { step: "03", title: t("Build & Iterate", "البناء والتكرار"), desc: t("Daily progress, weekly demos, real-time adjustments based on feedback.", "تقدم يومي، عروض أسبوعية، تعديلات فورية بناءً على الملاحظات.") },
    { step: "04", title: t("Launch & Scale", "الإطلاق والتوسع"), desc: t("Deploy to production, monitor performance, and optimize for growth.", "النشر في الإنتاج ومراقبة الأداء والتحسين للنمو.") },
  ];

  const stats = [
    { icon: Clock, value: "2-4", label: t("Weeks to MVP", "أسابيع للنموذج الأولي") },
    { icon: Users, value: "15+", label: t("Startups Launched", "شركات ناشئة أُطلقت") },
    { icon: TrendingUp, value: "3x", label: t("Avg. Growth Rate", "معدل النمو المتوسط") },
    { icon: CheckCircle2, value: "98%", label: t("Client Satisfaction", "رضا العملاء") },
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
        <div className="absolute inset-0 bg-gradient-to-b from-neon-400/5 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-400/10 border border-neon-400/20 mb-8">
            <Rocket className="w-4 h-4 text-neon-400" />
            <span className="text-neon-400 text-sm font-medium">{t("Startup Path", "مسار الشركات الناشئة")}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-dark-900 dark:text-white mb-6 leading-tight">
            {t("Move Fast.", "تحرك بسرعة.")}
            <br />
            <span className="text-neon-400">{t("Ship Faster.", "أطلق أسرع.")}</span>
            <br />
            {t("Scale Smart.", "توسّع بذكاء.")}
          </h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-10">
            {t(
              "We partner with founders and early-stage startups to turn bold ideas into production-ready products. From concept validation to market launch — we've got your back.",
              "نتشارك مع المؤسسين والشركات الناشئة في مراحلها المبكرة لتحويل الأفكار الجريئة إلى منتجات جاهزة للإنتاج. من التحقق من المفهوم إلى الإطلاق في السوق — نحن ندعمك."
            )}
          </p>
          <Link href="/#contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-neon-400 text-dark-900 font-bold text-lg hover:bg-neon-300 transition-all shadow-lg shadow-neon-400/20 hover:shadow-neon-400/40 hover:scale-105">
            {t("Start Building", "ابدأ البناء")}
            <Rocket className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 sm:px-6 border-y border-gray-200/10 dark:border-dark-600/30">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <s.icon className="w-6 h-6 text-neon-400 mx-auto mb-3" />
              <div className="text-3xl font-extrabold text-dark-900 dark:text-white">{s.value}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-dark-900 dark:text-white mb-4">
              {t("What We Do for Startups", "ما نقدمه للشركات الناشئة")}
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              {t("Every service is designed for speed, efficiency, and maximum impact.", "كل خدمة مصممة للسرعة والكفاءة والتأثير الأقصى.")}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <div key={i} className="group p-8 rounded-2xl bg-gray-50 dark:bg-dark-800/50 border border-gray-200/50 dark:border-dark-600/30 hover:border-neon-400/30 transition-all duration-300 hover:-translate-y-1">
                <s.icon className="w-10 h-10 text-neon-400 mb-5 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-dark-900 dark:text-white mb-3">{s.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 px-4 sm:px-6 bg-gray-50/50 dark:bg-dark-800/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark-900 dark:text-white mb-4 text-center">
            {t("Our Process", "عمليتنا")}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-center max-w-lg mx-auto mb-14">
            {t("From first call to launch day — here's how we work.", "من المكالمة الأولى إلى يوم الإطلاق — هكذا نعمل.")}
          </p>
          <div className="space-y-8">
            {process.map((p, i) => (
              <div key={i} className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-neon-400/10 border border-neon-400/20 flex items-center justify-center">
                  <span className="text-neon-400 font-extrabold text-lg">{p.step}</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-dark-900 dark:text-white mb-2">{p.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark-900 dark:text-white mb-6">
            {t("Ready to Launch?", "مستعد للإطلاق؟")}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-10">
            {t("Let's turn your idea into a product that people love.", "لنحوّل فكرتك إلى منتج يحبه الناس.")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/#contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-neon-400 text-dark-900 font-bold hover:bg-neon-300 transition-all shadow-lg shadow-neon-400/20">
              {t("Contact Us", "تواصل معنا")}
            </Link>
            <Link href="/" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl border border-gray-300 dark:border-dark-600 text-dark-900 dark:text-white font-bold hover:border-neon-400/30 transition-all">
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
