import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { useDialogA11y } from "../hooks/useDialogA11y";
import { caseStudies, projectsData } from "../data/portfolio";
import PortfolioImage from "./PortfolioImage";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CloseIcon,
  ArrowUpRightIcon,
  GitHubIcon,
  GlobeIcon,
  FigmaIcon,
  ZoomInIcon,
} from "./Icons";

interface CaseStudyDrawerProps {
  projectId: string | null;
  onSelectProject: (id: string) => void;
  onClose: () => void;
  onInspectImage: (img: { src: string; caption: string }) => void;
}

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

function renderInline(text: string) {
  const tokenRegex = /(\*\*[^*]+?\*\*|\*[^*]+?\*|`[^`]+?`)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, index) => {
    if (!part) return null;

    if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
      return (
        <strong key={index} className="text-ivory font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith("*") && part.endsWith("*") && part.length >= 2) {
      return (
        <em key={index} className="italic text-ivory/85">
          {part.slice(1, -1)}
        </em>
      );
    }

    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      return (
        <code
          key={index}
          className="px-1.5 py-0.5 rounded-md bg-slateelev font-mono text-[13px] text-emberdeep font-semibold"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    return part;
  });
}

function renderContent(text: string) {
  const lines = text.split("\n");
  return lines.map((line, i) => {
    const trimmed = line.trim();

    if (trimmed === "") {
      return <div key={i} className="h-2.5" />;
    }

    if (/^\*\*[^*]+?\*\*$/.test(trimmed)) {
      return (
        <h3
          key={i}
          className="font-display font-bold text-base sm:text-lg text-ivory mt-6 mb-2 tracking-tight"
        >
          {trimmed.slice(2, -2)}
        </h3>
      );
    }

    if (trimmed.startsWith("•") || trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      const content = trimmed.startsWith("•") ? trimmed.slice(1).trim() : trimmed.slice(2).trim();
      return (
        <div key={i} className="flex gap-3 mb-2.5 items-start">
          <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-ember shrink-0" />
          <p className="text-[15px] leading-7 text-ivory/90 flex-1">{renderInline(content)}</p>
        </div>
      );
    }

    return (
      <p key={i} className="text-[15px] leading-7 text-ivory/90 mb-2">
        {renderInline(line)}
      </p>
    );
  });
}

export default function CaseStudyDrawer({
  projectId,
  onSelectProject,
  onClose,
  onInspectImage,
}: CaseStudyDrawerProps) {
  const { language, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const desktopSidebarRef = useRef<HTMLDivElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);
  const mobileBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const desktopBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const progressBarRef = useRef<HTMLDivElement>(null);
  const programmaticLockRef = useRef<{
    key: string;
    targetTop: number;
    expiresAt: number;
  } | null>(null);
  const mobileNavTouchingRef = useRef(false);
  const mobileNavTouchTimerRef = useRef<number | null>(null);
  const [activeSection, setActiveSection] = useState<string>("problem");

  const projects = projectsData[language];
  const currentIdx = projectId ? projects.findIndex((p) => p.id === projectId) : -1;
  const projectMeta = currentIdx >= 0 ? projects[currentIdx] : null;
  const study = projectId ? caseStudies[language][projectId] : null;

  const prevProject =
    currentIdx >= 0 ? projects[(currentIdx - 1 + projects.length) % projects.length] : null;
  const nextProject =
    currentIdx >= 0 ? projects[(currentIdx + 1) % projects.length] : null;

  const sectionLabels = useMemo(
    () =>
      language === "id"
        ? [
            { key: "problem", label: "01 · Rumusan Masalah" },
            { key: "solution", label: "02 · Solusi & Arsitektur" },
            { key: "challenges", label: "03 · Tantangan Teknis" },
            { key: "testing", label: "04 · Fase Pengujian" },
          ]
        : [
            { key: "problem", label: "01 · Problem Statement" },
            { key: "solution", label: "02 · Architecture & Solution" },
            { key: "challenges", label: "03 · Technical Challenges" },
            { key: "testing", label: "04 · Testing & Validation" },
          ],
    [language]
  );

  const hasDocs = Boolean(study?.documentation && study.documentation.length > 0);
  const docsLabel = t("caseStudyDocs");

  const navSections = useMemo(
    () => [
      ...sectionLabels,
      ...(hasDocs ? [{ key: "docs", label: docsLabel }] : []),
    ],
    [sectionLabels, hasDocs, docsLabel]
  );

  const sectionKeysId = navSections.map((s) => s.key).join(",");

  useDialogA11y({
    open: Boolean(study),
    onClose,
    containerRef: drawerRef,
  });

  useEffect(() => {
    return () => {
      if (mobileNavTouchTimerRef.current !== null) {
        window.clearTimeout(mobileNavTouchTimerRef.current);
      }
    };
  }, []);

  // Reset scroll offsets and scroll-spy state when opening or switching case studies
  useEffect(() => {
    if (!study) return;
    programmaticLockRef.current = null;
    mobileNavTouchingRef.current = false;
    setActiveSection("problem");
    scrollContainerRef.current?.scrollTo({ top: 0 });
    if (mobileNavRef.current) {
      mobileNavRef.current.scrollLeft = 0;
    }
    if (desktopSidebarRef.current) {
      desktopSidebarRef.current.scrollTop = 0;
    }
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = "scaleX(0)";
    }
  }, [study, projectId]);

  // Track reading progress and active section while scrolling drawer content
  useEffect(() => {
    if (!study) return;
    const container = scrollContainerRef.current;
    if (!container) return;

    const keys = sectionKeysId ? sectionKeysId.split(",") : [];
    if (keys.length === 0) return;

    let rafId = 0;

    const syncScrollState = () => {
      rafId = 0;
      const maxScrollTop = Math.max(0, container.scrollHeight - container.clientHeight);
      const progress =
        maxScrollTop > 0 ? Math.min(1, Math.max(0, container.scrollTop / maxScrollTop)) : 0;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }

      const lock = programmaticLockRef.current;
      if (lock) {
        const reached = Math.abs(container.scrollTop - lock.targetTop) <= 8;
        if (reached || performance.now() > lock.expiresAt) {
          programmaticLockRef.current = null;
        } else {
          setActiveSection((prev) => (prev !== lock.key ? lock.key : prev));
          return;
        }
      }

      let nextActive = keys[0];
      if (container.scrollTop <= 16) {
        nextActive = keys[0];
      } else if (maxScrollTop > 0 && container.scrollTop >= maxScrollTop - 24) {
        nextActive = keys[keys.length - 1];
      } else {
        const cRect = container.getBoundingClientRect();
        const activationY = cRect.top + Math.min(140, cRect.height * 0.28);
        for (const key of keys) {
          const el = document.getElementById(`cs-sec-${key}`);
          if (el && el.getBoundingClientRect().top <= activationY) {
            nextActive = key;
          }
        }
      }

      setActiveSection((prev) => (prev !== nextActive ? nextActive : prev));
    };

    const scheduleSync = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncScrollState);
      }
    };

    const cancelProgrammaticLock = () => {
      programmaticLockRef.current = null;
    };

    scheduleSync();
    container.addEventListener("scroll", scheduleSync, { passive: true });
    container.addEventListener("wheel", cancelProgrammaticLock, { passive: true });
    container.addEventListener("touchstart", cancelProgrammaticLock, { passive: true });
    window.addEventListener("resize", scheduleSync, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      container.removeEventListener("scroll", scheduleSync);
      container.removeEventListener("wheel", cancelProgrammaticLock);
      container.removeEventListener("touchstart", cancelProgrammaticLock);
      window.removeEventListener("resize", scheduleSync);
    };
  }, [study, projectId, sectionKeysId]);

  // Auto-scroll mobile horizontal nav pill strip and keep desktop active item visible
  const syncNavAlignment = useCallback(
    (key: string, instant = false) => {
      const behavior: ScrollBehavior = instant || prefersReduced ? "auto" : "smooth";

      const mobileNav = mobileNavRef.current;
      const mobileBtn = mobileBtnRefs.current[key];
      if (mobileNav && mobileBtn && mobileNav.clientWidth > 0 && !mobileNavTouchingRef.current) {
        const maxLeft = mobileNav.scrollWidth - mobileNav.clientWidth;
        if (maxLeft > 0) {
          const navRect = mobileNav.getBoundingClientRect();
          const btnRect = mobileBtn.getBoundingClientRect();
          const rawLeft =
            mobileNav.scrollLeft + (btnRect.left - navRect.left) - (navRect.width - btnRect.width) / 2;
          const clampedLeft = Math.max(0, Math.min(maxLeft, rawLeft));
          mobileNav.scrollTo({ left: clampedLeft, behavior });
        }
      }

      const sidebar = desktopSidebarRef.current;
      const desktopBtn = desktopBtnRefs.current[key];
      if (sidebar && desktopBtn && sidebar.scrollHeight > sidebar.clientHeight + 2) {
        const sRect = sidebar.getBoundingClientRect();
        const bRect = desktopBtn.getBoundingClientRect();
        if (bRect.top < sRect.top + 16 || bRect.bottom > sRect.bottom - 16) {
          const maxTop = sidebar.scrollHeight - sidebar.clientHeight;
          const rawTop =
            sidebar.scrollTop + (bRect.top - sRect.top) - (sRect.height - bRect.height) / 2;
          sidebar.scrollTo({
            top: Math.max(0, Math.min(maxTop, rawTop)),
            behavior,
          });
        }
      }
    },
    [prefersReduced]
  );

  useEffect(() => {
    if (!study) return;
    const rafId = window.requestAnimationFrame(() => syncNavAlignment(activeSection));
    const onResize = () => syncNavAlignment(activeSection, true);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, [activeSection, study, projectId, language, syncNavAlignment]);

  const scrollToSection = (sectionId: string) => {
    mobileNavTouchingRef.current = false;
    setActiveSection(sectionId);

    const container = scrollContainerRef.current;
    const target = document.getElementById(`cs-sec-${sectionId}`);
    if (!container || !target) return;

    const cRect = container.getBoundingClientRect();
    const tRect = target.getBoundingClientRect();
    const maxScrollTop = Math.max(0, container.scrollHeight - container.clientHeight);
    const rawTop = container.scrollTop + (tRect.top - cRect.top) - 20;
    const clampedTop = Math.max(0, Math.min(maxScrollTop, rawTop));

    programmaticLockRef.current = {
      key: sectionId,
      targetTop: clampedTop,
      expiresAt: performance.now() + 750,
    };

    container.scrollTo({
      top: clampedTop,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <AnimatePresence>
      {study && projectMeta && (
        <div className="no-print fixed inset-0 z-[200] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/70 lg:backdrop-blur-sm"
          />

          <motion.aside
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            tabIndex={-1}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.36, ease: EASE_OUT_EXPO }}
            className="relative z-10 w-full max-w-5xl h-[100dvh] bg-void text-ivory border-l border-ivory/15 shadow-2xl flex flex-col focus:outline-none"
          >
            <div className="shrink-0 flex items-center justify-between gap-3 px-4 sm:px-8 py-3 sm:py-3.5 border-b border-ivory/12 bg-slatebase">
              <div className="flex items-center gap-2.5 font-mono text-xs min-w-0">
                <span className="px-2.5 py-0.5 rounded-md bg-ember text-white font-semibold shrink-0">
                  {projectMeta.code}
                </span>
                <span className="uppercase tracking-[0.12em] text-ash font-semibold truncate">
                  {t("caseStudyLabel")}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t("caseStudyBack")}
                className="shrink-0 min-h-[44px] min-w-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-ivory/15 hover:border-ember hover:bg-ember hover:text-white text-xs font-semibold transition-colors"
              >
                <span className="hidden sm:inline">{t("caseStudyBack")}</span>
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>

            <nav
              ref={mobileNavRef}
              aria-label={language === "id" ? "Navigasi bagian studi kasus" : "Case study sections"}
              onTouchStart={() => {
                if (mobileNavTouchTimerRef.current !== null) {
                  window.clearTimeout(mobileNavTouchTimerRef.current);
                  mobileNavTouchTimerRef.current = null;
                }
                mobileNavTouchingRef.current = true;
              }}
              onTouchEnd={() => {
                if (mobileNavTouchTimerRef.current !== null) {
                  window.clearTimeout(mobileNavTouchTimerRef.current);
                }
                mobileNavTouchTimerRef.current = window.setTimeout(() => {
                  mobileNavTouchingRef.current = false;
                  mobileNavTouchTimerRef.current = null;
                }, 700);
              }}
              className="lg:hidden relative shrink-0 flex items-center gap-2 px-4 py-1.5 border-b border-ivory/10 bg-slatebase/90 overflow-x-auto no-scrollbar touch-pan-x"
            >
              {navSections.map((sec) => {
                const isActive = activeSection === sec.key;
                return (
                  <button
                    key={sec.key}
                    ref={(el) => {
                      mobileBtnRefs.current[sec.key] = el;
                    }}
                    type="button"
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => scrollToSection(sec.key)}
                    className={`shrink-0 min-h-[44px] px-3.5 py-2 rounded-lg border text-xs transition-colors duration-200 ${
                      isActive
                        ? "border-ember bg-ember text-white font-semibold shadow-sm"
                        : "border-ivory/15 bg-void text-ash font-medium hover:border-ember/40 hover:text-ivory"
                    }`}
                  >
                    {sec.label}
                  </button>
                );
              })}
            </nav>

            <div aria-hidden="true" className="shrink-0 h-[2px] w-full bg-ivory/10 overflow-hidden">
              <div
                ref={progressBarRef}
                style={{ transform: "scaleX(0)" }}
                className="h-full w-full bg-ember origin-left will-change-transform"
              />
            </div>

            <div ref={scrollContainerRef} className="flex-1 overflow-y-auto">
              <div className="grid grid-cols-1 lg:grid-cols-12 min-h-full">
                <div
                  ref={desktopSidebarRef}
                  className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-ivory/10 bg-slatebase/60 p-5 sm:p-7 lg:sticky lg:top-0 lg:self-start lg:max-h-[calc(100dvh-4.5rem)] lg:overflow-y-auto no-scrollbar"
                >
                  <p className="font-mono text-xs text-emberdeep font-semibold mb-1.5">
                    {projectMeta.category} · {projectMeta.period}
                  </p>
                  <p className="text-xs text-ash mb-4">{projectMeta.org}</p>

                  <div className="grid grid-cols-3 gap-2 lg:grid-cols-1 lg:gap-2 mb-5 pb-5 border-b border-ivory/10">
                    {projectMeta.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="flex flex-col lg:flex-row lg:items-center justify-between rounded-xl bg-paperlight border border-ivory/10 px-3 py-2"
                      >
                        <span className="text-[11px] text-ash leading-tight">{m.label}</span>
                        <span className="font-display font-bold text-xs sm:text-sm text-emberdeep mt-0.5 lg:mt-0">
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="hidden lg:block text-[11px] font-semibold uppercase tracking-wider text-ash mb-2.5">
                    {language === "id" ? "Daftar Bagian" : "Contents"}
                  </p>
                  <nav
                    aria-label={language === "id" ? "Navigasi bagian studi kasus" : "Case study sections"}
                    className="hidden lg:flex flex-col gap-1.5 mb-5"
                  >
                    {navSections.map((sec) => {
                      const isActive = activeSection === sec.key;
                      return (
                        <button
                          key={sec.key}
                          ref={(el) => {
                            desktopBtnRefs.current[sec.key] = el;
                          }}
                          type="button"
                          aria-current={isActive ? "location" : undefined}
                          onClick={() => scrollToSection(sec.key)}
                          className={`relative w-full text-left px-3 py-2.5 rounded-lg text-xs border transition-colors duration-200 ${
                            isActive
                              ? "border-ember text-white font-semibold shadow-sm"
                              : "border-transparent text-ash font-medium hover:border-ivory/12 hover:bg-paperlight hover:text-ivory"
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="case-study-desktop-toc-pill"
                              aria-hidden="true"
                              transition={{ type: "spring", stiffness: 420, damping: 34 }}
                              className="absolute inset-0 rounded-lg bg-ember"
                            />
                          )}
                          <span className="relative z-10 block truncate">{sec.label}</span>
                        </button>
                      );
                    })}
                  </nav>

                  <div className="flex flex-wrap gap-2 lg:pt-4 lg:border-t lg:border-ivory/10">
                    {projectMeta.siteUrl && (
                      <a
                        href={projectMeta.siteUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-ember hover:bg-emberdeep text-white text-xs font-semibold transition-colors"
                      >
                        <GlobeIcon className="w-3.5 h-3.5" />
                        <span>Live Site</span>
                        <ArrowUpRightIcon className="w-3 h-3" />
                      </a>
                    )}
                    {projectMeta.githubUrl && (
                      <a
                        href={projectMeta.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-ivory/15 hover:border-ember/50 text-xs font-semibold text-ivory hover:text-emberdeep transition-colors"
                      >
                        {projectMeta.githubUrl.includes("figma.com") ? (
                          <FigmaIcon className="w-3.5 h-3.5" />
                        ) : (
                          <GitHubIcon className="w-3.5 h-3.5" />
                        )}
                        <span>
                          {projectMeta.githubUrl.includes("figma.com") ? "Figma" : "Repository"}
                        </span>
                        <ArrowUpRightIcon className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-8 p-5 sm:p-10 lg:p-12">
                  <h2 id="case-study-title" className="font-display font-extrabold text-2xl sm:text-4xl tracking-[-0.03em] text-ivory leading-tight mb-3">
                    {study.title}
                  </h2>
                  <p className="font-serif italic text-lg sm:text-2xl text-ash mb-8 pb-6 border-b border-ivory/12">
                    {study.subtitle}
                  </p>

                  <div className="space-y-12">
                    {sectionLabels.map(({ key, label }) => (
                      <section id={`cs-sec-${key}`} key={key} className="scroll-mt-6">
                        <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-emberdeep mb-4">
                          {label}
                        </p>
                        <div>
                          {renderContent(study.sections[key as keyof typeof study.sections])}
                        </div>
                      </section>
                    ))}
                  </div>

                  {study.documentation && study.documentation.length > 0 && (
                    <section id="cs-sec-docs" className="mt-14 pt-10 border-t border-ivory/12">
                      <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-emberdeep mb-6">
                        {t("caseStudyDocs")}
                      </p>
                      <div className="grid grid-cols-1 gap-6">
                        {study.documentation.map((doc, idx) => (
                          <figure
                            key={idx}
                            className="rounded-2xl border border-ivory/12 bg-slatebase overflow-hidden group"
                          >
                            <button
                              type="button"
                              onClick={() =>
                                onInspectImage({ src: doc.image, caption: doc.caption })
                              }
                              className="relative w-full block overflow-hidden bg-paperlight text-left"
                            >
                              <PortfolioImage
                                src={doc.image}
                                alt={doc.caption}
                                wrapperClassName="w-full"
                                className="w-full h-auto object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                              />
                              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-void/95 border border-ivory/15 text-ivory text-xs font-medium shadow-sm">
                                <ZoomInIcon className="w-3.5 h-3.5" />
                                <span>Zoom</span>
                              </span>
                            </button>
                            <figcaption className="px-4 py-3 text-xs text-ash border-t border-ivory/10">
                              {doc.caption}
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    </section>
                  )}

                  {prevProject && nextProject && (
                    <div className="mt-16 pt-8 border-t border-ivory/12 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => onSelectProject(prevProject.id)}
                        className="p-4 rounded-xl border border-ivory/12 hover:border-ember/50 bg-slatebase text-left transition-colors group"
                      >
                        <span className="inline-flex items-center gap-1.5 text-xs text-ash">
                          <ArrowLeftIcon className="w-3 h-3" />
                          {t("caseStudyPrev")}
                        </span>
                        <p className="font-display font-bold text-base text-ivory group-hover:text-emberdeep mt-1">
                          {prevProject.title}
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectProject(nextProject.id)}
                        className="p-4 rounded-xl border border-ivory/12 hover:border-ember/50 bg-slatebase text-right transition-colors group"
                      >
                        <span className="inline-flex items-center gap-1.5 text-xs text-ash">
                          {t("caseStudyNext")}
                          <ArrowRightIcon className="w-3 h-3" />
                        </span>
                        <p className="font-display font-bold text-base text-ivory group-hover:text-emberdeep mt-1">
                          {nextProject.title}
                        </p>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
