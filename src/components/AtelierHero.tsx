import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { socialLinks } from "../data/portfolio";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  FileTextIcon,
  GitHubIcon,
  LinkedInIcon,
} from "./Icons";

interface AtelierHeroProps {
  onOpenResume: () => void;
  onOpenCaseStudy: (id: string) => void;
}

export default function AtelierHero({ onOpenResume, onOpenCaseStudy }: AtelierHeroProps) {
  const { language, t } = useLanguage();
  const [focusIndex, setFocusIndex] = useState(0);

  const disciplines = [
    {
      key: "fullstack",
      label: t("focusTab1"),
      desc: t("focusDesc1"),
      targetId: "rintisku",
      tag: "Next.js · Express · MySQL",
    },
    {
      key: "iot-ai",
      label: t("focusTab2"),
      desc: t("focusDesc2"),
      targetId: "growsafe",
      tag: "ESP32 · FastAPI · YOLOv11s",
    },
    {
      key: "mobile-ui",
      label: t("focusTab3"),
      desc: t("focusDesc3"),
      targetId: "rintisku-ui",
      tag: "React Native · Figma",
    },
  ];

  const kpis =
    language === "id"
      ? [
          { value: "3.72", suffix: "/4.00", label: "IPK Cum Laude · D3 TI UNS" },
          { value: "5+", suffix: " Proyek", label: "Proyek Selesai" },
          { value: "2", suffix: " Magang", label: "Magang Industri" },
          { value: "1+", suffix: " Tahun", label: "Tahun Pengalaman" },
        ]
      : [
          { value: "3.72", suffix: "/4.00", label: "Cum Laude GPA · Informatics UNS" },
          { value: "5+", suffix: " Projects", label: "Projects Completed" },
          { value: "2", suffix: " Internships", label: "Industry Internships" },
          { value: "1+", suffix: " Years", label: "Years Experience" },
        ];

  const activeFocus = disciplines[focusIndex];

  return (
    <section
      id="intro"
      className="relative w-full pt-[72px] pb-10 sm:pt-24 sm:pb-16 bg-void bg-atelier-grid border-b border-ivory/10 overflow-hidden"
    >
      {/* Subtle architectural ember corner aura — static, crisp, never overwhelms */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 w-[340px] sm:w-[540px] h-[340px] sm:h-[540px] rounded-full bg-ember/[0.08] blur-[120px] sm:blur-[140px]"
      />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Top Metadata Blueprint Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-2.5 sm:py-3 border-y border-ivory/10 mb-7 sm:mb-12 font-mono text-[10px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.14em] uppercase"
        >
          <span className="text-ash">{t("heroCoord")}</span>
          <span className="inline-flex items-center gap-2 text-ivory">
            <span className="w-2 h-2 bg-ember inline-block shrink-0" />
            <span>{t("heroBadge")}</span>
          </span>
        </motion.div>

        {/* Main 12-Col Swiss Split Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Narrative & Interactive Focus Column */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-ember mb-3 sm:mb-4">
                01 // SOFTWARE ENGINEER DOSSIER
              </p>

              <h1 className="font-display font-extrabold text-[clamp(2rem,8.5vw,4.75rem)] leading-[1.04] sm:leading-[0.98] tracking-[-0.03em] text-ivory mb-5 sm:mb-6">
                {t("heroHeadlinePre")}{" "}
                <span className="font-serif italic font-normal text-ember text-[1.12em]">
                  {t("heroHeadlineAccent")}
                </span>{" "}
                <br className="hidden sm:block" />
                {t("heroHeadlineMid")}{" "}
                <span className="font-serif italic font-normal text-paper text-[1.12em] underline decoration-ember/70 decoration-2 underline-offset-4 sm:underline-offset-8">
                  {t("heroHeadlineAccent2")}
                </span>
              </h1>

              <p className="text-[15px] sm:text-base md:text-lg text-ash max-w-2xl leading-relaxed mb-6 sm:mb-8">
                {t("heroSub")}
              </p>
            </motion.div>

            {/* Interactive Discipline Lens Switcher */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="border border-ivory/15 bg-slatebase p-3.5 sm:p-5 mb-6 sm:mb-8"
            >
              <div className="grid grid-cols-3 sm:flex sm:flex-wrap items-center gap-1.5 sm:gap-2 border-b border-ivory/10 pb-3 mb-3.5 sm:mb-4">
                {disciplines.map((item, idx) => {
                  const selected = idx === focusIndex;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setFocusIndex(idx)}
                      className={`relative px-2 sm:px-3 py-2 sm:py-1.5 font-mono text-[10px] sm:text-xs transition-colors text-center leading-tight ${
                        selected ? "text-void font-bold" : "text-ash hover:text-ivory"
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="hero-discipline-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 bg-volt"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFocus.key}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-mono text-[11px] text-ember uppercase tracking-wider mb-1">
                      {activeFocus.tag}
                    </p>
                    <p className="text-sm text-ivory/90 leading-relaxed max-w-xl">
                      {activeFocus.desc}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(activeFocus.targetId)}
                    className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 border border-ivory/20 hover:border-ember text-xs font-mono text-ivory hover:text-ember transition-colors self-start sm:self-center"
                  >
                    <span>Case Study</span>
                    <ArrowUpRightIcon className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Primary CTA Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3"
            >
              <a
                href="#work"
                className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 bg-ember hover:bg-ivory text-void font-mono text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>{t("heroCtaWork")}</span>
                <ArrowDownIcon className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 border border-ivory/25 hover:border-ivory text-ivory font-mono text-xs font-semibold uppercase tracking-wider transition-colors bg-slatebase"
              >
                <FileTextIcon className="w-4 h-4 text-ember" />
                <span>{t("heroCtaResume")}</span>
              </button>

              <div className="col-span-2 sm:col-span-1 flex items-center justify-center sm:justify-start gap-2 sm:ml-2">
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="flex-1 sm:flex-none h-11 sm:w-11 border border-ivory/15 hover:border-ember bg-slatebase flex items-center justify-center gap-2 text-ash hover:text-ivory transition-colors font-mono text-xs"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span className="sm:hidden">GitHub</span>
                </a>
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="flex-1 sm:flex-none h-11 sm:w-11 border border-ivory/15 hover:border-ember bg-slatebase flex items-center justify-center gap-2 text-ash hover:text-ivory transition-colors font-mono text-xs"
                >
                  <LinkedInIcon className="w-4 h-4" />
                  <span className="sm:hidden">LinkedIn</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Viewfinder Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative border border-ivory/20 bg-slatebase p-3">
              {/* Architectural Corner Crosshairs */}
              <span className="absolute -top-2 -left-2 font-mono text-xs text-ember select-none">+</span>
              <span className="absolute -top-2 -right-2 font-mono text-xs text-ember select-none">+</span>
              <span className="absolute -bottom-2 -left-2 font-mono text-xs text-ember select-none">+</span>
              <span className="absolute -bottom-2 -right-2 font-mono text-xs text-ember select-none">+</span>

              {/* Portrait Header Plate */}
              <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-ivory/10 font-mono text-[10px] tracking-[0.16em] text-ash uppercase">
                <span>PORTRAIT // PROFILE_02</span>
                <span className="text-volt">● VERIFIED ENGINEER</span>
              </div>

              {/* Studio Portrait Image */}
              <div className="relative aspect-[4/4.2] sm:aspect-[4/4.6] overflow-hidden bg-void group">
                <img
                  src="/img/profile.jpeg"
                  alt="Andrian Dwi Saputra, A.Md.Kom."
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void via-void/20 to-transparent opacity-80 pointer-events-none" />

                {/* Bottom Overlay Dossier Plate */}
                <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3 sm:left-3 sm:right-3 border border-ivory/20 bg-void/85 backdrop-blur-md p-3 sm:p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-display font-bold text-sm sm:text-base text-ivory leading-tight">
                        Andrian Dwi Saputra, A.Md.Kom.
                      </p>
                      <p className="font-mono text-[10px] sm:text-[11px] text-ash mt-1">
                        Full-Stack · Mobile · IoT &amp; AI Engineer
                      </p>
                    </div>
                    <span className="px-2 py-0.5 bg-ember text-void font-mono text-[10px] font-bold uppercase shrink-0">
                      UNS '26
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Architectural KPI Telemetry Strip (clean 1px hairline grid on mobile 2x2 & desktop 1x4) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25 }}
          className="mt-9 sm:mt-12 md:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-px bg-ivory/15 border border-ivory/15"
        >
          {kpis.map((item, idx) => (
            <div key={idx} className="bg-slatebase p-4 sm:p-6 flex flex-col justify-between">
              <div className="flex items-baseline gap-1 flex-wrap">
                <span className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight text-ivory tabular-nums">
                  {item.value}
                </span>
                <span className="font-mono text-[11px] sm:text-xs text-ember font-semibold">
                  {item.suffix}
                </span>
              </div>
              <p className="font-mono text-[10px] sm:text-[11px] text-ash uppercase tracking-wider mt-1.5 sm:mt-2 leading-snug">
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

