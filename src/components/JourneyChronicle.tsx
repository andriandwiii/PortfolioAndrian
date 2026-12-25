import { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { chronicleData, type ChronicleItem } from "../data/portfolio";
import { ZoomInIcon } from "./Icons";
import {
  EASE_OUT_EXPO,
  KineticHeadline,
  SectionWatermark,
  useDesktopScrollMotion,
} from "./ScrollMotion";
import PortfolioImage from "./PortfolioImage";

interface JourneyChronicleProps {
  onInspectImage: (img: { src: string; caption: string }) => void;
}

type TrackFilter = "all" | "work" | "education" | "organization";

export default function JourneyChronicle({ onInspectImage }: JourneyChronicleProps) {
  const { language, t } = useLanguage();
  const entries = chronicleData[language];
  const sectionRef = useRef<HTMLElement>(null);
  const { enableParallax } = useDesktopScrollMotion();
  const { scrollYProgress: spineProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.8", "end 0.55"],
  });

  const [trackFilter, setTrackFilter] = useState<TrackFilter>("all");
  const [selectedId, setSelectedId] = useState<string>(entries[0].id);

  const filteredEntries = useMemo(() => {
    if (trackFilter === "all") return entries;
    return entries.filter((item) => item.track === trackFilter);
  }, [entries, trackFilter]);

  useEffect(() => {
    if (!filteredEntries.some((item) => item.id === selectedId)) {
      if (filteredEntries.length > 0) {
        setSelectedId(filteredEntries[0].id);
      }
    }
  }, [filteredEntries, selectedId]);

  const activeItem: ChronicleItem =
    filteredEntries.find((item) => item.id === selectedId) || filteredEntries[0];

  const filterOptions: { key: TrackFilter; label: string }[] = [
    { key: "all", label: t("filterAll") },
    { key: "work", label: t("filterWork") },
    { key: "education", label: t("filterEdu") },
    { key: "organization", label: t("filterOrg") },
  ];

  const trackLabelMap: Record<ChronicleItem["track"], string> = {
    work: language === "id" ? "Magang" : "Internship",
    education: language === "id" ? "Studi" : "Education",
    organization: language === "id" ? "Organisasi" : "Leadership",
  };

  const trackColorMap: Record<ChronicleItem["track"], string> = {
    work: "text-emberdeep border-ember/30 bg-ember/10",
    education: "text-volt border-volt/30 bg-volt/10",
    organization: "text-ivory border-ivory/20 bg-slatebase",
  };

  return (
    <section
      ref={sectionRef}
      id="chronicle"
      className="relative w-full py-16 sm:py-24 bg-slatebase bg-texture-dots bg-texture-noise border-b border-ivory/10 overflow-x-clip"
    >
      <SectionWatermark indexLabel="03" />
      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emberdeep mb-2.5">
              {t("journeyEyebrow")}
            </p>
            <KineticHeadline
              prefix={t("journeyTitlePre")}
              accent={t("journeyTitleAccent")}
              className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] text-ivory leading-[1.1] max-w-2xl"
            />
          </motion.div>

          <motion.div
            role="group"
            aria-label={language === "id" ? "Filter kategori kronik" : "Chronicle category filter"}
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.05, ease: EASE_OUT_EXPO }}
            className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2"
          >
            {filterOptions.map((opt) => {
              const active = trackFilter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTrackFilter(opt.key)}
                  className={`relative px-3.5 py-2 min-h-[44px] rounded-xl text-xs font-medium border transition-colors text-center ${
                    active
                      ? "border-ember text-white font-semibold"
                      : "border-ivory/12 bg-paperlight text-ash hover:text-ivory"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="chronicle-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-ember"
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              );
            })}
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:hidden flex items-center justify-between text-xs text-ash -mb-3">
            <span>
              {filteredEntries.findIndex((e) => e.id === activeItem.id) + 1} /{" "}
              {filteredEntries.length}
            </span>
            <span>{language === "id" ? "Geser & Pilih Jejak" : "Swipe & Tap Entry"}</span>
          </div>

          <div className="relative lg:col-span-5 flex lg:flex-col gap-2.5 lg:pl-6 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0 snap-x snap-mandatory no-scrollbar">
            <span
              aria-hidden="true"
              className="hidden lg:block absolute left-1.5 top-4 bottom-4 w-px bg-ivory/15"
            />
            {enableParallax && (
              <motion.span
                aria-hidden="true"
                style={{ scaleY: spineProgress, transformOrigin: "top" }}
                className="hidden lg:block absolute left-[5px] top-4 bottom-4 w-[3px] rounded-full bg-gradient-to-b from-ember via-ember to-ember/25 will-change-transform"
              />
            )}
            {filteredEntries.map((item, idx) => {
              const isSelected = activeItem.id === item.id;
              return (
                <div key={item.id} className="relative shrink-0 lg:shrink">
                  {isSelected && (
                    <motion.span
                      layoutId="chronicle-timeline-node"
                      aria-hidden="true"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="hidden lg:block absolute -left-[22px] top-6 w-2.5 h-2.5 rounded-full bg-ember ring-4 ring-slatebase z-10"
                    />
                  )}
                  <motion.button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(item.id)}
                    initial={{ opacity: 0, x: -18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.4, delay: Math.min(idx * 0.045, 0.18), ease: EASE_OUT_EXPO }}
                    whileTap={{ scale: 0.99 }}
                    className={`snap-start text-left min-w-[230px] max-w-[250px] lg:max-w-none lg:min-w-0 w-auto lg:w-full p-4 rounded-2xl border transition-all duration-200 flex flex-col justify-between gap-2 ${
                      isSelected
                        ? "border-ember/50 bg-paperlight shadow-sm ring-1 ring-ember/25"
                        : "border-ivory/10 bg-paperlight/70 hover:bg-paperlight hover:border-ivory/25"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <span
                        className={`px-2.5 py-0.5 rounded-md border text-[11px] font-semibold ${trackColorMap[item.track]}`}
                      >
                        {trackLabelMap[item.track]}
                      </span>
                      <span className="font-mono text-xs text-ash">{item.period}</span>
                    </div>

                    <div>
                      <h3
                        className={`font-display font-bold text-base sm:text-lg leading-snug ${
                          isSelected ? "text-ivory" : "text-ivory/85"
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p className="text-xs text-ash mt-0.5 line-clamp-1">{item.subtitle}</p>
                    </div>
                  </motion.button>
                </div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.48, delay: 0.06, ease: EASE_OUT_EXPO }}
            className="lg:col-span-7"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                className="rounded-2xl border border-ivory/12 bg-paperlight p-5 sm:p-8 shadow-sm lg:shadow-[0_14px_38px_-18px_rgb(15_23_42/0.09)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-ivory/10 text-xs">
                  <div className="flex items-center gap-2.5 font-mono">
                    <span className="text-emberdeep font-bold">{activeItem.id}</span>
                    <span className="text-ash">·</span>
                    <span className="text-ivory">{activeItem.period}</span>
                  </div>
                  <span className="text-ash">{activeItem.location}</span>
                </div>

                <h3 className="font-display font-bold text-2xl sm:text-3xl text-ivory mb-1.5">
                  {activeItem.title}
                </h3>
                <p className="text-sm font-semibold text-emberdeep mb-5">{activeItem.subtitle}</p>

                <p className="text-[15px] sm:text-base text-ivory/90 leading-relaxed mb-7">
                  {activeItem.summary}
                </p>

                <div className="mb-7">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ash mb-4">
                    {t("journeyDeliverables")}
                  </p>
                  <ul className="space-y-3">
                    {activeItem.highlights.map((hl, i) => (
                      <motion.li
                        key={`${activeItem.id}-hl-${i}`}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.24, delay: i * 0.04, ease: EASE_OUT_EXPO }}
                        className="flex items-start gap-3 text-sm sm:text-[15px] text-ivory/90"
                      >
                        <span className="font-mono text-xs text-emberdeep font-semibold mt-0.5 shrink-0">
                          0{i + 1}
                        </span>
                        <span className="leading-relaxed">{hl}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 mb-7">
                  {activeItem.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md border border-ivory/12 bg-slatebase font-mono text-xs text-ivory"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {activeItem.images.length > 0 && (
                  <div className="pt-6 border-t border-ivory/10">
                    <p className="text-xs font-semibold uppercase tracking-wider text-ash mb-4">
                      {t("journeyEvidence")}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {activeItem.images.map((img, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => onInspectImage(img)}
                          className="group text-left rounded-xl border border-ivory/12 hover:border-ember/50 bg-slatebase overflow-hidden transition-all duration-200 hover:-translate-y-0.5"
                        >
                          <div className="relative aspect-[16/10] overflow-hidden bg-slateelev">
                            <PortfolioImage
                              src={img.src}
                              alt={img.caption}
                              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                            />
                            <span className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-void/95 border border-ivory/15 text-ivory group-hover:text-emberdeep transition-colors">
                              <ZoomInIcon className="w-3.5 h-3.5" />
                            </span>
                          </div>
                          <p className="p-3 text-xs text-ash group-hover:text-ivory transition-colors line-clamp-2">
                            {img.caption}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
