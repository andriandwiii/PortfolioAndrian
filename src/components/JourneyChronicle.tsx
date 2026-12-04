import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { chronicleData, type ChronicleItem } from "../data/portfolio";
import { ZoomInIcon } from "./Icons";

interface JourneyChronicleProps {
  onInspectImage: (img: { src: string; caption: string }) => void;
}

type TrackFilter = "all" | "work" | "education" | "organization";

export default function JourneyChronicle({ onInspectImage }: JourneyChronicleProps) {
  const { language, t } = useLanguage();
  const entries = chronicleData[language];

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
    work: language === "id" ? "MAGANG" : "INTERNSHIP",
    education: language === "id" ? "STUDI" : "EDUCATION",
    organization: language === "id" ? "ORGANISASI" : "LEADERSHIP",
  };

  const trackColorMap: Record<ChronicleItem["track"], string> = {
    work: "text-ember border-ember/40 bg-ember/10",
    education: "text-volt border-volt/40 bg-volt/10",
    organization: "text-paper border-paper/30 bg-paper/10",
  };

  return (
    <section
      id="chronicle"
      className="w-full py-14 sm:py-20 md:py-28 bg-void border-b border-ivory/10"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Header & Track Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-8 sm:mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-ember mb-3">
              {t("journeyEyebrow")}
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-ivory leading-[1.06] max-w-2xl">
              {t("journeyTitlePre")}{" "}
              <span className="font-serif italic font-normal text-paper">
                {t("journeyTitleAccent")}
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
            {filterOptions.map((opt) => {
              const active = trackFilter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setTrackFilter(opt.key)}
                  className={`px-3 sm:px-3.5 py-2.5 sm:py-2 font-mono text-[11px] sm:text-xs border transition-colors text-center ${
                    active
                      ? "border-ivory bg-ivory text-void font-bold"
                      : "border-ivory/15 bg-slatebase text-ash hover:text-ivory"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Master-Detail Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
          {/* Mobile Swipe Hint */}
          <div className="lg:hidden flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-ash -mb-2">
            <span>
              {filteredEntries.findIndex((e) => e.id === activeItem.id) + 1} /{" "}
              {filteredEntries.length}
            </span>
            <span>
              {language === "id" ? "Geser & Pilih Jejak →" : "Swipe & Tap Entry →"}
            </span>
          </div>

          {/* Left Chronological Selector Rail */}
          <div className="lg:col-span-5 flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0 snap-x snap-mandatory no-scrollbar">
            {filteredEntries.map((item) => {
              const isSelected = activeItem.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`shrink-0 lg:shrink snap-start text-left min-w-[220px] max-w-[240px] lg:max-w-none lg:min-w-0 w-auto lg:w-full p-3.5 sm:p-4 border transition-all flex flex-col justify-between gap-2 ${
                    isSelected
                      ? "border-ember bg-slatebase border-l-4 border-l-ember"
                      : "border-ivory/10 bg-slatebase/40 hover:bg-slatebase hover:border-ivory/25"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <span
                      className={`px-2 py-0.5 border font-mono text-[10px] tracking-widest uppercase ${trackColorMap[item.track]}`}
                    >
                      {trackLabelMap[item.track]}
                    </span>
                    <span className="font-mono text-[11px] text-ash">{item.period}</span>
                  </div>

                  <div>
                    <h3
                      className={`font-display font-bold text-lg leading-snug ${
                        isSelected ? "text-ivory" : "text-ivory/80"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="text-xs text-ash mt-0.5 line-clamp-1">{item.subtitle}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Dossier Inspection Canvas */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="border border-ivory/15 bg-slatebase p-4 sm:p-8"
              >
                {/* Header Plate */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-ivory/10">
                  <div className="flex items-center gap-3 font-mono text-xs">
                    <span className="text-ember font-bold">{activeItem.id}</span>
                    <span className="text-ivory/25">·</span>
                    <span className="text-ivory/80">{activeItem.period}</span>
                  </div>
                  <span className="font-mono text-xs text-ash">{activeItem.location}</span>
                </div>

                <h3 className="font-display font-bold text-2xl sm:text-3xl text-ivory mb-1.5">
                  {activeItem.title}
                </h3>
                <p className="font-mono text-xs sm:text-sm text-ember mb-5">
                  {activeItem.subtitle}
                </p>

                <p className="text-[15px] sm:text-base text-ivory/85 leading-relaxed mb-7">
                  {activeItem.summary}
                </p>

                {/* Key Deliverables */}
                <div className="mb-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ash mb-4">
                    {t("journeyDeliverables")}
                  </p>
                  <ul className="space-y-3">
                    {activeItem.highlights.map((hl, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm sm:text-[15px] text-ivory/85">
                        <span className="font-mono text-xs text-ember mt-0.5 shrink-0">
                          0{i + 1}
                        </span>
                        <span className="leading-relaxed">{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Focus Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {activeItem.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 border border-ivory/15 bg-void font-mono text-[11px] text-paper/85"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Visual Evidence Strip */}
                {activeItem.images.length > 0 && (
                  <div className="pt-6 border-t border-ivory/10">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ash mb-4">
                      {t("journeyEvidence")}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {activeItem.images.map((img, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => onInspectImage(img)}
                          className="group text-left border border-ivory/15 hover:border-ember bg-void overflow-hidden transition-colors"
                        >
                          <div className="relative aspect-[16/10] overflow-hidden bg-slateelev">
                            <img
                              src={img.src}
                              alt={img.caption}
                              loading="lazy"
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <span className="absolute top-2.5 right-2.5 p-1.5 bg-void/85 border border-ivory/20 text-ivory group-hover:text-ember transition-colors">
                              <ZoomInIcon className="w-3.5 h-3.5" />
                            </span>
                          </div>
                          <p className="p-3 font-mono text-[11px] text-ash group-hover:text-ivory transition-colors line-clamp-2">
                            {img.caption}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

