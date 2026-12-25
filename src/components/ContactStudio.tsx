import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";
import { useLanguage } from "../context/LanguageContext";
import { socialLinks } from "../data/portfolio";
import { FileTextIcon, MailIcon } from "./Icons";
import {
  EASE_OUT_EXPO,
  KineticHeadline,
  SectionWatermark,
} from "./ScrollMotion";

interface ContactStudioProps {
  onOpenResume: () => void;
}

export default function ContactStudio({ onOpenResume }: ContactStudioProps) {
  const { language, t } = useLanguage();
  const [senderName, setSenderName] = useState("");
  const [topicIndex, setTopicIndex] = useState(0);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: string; message?: string }>({});

  const topics =
    language === "id"
      ? ["Full-Stack Web", "Mobile App", "IoT & AI", "Peluang Kerja / Magang"]
      : ["Full-Stack Web", "Mobile App", "IoT & AI", "Full-Time / Contract"];

  const focusScopes =
    language === "id"
      ? [
          {
            code: "01",
            title: "Aplikasi Web & ERP",
            detail: "Next.js, Express.js, MySQL, dan autentikasi RBAC.",
          },
          {
            code: "02",
            title: "Aplikasi Mobile Lintas Platform",
            detail: "React Native beserta sistem komponen Figma.",
          },
          {
            code: "03",
            title: "Telemetri IoT & Visi AI",
            detail: "Integrasi ESP32, FastAPI asinkron, dan deteksi YOLOv11s.",
          },
        ]
      : [
          {
            code: "01",
            title: "Web Platforms & ERP",
            detail: "Next.js, Express.js, MySQL, and multi-role RBAC.",
          },
          {
            code: "02",
            title: "Cross-Platform Mobile",
            detail: "React Native paired with Figma component systems.",
          },
          {
            code: "03",
            title: "IoT Telemetry & AI Vision",
            detail: "ESP32 hardware sensors, async FastAPI, and YOLOv11s.",
          },
        ];

  const activeTopic = topics[topicIndex] ?? topics[0];

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; message?: string } = {};
    if (!senderName.trim()) {
      nextErrors.name =
        language === "id" ? "Nama wajib diisi." : "Please enter your name.";
    }
    if (!message.trim()) {
      nextErrors.message =
        language === "id" ? "Ringkasan pesan wajib diisi." : "Please enter your message.";
    }

    if (nextErrors.name || nextErrors.message) {
      setErrors(nextErrors);
      toast.error(
        language === "id"
          ? "Mohon lengkapi nama dan pesan Anda terlebih dahulu."
          : "Please enter your name and brief message first."
      );
      return;
    }
    setErrors({});

    const subject = encodeURIComponent(
      `[Portfolio · ${activeTopic}] Inquiry from ${senderName.trim()}`
    );
    const body = encodeURIComponent(
      `Halo Andrian,\n\nNama: ${senderName.trim()}\nTopik: ${activeTopic}\n\nPesan:\n${message.trim()}\n`
    );

    window.location.href = `mailto:${socialLinks.email}?subject=${subject}&body=${body}`;
    toast.success(
      language === "id"
        ? "Membuka aplikasi email dengan draf siap kirim."
        : "Opening your email client with a pre-filled draft."
    );
  };

  return (
    <section
      id="contact"
      className="relative w-full pt-16 pb-14 sm:pt-20 sm:pb-16 bg-cobalt-blueprint bg-texture-noise text-white transition-colors duration-300 overflow-x-clip"
    >
      <SectionWatermark indexLabel="05" invert />
      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Collaboration Intro & Service Scope arriving calmly from Left */}
          <motion.div
            initial={{ opacity: 0, x: -22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.48, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 flex flex-col"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-50 mb-2.5">
              {t("contactEyebrow")}
            </p>
            <KineticHeadline
              prefix={t("contactTitlePre")}
              accent={t("contactTitleAccent")}
              className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] tracking-[-0.03em] text-white leading-[1.1] mb-4"
              accentClassName="font-serif italic font-normal text-blue-100"
            />
            <p className="text-sm sm:text-base text-blue-50 leading-relaxed mb-6">
              {t("contactSub")}
            </p>

            {/* Availability & Engineering Scope Summary inside Sapphire Surface */}
            <div className="rounded-2xl bg-[#0F276D]/55 border border-white/20 p-5 sm:p-6 mb-6">
              <div className="flex flex-wrap items-center gap-2 pb-4 mb-4 border-b border-white/20 text-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-300 shrink-0" aria-hidden="true" />
                <span className="font-semibold text-white">{t("statusAvailable")}</span>
                <span className="text-blue-200/70" aria-hidden="true">/</span>
                <span className="text-blue-50">{t("heroCoord")}</span>
              </div>

              <ul className="space-y-3.5">
                {focusScopes.map((item, idx) => (
                  <motion.li
                    key={item.code}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.35, delay: 0.06 + idx * 0.06, ease: EASE_OUT_EXPO }}
                    className="flex items-start gap-3 hover:translate-x-1 transition-transform duration-200"
                  >
                    <span className="font-mono text-[11px] font-semibold text-blue-100 pt-0.5 shrink-0">
                      {item.code}
                    </span>
                    <div>
                      <p className="text-xs sm:text-[13px] font-semibold text-white leading-snug">
                        {item.title}
                      </p>
                      <p className="text-xs text-blue-50/90 leading-relaxed mt-0.5">{item.detail}</p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div>
              <motion.button
                type="button"
                onClick={onOpenResume}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-white hover:bg-blue-50 text-[#1E40AF] text-xs sm:text-sm font-semibold shadow-sm transition-colors"
              >
                <FileTextIcon className="w-4 h-4 text-[#1E40AF]" />
                <span>{t("heroCtaResume")}</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Right Column: Elevated Quick Brief Composer Card arriving calmly from Right */}
          <motion.div
            initial={{ opacity: 0, x: 22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.48, delay: 0.06, ease: EASE_OUT_EXPO }}
            className="lg:col-span-7 rounded-2xl bg-paperlight text-ivory border border-white/25 shadow-lg lg:shadow-[0_24px_60px_-20px_rgb(15_23_42/0.45)] p-5 sm:p-8"
          >
            <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-ivory/10">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-ivory">
                QUICK BRIEF COMPOSER
              </span>
              <span className="font-mono text-[11px] font-medium text-ash">MAILTO DRAFT</span>
            </div>

            <form noValidate onSubmit={handleComposeSubmit} className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold text-ash mb-1.5">
                  {t("formName")}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={senderName}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  onChange={(e) => {
                    setSenderName(e.target.value);
                    if (errors.name && e.target.value.trim()) {
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }
                  }}
                  placeholder={language === "id" ? "Contoh: Budi Santoso" : "e.g. Alex Morgan"}
                  className={`w-full px-4 py-3 rounded-xl bg-slatebase border focus:border-ember text-sm text-ivory placeholder:text-ash focus:outline-none transition-colors ${
                    errors.name ? "border-red-600" : "border-ivory/15"
                  }`}
                />
                <AnimatePresence>
                  {errors.name && (
                    <motion.p
                      id="contact-name-error"
                      role="alert"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="text-xs text-red-600 dark:text-red-400 font-semibold mt-1.5"
                    >
                      {errors.name}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <div>
                <span id="contact-topic-label" className="block text-xs font-semibold text-ash mb-1.5">
                  {t("formTopic")}
                </span>
                <div role="group" aria-labelledby="contact-topic-label" className="flex flex-wrap gap-2">
                  {topics.map((item, idx) => {
                    const active = topicIndex === idx;
                    return (
                      <motion.button
                        key={item}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setTopicIndex(idx)}
                        whileTap={{ scale: 0.96 }}
                        className={`relative px-3.5 py-2.5 min-h-[44px] rounded-xl text-xs font-medium border transition-colors ${
                          active
                            ? "border-ember text-white font-semibold"
                            : "border-ivory/15 bg-slatebase text-ash hover:text-ivory"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="contact-topic-pill"
                            transition={{ type: "spring", stiffness: 380, damping: 32 }}
                            className="absolute inset-0 rounded-xl bg-ember"
                          />
                        )}
                        <span className="relative z-10">{item}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="contact-msg" className="block text-xs font-semibold text-ash mb-1.5">
                  {t("formMessage")}
                </label>
                <textarea
                  id="contact-msg"
                  rows={4}
                  required
                  value={message}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-msg-error" : undefined}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message && e.target.value.trim()) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  placeholder={
                    language === "id"
                      ? "Ceritakan proyek, peran, atau kebutuhan sistem Anda..."
                      : "Tell me about your project, role, or engineering needs..."
                  }
                  className={`w-full px-4 py-3 rounded-xl bg-slatebase border focus:border-ember text-sm text-ivory placeholder:text-ash focus:outline-none resize-none transition-colors ${
                    errors.message ? "border-red-600" : "border-ivory/15"
                  }`}
                />
                <AnimatePresence>
                  {errors.message && (
                    <motion.p
                      id="contact-msg-error"
                      role="alert"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="text-xs text-red-600 dark:text-red-400 font-semibold mt-1.5"
                    >
                      {errors.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <span className="text-xs text-ash">{t("formHint")}</span>
                <motion.button
                  type="submit"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-xl bg-ember hover:bg-emberdeep text-white text-xs font-semibold transition-colors shrink-0"
                >
                  <MailIcon className="w-4 h-4" />
                  <span>{t("formSend")}</span>
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
