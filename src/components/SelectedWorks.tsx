import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { projectsData, type ProjectItem } from "../data/portfolio";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  FigmaIcon,
  GitHubIcon,
  GlobeIcon,
  ZoomInIcon,
} from "./Icons";
import {
  EASE_OUT_EXPO,
  KineticHeadline,
  SectionWatermark,
} from "./ScrollMotion";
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

  useEffect(() => {
    if (!filteredProjects.some((p) => p.id === selectedProjectId)) {
      if (filteredProjects.length > 0) {
        setSelectedProjectId(filteredProjects[0].id);
      }
    }
  }, [filteredProjects, selectedProjectId]);

  const renderProjectSpecimen = (project: ProjectItem) => (
    <div className="w-full h-full p-6 sm:p-8 bg-slatebase flex flex-col justify-between">
      <div className="flex items-center justify-between font-mono text-xs text-ash border-b border-ivory/10 pb-3">
        <span>{project.code} // SYSTEM SPECIMEN</span>
        <span className="text-emberdeep font-semibold">LIGHT &amp; DARK</span>
      </div>
      <div className="my-auto py-4">
        <p className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-ivory leading-tight">
          Porto <span className="font-serif italic font-normal text-emberdeep">Andrian</span>
        </p>
        <p className="font-mono text-xs text-ash mt-1.5">
          Alabaster White (#FFFFFF) &amp; Cobalt Blue (#2563EB)
        </p>
      </div>
      <div className="grid grid-cols-4 gap-2.5 pt-3 border-t border-ivory/10">
        {[
          { cls: "bg-white border border-slate-200", title: "Pure White" },
          { cls: "bg-slate-100 border border-slate-200", title: "Alabaster" },
          { cls: "bg-ember", title: "Cobalt Accent" },
          { cls: "bg-slate-900", title: "Ink Slate" },
        ].map((swatch, idx) => (
          <motion.div
            key={swatch.title}
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.08 + idx * 0.05, ease: EASE_OUT_EXPO }}
            whileHover={{ y: -2 }}
            style={{ transformOrigin: "left center" }}
            className={`h-6 rounded-md ${swatch.cls}`}
            title={swatch.title}
          />
        ))}
      </div>
    </div>
  );

  const activeProject: ProjectItem =
    filteredProjects.find((p) => p.id === selectedProjectId) || filteredProjects[0];

  const renderActionButtons = (project: ProjectItem) => (
    <div className="flex flex-wrap items-center gap-2.5">
      {project.hasCaseStudy && (
        <button
          type="button"
          onClick={() => onOpenCaseStudy(project.id)}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-ember hover:bg-emberdeep text-white text-xs font-semibold transition-colors"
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
          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-ivory/15 hover:border-volt text-ivory hover:text-volt text-xs font-medium transition-colors"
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
          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-ivory/15 hover:border-ember/50 text-ash hover:text-ivory text-xs font-medium transition-colors"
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
      className="relative w-full py-16 sm:py-24 bg-void bg-texture-noise border-b border-ivory/10 overflow-x-clip"
    >
      <SectionWatermark indexLabel="01" />
      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emberdeep mb-2.5">
              {t("workEyebrow")}
            </p>
            <KineticHeadline
              prefix={t("workTitlePre")}
              accent={t("workTitleAccent")}
              className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] text-ivory leading-[1.1] max-w-2xl"
            />
          </motion.div>

          <motion.div
            role="group"
            aria-label={language === "id" ? "Filter kategori proyek" : "Project category filter"}
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.05, ease: EASE_OUT_EXPO }}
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
                  className={`shrink-0 relative px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors flex items-center gap-2 ${
                    active
                      ? "border-ember text-white font-semibold"
                      : "border-ivory/12 bg-slatebase text-ash hover:text-ivory hover:border-ivory/25"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter-bg"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-ember"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                  <span
                    className={`relative z-10 font-mono text-[11px] ${
                      active ? "text-white/90" : "text-ash"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Desktop Split-Stage Project Inspector */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 flex flex-col gap-2.5">
            <p className="text-xs text-ash pb-2">{t("workSelectHint")}</p>
            {filteredProjects.map((project, idx) => {
              const isSelected = activeProject.id === project.id;
              return (
                <motion.button
                  key={project.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedProjectId(project.id)}
                  onMouseEnter={() => setSelectedProjectId(project.id)}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.42, delay: idx * 0.045, ease: EASE_OUT_EXPO }}
                  whileTap={{ scale: 0.99 }}
                  className={`relative group text-left w-full p-5 rounded-2xl border transition-colors duration-200 flex items-start justify-between gap-4 overflow-hidden ${
                    isSelected
                      ? "bg-slatebase border-ember/50 shadow-sm"
                      : "bg-void border-ivory/10 hover:bg-slatebase/70 hover:border-ivory/25"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="work-active-rail"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-y-3 left-0 w-[3px] rounded-r-full bg-ember"
                    />
                  )}
                  <div>
                    <div className="flex items-center gap-2.5 mb-2 font-mono text-xs">
                      <span className={isSelected ? "text-emberdeep font-bold" : "text-ash"}>
                        {project.code}
                      </span>
                      <span className="text-ivory/30">·</span>
                      <span className="text-ash">{project.period}</span>
                      <span className="px-2 py-0.5 rounded-md bg-void border border-ivory/10 text-[11px] text-ivory">
                        {project.category}
                      </span>
                    </div>
                    <h3
                      className={`font-display font-bold text-xl tracking-tight transition-colors ${
                        isSelected ? "text-ivory" : "text-ivory/80 group-hover:text-ivory"
                      }`}
                    >
                      {project.title}
                    </h3>
                    <p className="text-sm text-ash mt-1 line-clamp-1">{project.tagline}</p>
                  </div>

                  <span
                    className={`mt-2 transition-transform duration-200 ${
                      isSelected
                        ? "text-emberdeep translate-x-0.5"
                        : "text-ash -translate-x-1 group-hover:translate-x-0"
                    }`}
                  >
                    <ArrowRightIcon className="w-4 h-4" />
                  </span>
                </motion.button>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.48, delay: 0.06, ease: EASE_OUT_EXPO }}
            className="lg:col-span-7 sticky top-24"
          >
            <AnimatePresence mode="wait">
              <motion.article
                key={activeProject.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                className="rounded-2xl border border-ivory/12 bg-void p-6 shadow-[0_16px_42px_-20px_rgb(15_23_42/0.12)]"
              >
                <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-ivory/10 text-xs">
                  <div className="flex items-center gap-2.5 font-mono">
                    <span className="text-emberdeep font-bold">{activeProject.code}</span>
                    <span className="text-ash">{activeProject.org}</span>
                  </div>
                  <span className="font-medium text-ivory">{activeProject.role}</span>
                </div>

                <div className="relative aspect-[16/9.5] rounded-xl bg-slatebase border border-ivory/10 overflow-hidden mb-6 group">
                  {activeProject.imageUrl ? (
                    <>
                      <PortfolioImage
                        src={activeProject.imageUrl}
                        alt={activeProject.title}
                        loading="eager"
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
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
                        className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-void/95 border border-ivory/15 text-ivory hover:border-ember hover:text-emberdeep text-xs font-medium shadow-sm transition-colors"
                      >
                        <ZoomInIcon className="w-3.5 h-3.5" />
                        <span>Zoom</span>
                      </button>
                    </>
                  ) : (
                    renderProjectSpecimen(activeProject)
                  )}
                </div>

                <div className="grid grid-cols-3 rounded-xl border border-ivory/10 bg-slatebase divide-x divide-ivory/10 mb-5">
                  {activeProject.metrics.map((m, idx) => (
                    <motion.div
                      key={m.label}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: 0.05 + idx * 0.04, ease: EASE_OUT_EXPO }}
                      className="p-3.5"
                    >
                      <p className="font-display font-bold text-lg text-emberdeep tabular-nums">
                        {m.value}
                      </p>
                      <p className="text-xs text-ash mt-0.5">{m.label}</p>
                    </motion.div>
                  ))}
                </div>

                <p className="text-[15px] leading-relaxed text-ivory/90 mb-5">
                  {activeProject.highlight}
                </p>

                <div className="flex flex-wrap gap-2 mb-6 pb-6 border-b border-ivory/10">
                  {activeProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md border border-ivory/12 bg-slatebase font-mono text-xs text-ivory"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {renderActionButtons(activeProject)}
              </motion.article>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Mobile / Tablet Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:hidden">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.42, delay: Math.min(idx * 0.05, 0.2), ease: EASE_OUT_EXPO }}
              whileTap={{ scale: 0.99 }}
              className="rounded-2xl border border-ivory/12 bg-slatebase p-4 sm:p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-xs text-ash mb-3">
                  <span className="text-emberdeep font-bold">
                    {project.code} · {project.period}
                  </span>
                  <span>{project.category}</span>
                </div>

                <div className="relative aspect-[16/10] rounded-xl bg-void border border-ivory/10 overflow-hidden mb-4">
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
                        className="absolute bottom-2.5 right-2.5 p-2 rounded-lg bg-void/95 border border-ivory/15 text-ivory"
                        aria-label={`Zoom ${project.title}`}
                      >
                        <ZoomInIcon className="w-3.5 h-3.5" />
                      </button>
                    </>
                  ) : (
                    renderProjectSpecimen(project)
                  )}
                </div>

                <h3 className="font-display font-bold text-xl text-ivory mb-1">{project.title}</h3>
                <p className="text-xs text-ash mb-3">
                  {project.role} · {project.org}
                </p>
                <p className="text-sm text-ivory/90 leading-relaxed mb-4">{project.highlight}</p>

                <div className="grid grid-cols-3 rounded-xl border border-ivory/10 bg-void divide-x divide-ivory/10 mb-4">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="p-2.5">
                      <p className="font-display font-bold text-sm text-emberdeep leading-tight">
                        {m.value}
                      </p>
                      <p className="text-[11px] text-ash leading-tight mt-1">{m.label}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md border border-ivory/12 bg-void font-mono text-[11px] text-ivory"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-ivory/10">{renderActionButtons(project)}</div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
