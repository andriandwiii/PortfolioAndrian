import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { projectsData, type ProjectItem } from "../data/portfolio";
import { ArrowRightIcon, ArrowUpRightIcon, FigmaIcon, GitHubIcon, GlobeIcon, ZoomInIcon } from "./Icons";
import PortfolioImage from "./PortfolioImage";

interface SelectedWorksProps {
  onOpenCaseStudy: (id: string) => void;
  onInspectImage: (img: { src: string; caption: string }) => void;
}

export default function SelectedWorks({ onOpenCaseStudy, onInspectImage }: SelectedWorksProps) {
  const { language, t } = useLanguage();
  const projects = projectsData[language];

  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedProjectId, setSelectedProjectId] = useState<string>(projects[0].id);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return [
      { key: "ALL", label: t("workAll"), count: projects.length },
      ...unique.map((cat) => ({
        key: cat,
        label: cat,
        count: projects.filter((p) => p.category === cat).length,
      })),
    ];
  }, [projects, t]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "ALL") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  // Keep selectedProjectId valid when filter or language changes
  useEffect(() => {
    if (!filteredProjects.some((p) => p.id === selectedProjectId)) {
      if (filteredProjects.length > 0) {
        setSelectedProjectId(filteredProjects[0].id);
      }
    }
  }, [filteredProjects, selectedProjectId]);

  const renderProjectSpecimen = (project: ProjectItem) => (
    <div className="w-full h-full p-5 sm:p-6 bg-void bg-atelier-grid flex flex-col justify-between">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-ash border-b border-ivory/10 pb-2.5">
        <span>{project.code} // SYSTEM SPECIMEN</span>
        <span className="text-ember font-bold">DARK &amp; LIGHT</span>
      </div>
      <div className="my-auto py-3">
        <p className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-ivory leading-tight">
          Porto <span className="font-serif italic font-normal text-ember">Andrian</span>
        </p>
        <p className="font-mono text-[11px] text-ash mt-1">
          Obsidian (#0B0C0E) &amp; Archival Paper (#F3EFE7)
        </p>
      </div>
      <div className="grid grid-cols-4 gap-2 pt-2.5 border-t border-ivory/10">
        <div className="h-5 bg-void border border-ivory/25" title="Void" />
        <div className="h-5 bg-slatebase border border-ivory/25" title="Slate" />
        <div className="h-5 bg-ember" title="Ember Accent" />
        <div className="h-5 bg-paper border border-ivory/25" title="Contrast Band" />
      </div>
    </div>
  );

  const activeProject: ProjectItem =
    filteredProjects.find((p) => p.id === selectedProjectId) || filteredProjects[0];

  const renderActionButtons = (project: ProjectItem) => (
    <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
      {project.hasCaseStudy && (
        <button
          type="button"
          onClick={() => onOpenCaseStudy(project.id)}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 bg-ember hover:bg-ivory text-void font-mono text-xs font-bold uppercase tracking-wider transition-colors"
        >
          <span>{t("workOpenStudy")}</span>
          <ArrowRightIcon className="w-3.5 h-3.5" />
        </button>
      )}

      {project.siteUrl && (
        <a
          href={project.siteUrl}
          target="_blank"
          rel="noreferrer"
          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-ivory/20 hover:border-volt text-ivory hover:text-volt font-mono text-xs transition-colors"
        >
          <GlobeIcon className="w-3.5 h-3.5" />
          <span>{t("workLiveSite")}</span>
          <ArrowUpRightIcon className="w-3 h-3" />
        </a>
      )}

      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-ivory/20 hover:border-ivory text-ash hover:text-ivory font-mono text-xs transition-colors"
        >
          {project.githubUrl.includes("figma.com") ? (
            <FigmaIcon className="w-3.5 h-3.5" />
          ) : (
            <GitHubIcon className="w-3.5 h-3.5" />
          )}
          <span>{project.githubUrl.includes("figma.com") ? "Figma" : "GitHub"}</span>
          <ArrowUpRightIcon className="w-3 h-3" />
        </a>
      )}
    </div>
  );

  return (
    <section
      id="work"
      className="w-full py-14 sm:py-20 md:py-28 bg-slatebase/50 border-b border-ivory/10"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-8 sm:mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ember font-semibold mb-3">
              {t("workEyebrow")}
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-ivory leading-[1.06] max-w-2xl">
              {t("workTitlePre")}{" "}
              <span className="font-serif italic font-normal text-paper">
                {t("workTitleAccent")}
              </span>
            </h2>
          </div>

          <div
            role="group"
            aria-label={language === "id" ? "Filter kategori proyek" : "Project category filter"}
            className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:flex-wrap no-scrollbar"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`shrink-0 relative px-3.5 py-2 font-mono text-xs border transition-colors flex items-center gap-2 ${
                    active
                      ? "border-ember text-void font-bold"
                      : "border-ivory/15 bg-void text-ash hover:text-ivory hover:border-ivory/35"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter-bg"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 bg-ember"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                  <span
                    className={`relative z-10 text-[10px] ${
                      active ? "text-void" : "text-ash"
                    }`}
                  >
                    0{cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="hidden lg:grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 flex flex-col border-t border-ivory/15">
            <p className="font-mono text-[11px] text-ash py-3 border-b border-ivory/10">
              {t("workSelectHint")}
            </p>
            {filteredProjects.map((project) => {
              const isSelected = activeProject.id === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedProjectId(project.id)}
                  onMouseEnter={() => setSelectedProjectId(project.id)}
                  className={`group text-left w-full p-5 border-b border-ivory/10 transition-all flex items-start justify-between gap-4 border-l-4 ${
                    isSelected
                      ? "bg-slatebase border-l-ember"
                      : "bg-transparent border-l-transparent hover:bg-slatebase/50"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-3 mb-2 font-mono text-[11px]">
                      <span className={isSelected ? "text-ember font-bold" : "text-ash"}>
                        {project.code}
                      </span>
                      <span className="text-ash">/</span>
                      <span className="text-ash">{project.period}</span>
                      <span className="px-2 py-0.5 bg-void border border-ivory/15 text-[10px] text-ivory">
                        {project.category}
                      </span>
                    </div>
                    <h3
                      className={`font-display font-bold text-2xl tracking-tight transition-colors ${
                        isSelected ? "text-ivory" : "text-ash group-hover:text-ivory"
                      }`}
                    >
                      {project.title}
                    </h3>
                    <p className="text-sm text-ash mt-1 line-clamp-1">{project.tagline}</p>
                  </div>

                  <span
                    className={`mt-2 transition-transform ${
                      isSelected
                        ? "text-ember translate-x-0"
                        : "text-ash -translate-x-1 group-hover:translate-x-0"
                    }`}
                  >
                    <ArrowRightIcon className="w-5 h-5" />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 sticky top-20">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeProject.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="border border-ivory/15 bg-void p-6"
              >
                <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-ivory/10 font-mono text-xs">
                  <div className="flex items-center gap-3">
                    <span className="text-ember font-bold">{activeProject.code}</span>
                    <span className="text-ash">{activeProject.org}</span>
                  </div>
                  <span className="text-ivory">{activeProject.role}</span>
                </div>

                <div className="relative aspect-[16/9.5] bg-slatebase border border-ivory/10 overflow-hidden mb-6 group">
                  {activeProject.imageUrl ? (
                    <>
                      <PortfolioImage
                        src={activeProject.imageUrl}
                        alt={activeProject.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          onInspectImage({
                            src: activeProject.imageUrl,
                            caption: `${activeProject.title}: ${activeProject.tagline}`,
                          })
                        }
                        aria-label={`Zoom ${activeProject.title}`}
                        className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-void/95 border border-ivory/20 text-ivory hover:border-ember hover:text-ember font-mono text-[11px] transition-colors"
                      >
                        <ZoomInIcon className="w-3.5 h-3.5" />
                        <span>Zoom</span>
                      </button>
                    </>
                  ) : (
                    renderProjectSpecimen(activeProject)
                  )}
                </div>

                <div className="grid grid-cols-3 border border-ivory/10 bg-slatebase divide-x divide-ivory/10 mb-5">
                  {activeProject.metrics.map((m) => (
                    <div key={m.label} className="p-3.5">
                      <p className="font-display font-bold text-lg text-volt tabular-nums">
                        {m.value}
                      </p>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-ash mt-0.5">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="text-[15px] leading-relaxed text-ivory/90 mb-5">
                  {activeProject.highlight}
                </p>

                <div className="flex flex-wrap gap-2 mb-6 pb-6 border-b border-ivory/10">
                  {activeProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 border border-ivory/15 bg-slatebase font-mono text-[11px] text-ivory"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {renderActionButtons(activeProject)}
              </motion.article>
            </AnimatePresence>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:hidden">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="border border-ivory/15 bg-void p-4 sm:p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] text-ash mb-3">
                  <span className="text-ember font-bold">
                    {project.code} · {project.period}
                  </span>
                  <span>{project.category}</span>
                </div>

                <div className="relative aspect-[16/10] bg-slatebase border border-ivory/10 overflow-hidden mb-4">
                  {project.imageUrl ? (
                    <>
                      <PortfolioImage
                        src={project.imageUrl}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          onInspectImage({
                            src: project.imageUrl,
                            caption: `${project.title}: ${project.tagline}`,
                          })
                        }
                        className="absolute bottom-2 right-2 p-2 bg-void/95 border border-ivory/20 text-ivory"
                        aria-label={`Zoom ${project.title}`}
                      >
                        <ZoomInIcon className="w-3.5 h-3.5" />
                      </button>
                    </>
                  ) : (
                    renderProjectSpecimen(project)
                  )}
                </div>

                <h3 className="font-display font-bold text-xl sm:text-2xl text-ivory mb-1">
                  {project.title}
                </h3>
                <p className="font-mono text-xs text-ash mb-3">
                  {project.role} · {project.org}
                </p>
                <p className="text-sm text-ivory/90 leading-relaxed mb-4">
                  {project.highlight}
                </p>

                <div className="grid grid-cols-3 gap-px bg-ivory/10 border border-ivory/10 mb-4">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="bg-slatebase p-2.5">
                      <p className="font-display font-bold text-sm text-volt leading-tight">
                        {m.value}
                      </p>
                      <p className="font-mono text-[9px] sm:text-[10px] uppercase text-ash leading-tight mt-1">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 border border-ivory/15 bg-slatebase font-mono text-[10px] text-ivory"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-ivory/10">{renderActionButtons(project)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

