"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import GlossyButton from "@/components/ui/GlossyButton";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionTitle from "@/components/ui/SectionTitle";
import content from "@/data/content.json";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";

/**
 * ContactSection - Contact form with glossy inputs and info cards.
 * Includes form validation and success state animation.
 */
export default function ContactSection() {
  const { t } = useLanguage();
  const contactData = content.contact;
  const form = contactData.form;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock form submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 3000);
  };

  const inputStyles =
    "w-full px-4 py-3 rounded-xl bg-white dark:bg-dark-700/50 border border-gray-200 dark:border-dark-600 text-dark-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-neon-400 focus:ring-2 focus:ring-neon-400/20 transition-all duration-200";

  return (
    <SectionWrapper id="contact" gradient>
      <SectionTitle
        title={t(contactData.title.en, contactData.title.ar)}
        subtitle={t(contactData.subtitle.en, contactData.subtitle.ar)}
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 md:gap-12">
        {/* Contact Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Email Card */}
          <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/80 dark:bg-dark-700/30 backdrop-blur-sm border border-gray-200/50 dark:border-neon-400/10 hover:border-neon-400/30 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-neon-400/10 flex items-center justify-center flex-shrink-0">
              <Mail className="w-5 h-5 text-neon-500 dark:text-neon-400" />
            </div>
            <div>
              <h4 className="font-semibold text-dark-900 dark:text-white text-sm mb-1">
                {t("Email", "البريد الإلكتروني")}
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {contactData.info.email}
              </p>
            </div>
          </div>

          {/* Phone Card */}
          <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/80 dark:bg-dark-700/30 backdrop-blur-sm border border-gray-200/50 dark:border-neon-400/10 hover:border-neon-400/30 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-neon-400/10 flex items-center justify-center flex-shrink-0">
              <Phone className="w-5 h-5 text-neon-500 dark:text-neon-400" />
            </div>
            <div>
              <h4 className="font-semibold text-dark-900 dark:text-white text-sm mb-1">
                {t("Phone", "الهاتف")}
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {contactData.info.phone}
              </p>
            </div>
          </div>

          {/* Address Card */}
          <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/80 dark:bg-dark-700/30 backdrop-blur-sm border border-gray-200/50 dark:border-neon-400/10 hover:border-neon-400/30 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-neon-400/10 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5 text-neon-500 dark:text-neon-400" />
            </div>
            <div>
              <h4 className="font-semibold text-dark-900 dark:text-white text-sm mb-1">
                {t("Address", "العنوان")}
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {t(contactData.info.address.en, contactData.info.address.ar)}
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-3">
          <div className="p-6 md:p-8 rounded-2xl bg-white/80 dark:bg-dark-700/30 backdrop-blur-sm border border-gray-200/50 dark:border-neon-400/10">
            {submitted ? (
              /* Success State */
              <div className="flex flex-col items-center justify-center py-12 animate-scale-in">
                <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mb-4">
                  <CheckCircle className="w-8 h-8 text-green-500" />
                </div>
                <p className="text-lg font-semibold text-dark-900 dark:text-white">
                  {t(form.success.en, form.success.ar)}
                </p>
              </div>
            ) : (
              /* Form */
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {t(form.name.en, form.name.ar)}
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className={inputStyles}
                      placeholder={t("John Doe", "أحمد محمد")}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {t(form.email.en, form.email.ar)}
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className={inputStyles}
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t(form.subject.en, form.subject.ar)}
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className={inputStyles}
                    placeholder={t("Project inquiry", "استفسار عن مشروع")}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t(form.message.en, form.message.ar)}
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className={`${inputStyles} resize-none`}
                    placeholder={t(
                      "Tell us about your project...",
                      "أخبرنا عن مشروعك..."
                    )}
                  />
                </div>

                <GlossyButton type="submit" variant="primary" size="lg" className="w-full">
                  <Send className="w-4 h-4" />
                  {t(form.submit.en, form.submit.ar)}
                </GlossyButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
