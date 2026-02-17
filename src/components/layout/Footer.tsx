"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Triangle, Github, Linkedin, Twitter, Mail } from "lucide-react";
import content from "@/data/content.json";

/**
 * Footer - Full-width footer with neon accent, social links, and branding.
 */
export default function Footer() {
  const { t, isArabic } = useLanguage();
  const nav = content.nav;
  const footer = content.footer;

  const navLinks = [
    { href: "#hero", label: t(nav.home.en, nav.home.ar) },
    { href: "#services", label: t(nav.services.en, nav.services.ar) },
    { href: "#portfolio", label: t(nav.portfolio.en, nav.portfolio.ar) },
    { href: "#about", label: t(nav.about.en, nav.about.ar) },
    { href: "#contact", label: t(nav.contact.en, nav.contact.ar) },
  ];

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative bg-gray-100 dark:bg-dark-900 border-t border-gray-200 dark:border-neon-400/10">
      {/* Neon accent line at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-400 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Triangle className="w-7 h-7 text-neon-400 fill-neon-400/20" strokeWidth={2} />
              {isArabic ? (
                <span className="text-xl font-bold text-dark-900 dark:text-white font-arabic">
                  <span className="text-neon-400">بيرا</span>فلو
                </span>
              ) : (
                <span className="text-xl font-bold text-dark-900 dark:text-white">
                  Pyra<span className="text-neon-400">Flow</span>
                </span>
              )}
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              {t(footer.tagline.en, footer.tagline.ar)}
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              {[Github, Linkedin, Twitter, Mail].map((Icon, i) => (
                <button
                  key={i}
                  className="p-2 rounded-lg bg-gray-200 dark:bg-dark-700 text-gray-600 dark:text-gray-400 hover:bg-neon-400 hover:text-dark-900 transition-all duration-200 cursor-pointer"
                  aria-label="Social link"
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-dark-900 dark:text-white uppercase tracking-wider mb-4">
              {t("Quick Links", "روابط سريعة")}
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-sm text-gray-600 dark:text-gray-400 hover:text-neon-500 dark:hover:text-neon-400 transition-colors duration-200 cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold text-dark-900 dark:text-white uppercase tracking-wider mb-4">
              {t("Contact", "اتصل بنا")}
            </h3>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>{content.contact.info.email}</li>
              <li>{content.contact.info.phone}</li>
              <li>{t(content.contact.info.address.en, content.contact.info.address.ar)}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-dark-700 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-500">
            {t(footer.copyright.en, footer.copyright.ar)}
          </p>
        </div>
      </div>
    </footer>
  );
}
