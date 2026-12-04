import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { caseStudies, projectsData } from "../data/portfolio";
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
          className="px-1.5 py-0.5 bg-ivory/10 font-mono text-[13px] text-ember font-semibold"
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
        <h4
          key={i}
          className="font-display font-bold text-base sm:text-lg text-ivory mt-6 mb-2 tracking-tight"
        >
          {trimmed.slice(2, -2)}
        </h4>
      );
    }

    if (trimmed.startsWith("•") || trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      const content = trimmed.startsWith("•") ? trimmed.slice(1).trim() : trimmed.slice(2).trim();
      return (
        <div key={i} className="flex gap-3 mb-2.5 items-start">
          <span className="mt-2.5 w-1.5 h-1.5 bg-ember shrink-0" />
          <p className="text-[15px] leading-7 text-ivory/80 flex-1">{renderInline(content)}</p>
        </div>
      );
    }

    return (
      <p key={i} className="text-[15px] leading-7 text-ivory/80 mb-2">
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
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const projects = projectsData[language];
  const currentIdx = projectId ? projects.findIndex((p) => p.id === projectId) : -1;
  const projectMeta = currentIdx >= 0 ? projects[currentIdx] : null;
  const study = projectId ? caseStudies[language][projectId] : null;

  const prevProject =
    currentIdx >= 0 ? projects[(currentIdx - 1 + projects.length) % projects.length] : null;
  const nextProject =
    currentIdx >= 0 ? projects[(currentIdx + 1) % projects.length] : null;

  const sectionLabels =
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
        ];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    if (study) {
      document.body.style.overflow = "hidden";
      scrollContainerRef.current?.scrollTo({ top: 0 });
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [study, projectId]);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(`cs-sec-${sectionId}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <AnimatePresence>
      {study && projectMeta && (
        <div className="no-print fixed inset-0 z-[200] flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Right-Docked Theme-Adaptive Dossier Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-5xl h-[100dvh] bg-void text-ivory border-l-0 sm:border-l-2 border-ivory/25 flex flex-col shadow-2xl"
          >
            {/* Top Utility Bar */}
            <div className="shrink-0 flex items-center justify-between gap-3 px-4 sm:px-8 py-3.5 sm:py-4 border-b border-ivory/15 bg-slatebase">
              <div className="flex items-center gap-2.5 sm:gap-3 font-mono text-xs min-w-0">
                <span className="px-2 py-0.5 bg-ember text-void font-bold shrink-0">
                  {projectMeta.code}
                </span>
                <span className="uppercase tracking-[0.14em] sm:tracking-[0.18em] text-ash font-semibold truncate">
                  {t("caseStudyLabel")}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="shrink-0 inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 border border-ivory/25 hover:border-ember hover:bg-ember hover:text-void font-mono text-xs font-bold transition-colors"
              >
                <span className="hidden sm:inline">{t("caseStudyBack")}</span>
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Quick-Jump Sticky Pill Bar */}
            <div className="lg:hidden shrink-0 flex items-center gap-1.5 px-4 py-2.5 border-b border-ivory/10 bg-slatebase/80 overflow-x-auto no-scrollbar">
              {sectionLabels.map((sec) => (
                <button
                  key={sec.key}
                  type="button"
                  onClick={() => scrollToSection(sec.key)}
                  className="shrink-0 px-2.5 py-1.5 border border-ivory/15 bg-void font-mono text-[11px] text-ivory/85 hover:border-ember hover:text-ember transition-colors"
                >
                  {sec.label}
                </button>
              ))}
              {study.documentation && study.documentation.length > 0 && (
                <button
                  type="button"
                  onClick={() => scrollToSection("docs")}
                  className="shrink-0 px-2.5 py-1.5 border border-ivory/15 bg-void font-mono text-[11px] text-ivory/85 hover:border-ember hover:text-ember transition-colors"
                >
                  {t("caseStudyDocs")}
                </button>
              )}
            </div>

            {/* Scrollable Body with Sticky Left TOC Rail */}
            <div ref={scrollContainerRef} className="flex-1 overflow-y-auto">
              <div className="grid grid-cols-1 lg:grid-cols-12 min-h-full">
                {/* Left Sticky Dossier Rail */}
                <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-ivory/12 bg-slatebase/70 p-4 sm:p-8 lg:sticky lg:top-0 lg:self-start">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-ember font-bold mb-1.5 sm:mb-2">
                    {projectMeta.category} · {projectMeta.period}
                  </p>
                  <p className="font-mono text-xs text-ash mb-4 sm:mb-6">{projectMeta.org}</p>

                  {/* Metrics summary (3-up horizontal on mobile, vertical list on desktop) */}
                  <div className="grid grid-cols-3 gap-2 lg:grid-cols-1 lg:gap-0 lg:space-y-2.5 mb-4 sm:mb-6 pb-4 sm:pb-6 border-b border-ivory/12">
                    {projectMeta.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="flex flex-col lg:flex-row lg:items-center justify-between bg-void border border-ivory/10 px-2.5 py-2 sm:px-3"
                      >
                        <span className="font-mono text-[9px] sm:text-[11px] text-ash leading-tight">
                          {m.label}
                        </span>
                        <span className="font-display font-bold text-xs sm:text-sm text-volt mt-0.5 lg:mt-0">
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Quick Section TOC (desktop only; mobile uses sticky top pill bar) */}
                  <p className="hidden lg:block font-mono text-[10px] uppercase tracking-[0.2em] text-ash mb-3">
                    {language === "id" ? "Daftar Bagian" : "Contents"}
                  </p>
                  <nav className="hidden lg:flex flex-col gap-1.5 mb-6">
                    {sectionLabels.map((sec) => (
                      <button
                        key={sec.key}
                        type="button"
                        onClick={() => scrollToSection(sec.key)}
                        className="text-left px-3 py-2 font-mono text-xs border border-transparent hover:border-ivory/15 hover:bg-void text-ivory/80 hover:text-ember transition-colors"
                      >
                        {sec.label}
                      </button>
                    ))}
                    {study.documentation && study.documentation.length > 0 && (
                      <button
                        type="button"
                        onClick={() => scrollToSection("docs")}
                        className="text-left px-3 py-2 font-mono text-xs border border-transparent hover:border-ivory/15 hover:bg-void text-ivory/80 hover:text-ember transition-colors"
                      >
                        {t("caseStudyDocs")}
                      </button>
                    )}
                  </nav>

                  {/* External Links */}
                  <div className="flex flex-wrap gap-2 lg:pt-4 lg:border-t lg:border-ivory/12">
                    {projectMeta.siteUrl && (
                      <a
                        href={projectMeta.siteUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 bg-ivory hover:bg-ember text-void font-mono text-xs font-bold transition-colors"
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
                        className="inline-flex items-center gap-1.5 px-3 py-2 border border-ivory/25 hover:border-ember font-mono text-xs font-semibold text-ivory hover:text-ember transition-colors"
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

                {/* Main Article Column */}
                <div className="lg:col-span-8 p-4 sm:p-10 lg:p-12">
                  <h2 className="font-display font-extrabold text-2xl sm:text-4xl tracking-[-0.03em] text-ivory leading-tight mb-3">
                    {study.title}
                  </h2>
                  <p className="font-serif italic text-lg sm:text-2xl text-ash mb-8 sm:mb-10 pb-6 sm:pb-8 border-b border-ivory/15">
                    {study.subtitle}
                  </p>

                  <div className="space-y-12">
                    {sectionLabels.map(({ key, label }) => (
                      <section id={`cs-sec-${key}`} key={key} className="scroll-mt-6">
                        <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-ember mb-4">
                          {label}
                        </p>
                        <div>
                          {renderContent(study.sections[key as keyof typeof study.sections])}
                        </div>
                      </section>
                    ))}
                  </div>

                  {/* Visual Evidence Documentation */}
                  {study.documentation && study.documentation.length > 0 && (
                    <section id="cs-sec-docs" className="mt-14 pt-10 border-t border-ivory/15">
                      <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-ember mb-6">
                        {t("caseStudyDocs")}
                      </p>
                      <div className="grid grid-cols-1 gap-6">
                        {study.documentation.map((doc, idx) => (
                          <figure
                            key={idx}
                            className="border border-ivory/15 bg-slatebase overflow-hidden group"
                          >
                            <button
                              type="button"
                              onClick={() =>
                                onInspectImage({ src: doc.image, caption: doc.caption })
                              }
                              className="relative w-full block overflow-hidden bg-void text-left"
                            >
                              <img
                                src={doc.image}
                                alt={doc.caption}
                                loading="lazy"
                                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                              />
                              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-void/90 border border-ivory/20 text-ivory font-mono text-[11px]">
                                <ZoomInIcon className="w-3.5 h-3.5" />
                                <span>Zoom</span>
                              </span>
                            </button>
                            <figcaption className="px-4 py-3 font-mono text-xs text-ash border-t border-ivory/10">
                              {doc.caption}
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Bottom Prev / Next Case Study Switcher */}
                  {prevProject && nextProject && (
                    <div className="mt-16 pt-8 border-t border-ivory/15 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => onSelectProject(prevProject.id)}
                        className="p-4 border border-ivory/15 hover:border-ember bg-slatebase text-left transition-colors group"
                      >
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-ash">
                          <ArrowLeftIcon className="w-3 h-3" />
                          {t("caseStudyPrev")}
                        </span>
                        <p className="font-display font-bold text-base text-ivory group-hover:text-ember mt-1">
                          {prevProject.title}
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectProject(nextProject.id)}
                        className="p-4 border border-ivory/15 hover:border-ember bg-slatebase text-right transition-colors group"
                      >
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-ash">
                          {t("caseStudyNext")}
                          <ArrowRightIcon className="w-3 h-3" />
                        </span>
                        <p className="font-display font-bold text-base text-ivory group-hover:text-ember mt-1">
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
