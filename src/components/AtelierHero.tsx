import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { socialLinks } from "../data/portfolio";
import { ArrowRightIcon, ArrowUpRightIcon, FileTextIcon, GitHubIcon, LinkedInIcon } from "./Icons";
import PortfolioImage from "./PortfolioImage";

interface AtelierHeroProps {
  onOpenResume: () => void;
  onOpenCaseStudy: (id: string) => void;
}

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

function AnimatedKpiValue({
  target,
  decimals,
  plus = false,
}: {
  target: number;
  decimals: number;
  plus?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReduced = useReducedMotion();

  const formatNum = (val: number) => `${val.toFixed(decimals)}${plus ? "+" : ""}`;

  const [display, setDisplay] = useState(() => formatNum(target));

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      setDisplay(formatNum(target));
      return;
    }

    let raf = 0;
    const duration = 700;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setDisplay(`${(target * eased).toFixed(decimals)}${plus ? "+" : ""}`);
      if (elapsed < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(formatNum(target));
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, decimals, plus, prefersReduced]);

  return <span ref={ref}>{display}</span>;
}

export default function AtelierHero({ onOpenResume, onOpenCaseStudy }: AtelierHeroProps) {
  const { language, t } = useLanguage();
  const [focusIndex, setFocusIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.("(min-width: 1024px)");
    if (!mq) return;
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  const disciplines = [
    {
      key: "fullstack",
      label: t("focusTab1"),
      desc: t("focusDesc1"),
      targetId: "rintisku",
      tag: "Next.js · Express.js · MySQL",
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
          { target: 3.72, decimals: 2, plus: false, suffix: "/4.00", label: "IPK Cum Laude · D3 TI UNS" },
          { target: 5, decimals: 0, plus: true, suffix: "Proyek", label: "Proyek Selesai" },
          { target: 2, decimals: 0, plus: false, suffix: "Magang", label: "Magang Industri" },
          { target: 1, decimals: 0, plus: true, suffix: "Tahun", label: "Tahun Pengalaman" },
        ]
      : [
          { target: 3.72, decimals: 2, plus: false, suffix: "/4.00", label: "Cum Laude GPA · Informatics UNS" },
          { target: 5, decimals: 0, plus: true, suffix: "Projects", label: "Completed Projects" },
          { target: 2, decimals: 0, plus: false, suffix: "Internships", label: "Industry Internships" },
          { target: 1, decimals: 0, plus: true, suffix: "Year", label: "Years Experience" },
        ];

  const activeFocus = disciplines[focusIndex];

  return (
    <section
      ref={sectionRef}
      id="intro"
      className="relative w-full pt-6 pb-14 sm:pt-10 sm:pb-20 lg:pt-32 lg:pb-24 bg-void bg-texture-noise border-b border-ivory/10 overflow-hidden"
    >
      {/* Subtle architectural coordinate grid + soft radial focal halo */}
      <div
        aria-hidden="true"
        style={{
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 35%, rgba(0, 0, 0, 1) 30%, transparent 96%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 35%, rgba(0, 0, 0, 1) 30%, transparent 96%)",
        }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-texture-grid"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-100"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 0%, rgba(37, 99, 235, 0.085), transparent 72%)",
        }}
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-ivory/10 text-xs"
        >
          <span className="inline-flex items-center gap-2 font-medium text-ash">
            <span className="w-2 h-2 rounded-full bg-volt shrink-0" aria-hidden="true" />
            <span>{t("statusAvailable")}</span>
            <span className="text-ivory/30" aria-hidden="true">/</span>
            <span>{t("heroCoord")}</span>
          </span>
          <span className="font-mono text-[11px] font-medium text-emberdeep">
            {t("heroBadge")}
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col">
            <div>
              <h1 className="font-display font-extrabold text-[clamp(2.25rem,5.4vw,4.35rem)] leading-[1.06] tracking-[-0.03em] text-ivory mb-5 sm:mb-6">
                <motion.span
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                  className="inline-block"
                >
                  {t("heroHeadlinePre")}{" "}
                  <span className="font-serif italic font-normal text-emberdeep text-[1.08em]">
                    {t("heroHeadlineAccent")}
                  </span>
                </motion.span>{" "}
                <br className="hidden sm:block" />
                <motion.span
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
                  className="inline-block"
                >
                  {t("heroHeadlineMid")}{" "}
                  <span className="relative inline-block">
                    {t("heroHeadlineAccent2")}
                    <motion.span
                      aria-hidden="true"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.6, delay: 0.28, ease: EASE_OUT_EXPO }}
                      style={{ transformOrigin: "left center" }}
                      className="absolute inset-x-0 -bottom-1 h-[3px] rounded-full bg-ember/40"
                    />
                  </span>
                </motion.span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14, ease: EASE_OUT_EXPO }}
                className="text-[15px] sm:text-[17px] text-ash max-w-2xl leading-[1.7] mb-7 sm:mb-8"
              >
                {t("heroSub")}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: EASE_OUT_EXPO }}
              className="flex flex-wrap items-center gap-3 mb-8 sm:mb-10"
            >
              <motion.a
                href="#work"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-ember hover:bg-emberdeep text-white text-sm font-semibold shadow-sm transition-colors duration-200"
              >
                <span>{t("heroCtaWork")}</span>
                <ArrowRightIcon className="w-4 h-4" />
              </motion.a>

              <motion.button
                type="button"
                onClick={onOpenResume}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-ivory/15 bg-slatebase hover:border-ember/50 text-ivory text-sm font-semibold transition-colors duration-200"
              >
                <FileTextIcon className="w-4 h-4 text-emberdeep" />
                <span>{t("heroCtaResume")}</span>
              </motion.button>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <motion.a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 sm:flex-none h-12 sm:w-12 rounded-xl border border-ivory/15 bg-void hover:border-ember/50 hover:text-emberdeep flex items-center justify-center gap-2 text-ash transition-colors text-xs font-medium"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span className="sm:hidden">GitHub</span>
                </motion.a>
                <motion.a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 sm:flex-none h-12 sm:w-12 rounded-xl border border-ivory/15 bg-void hover:border-ember/50 hover:text-emberdeep flex items-center justify-center gap-2 text-ash transition-colors text-xs font-medium"
                >
                  <LinkedInIcon className="w-4 h-4" />
                  <span className="sm:hidden">LinkedIn</span>
                </motion.a>
              </div>
            </motion.div>

            {/* Interactive Discipline Switcher */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: EASE_OUT_EXPO }}
              className="rounded-2xl border border-ivory/12 bg-slatebase p-3.5 sm:p-5"
            >
              <div
                role="tablist"
                aria-label={language === "id" ? "Fokus keahlian" : "Engineering disciplines"}
                className="grid grid-cols-3 items-center gap-1 p-1 rounded-xl bg-void border border-ivory/10 mb-3.5 sm:flex sm:flex-wrap sm:items-center sm:gap-1.5 sm:p-0 sm:rounded-none sm:bg-transparent sm:border-0 sm:border-b sm:border-ivory/10 sm:pb-3"
              >
                {disciplines.map((item, idx) => {
                  const selected = idx === focusIndex;
                  return (
                    <motion.button
                      key={item.key}
                      id={`hero-tab-${item.key}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls={`hero-panel-${item.key}`}
                      onClick={() => setFocusIndex(idx)}
                      whileTap={{ scale: 0.97 }}
                      className={`relative min-h-[42px] sm:min-h-0 flex items-center justify-center px-1.5 sm:px-3.5 py-2 rounded-lg text-[11px] sm:text-xs font-semibold leading-tight tracking-[-0.015em] sm:tracking-normal text-center transition-colors ${
                        selected ? "text-white" : "text-ash hover:text-ivory"
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="hero-discipline-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-ember"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </motion.button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFocus.key}
                  id={`hero-panel-${activeFocus.key}`}
                  role="tabpanel"
                  aria-labelledby={`hero-tab-${activeFocus.key}`}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-mono text-[11px] text-emberdeep font-medium mb-1">
                      {activeFocus.tag}
                    </p>
                    <p className="text-sm text-ivory/90 leading-relaxed max-w-xl">
                      {activeFocus.desc}
                    </p>
                  </div>
                  <motion.button
                    type="button"
                    onClick={() => onOpenCaseStudy(activeFocus.targetId)}
                    whileHover={{ x: 2 }}
                    whileTap={{ scale: 0.97 }}
                    className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-ivory/15 bg-void hover:border-ember/50 hover:text-emberdeep text-xs font-semibold text-ivory transition-colors self-start sm:self-center"
                  >
                    <span>Case Study</span>
                    <ArrowUpRightIcon className="w-3.5 h-3.5" />
                  </motion.button>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          <motion.div
            style={isDesktop && !prefersReduced ? { y: portraitParallaxY } : undefined}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl border border-ivory/12 bg-slatebase p-3 shadow-sm lg:shadow-[0_18px_45px_-18px_rgb(15_23_42/0.12)]">
              <div className="relative aspect-[4/4.3] rounded-2xl overflow-hidden bg-slateelev group">
                <PortfolioImage
                  src="/img/profile.webp"
                  alt="Andrian Dwi Saputra"
                  priority
                  wipeDirection="up"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out lg:group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent pointer-events-none" />

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.34, ease: EASE_OUT_EXPO }}
                  className="absolute bottom-3 left-3 right-3 rounded-xl border border-white/20 bg-white/95 dark:bg-slate-900/95 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white leading-tight">
                        Andrian Dwi Saputra
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                        Full-Stack · Mobile · IoT &amp; AI Engineer
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-ember text-white font-mono text-[11px] font-semibold shrink-0">
                      UNS &apos;26
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Hairline Verified Engineering Metrics with Animated Count-Up */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24, ease: EASE_OUT_EXPO }}
          className="mt-10 sm:mt-14 pt-7 sm:pt-8 border-t border-ivory/10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8"
        >
          {kpis.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.26 + idx * 0.05, ease: EASE_OUT_EXPO }}
              className="flex flex-col group p-3.5 sm:p-4 rounded-xl border border-ivory/10 bg-slatebase/75 lg:p-0 lg:rounded-none lg:border-0 lg:bg-transparent"
            >
              <div className="flex items-baseline gap-1.5 flex-wrap">
                <span className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-ivory tabular-nums group-hover:text-emberdeep transition-colors">
                  <AnimatedKpiValue
                    target={item.target}
                    decimals={item.decimals}
                    plus={item.plus}
                  />
                </span>
                <span className="text-xs font-semibold text-emberdeep">{item.suffix}</span>
              </div>
              <p className="text-xs text-ash mt-1 leading-snug">{item.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
