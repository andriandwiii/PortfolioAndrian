import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { stackGroups } from "../data/portfolio";
import {
  EASE_OUT_EXPO,
  KineticHeadline,
} from "./ScrollMotion";
import ToolsMarquee from "./ToolsMarquee";

export default function EngineeringBento() {
  const { language, t } = useLanguage();
  const [storyTab, setStoryTab] = useState(0);
  const [activeStackId, setActiveStackId] = useState(stackGroups[0].id);

  const storyChapters = [
    {
      label: t("aboutTab1"),
      code: "01",
      body: t("aboutStory1"),
      highlight:
        language === "id"
          ? "Fondasi D3 Teknik Informatika UNS dengan fokus arsitektur aplikasi produksi."
          : "Informatics Engineering foundation focused directly on production software.",
    },
    {
      label: t("aboutTab2"),
      code: "02",
      body: t("aboutStory2"),
      highlight:
        language === "id"
          ? "Menjembatani antarmuka Next.js & React Native dengan API Express.js, FastAPI, dan MySQL terindeks."
          : "Bridging Next.js and React Native UIs with Express.js, FastAPI, and indexed MySQL databases.",
    },
    {
      label: t("aboutTab3"),
      code: "03",
      body: t("aboutStory3"),
      highlight:
        language === "id"
          ? "Tervalidasi lewat pendanaan SEMESTA UNS (30 UMKM) serta uji sistem IoT ESP32 dan YOLOv11s."
          : "Validated via SEMESTA UNS startup funding (30 SMEs) alongside ESP32 IoT and YOLOv11s systems.",
    },
    {
      label: t("aboutTab4"),
      code: "04",
      body: t("aboutStory4"),
      highlight:
        language === "id"
          ? "Version control Git terstruktur, pengujian UAT bersama pengguna akhir, dan kolaborasi tim."
          : "Structured Git workflows, end-user UAT validation, and cross-functional teamwork.",
    },
  ];

  const currentStack = stackGroups.find((g) => g.id === activeStackId) || stackGroups[0];
  const currentStory = storyChapters[storyTab];

  return (
    <section
      id="about"
      className="relative w-full pb-16 sm:pb-24 bg-slatebase bg-texture-dots bg-texture-noise border-b border-ivory/10 transition-colors duration-300 overflow-x-clip"
    >
      <ToolsMarquee />
      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emberdeep mb-2.5">
              {t("aboutEyebrow")}
            </p>
            <KineticHeadline
              prefix={t("aboutTitlePre")}
              accent={t("aboutTitleAccent")}
              className="font-headline font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.025em] text-ivory leading-[1.06] max-w-3xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.05, ease: EASE_OUT_EXPO }}
            className="rounded-xl border border-ivory/12 bg-paperlight px-4 py-2.5 font-mono text-xs text-ash self-start lg:self-auto"
          >
            STACK: <span className="text-ivory font-semibold">Full-Stack · IoT · AI</span>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Cobalt Blue Anchor Card — Calm slide from Left */}
          <motion.div
            initial={{ opacity: 0, x: -22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 rounded-2xl border border-[#1E3A8A]/40 bg-cobalt-blueprint text-white p-5 sm:p-8 flex flex-col justify-between shadow-md lg:shadow-[0_18px_42px_-18px_rgb(29_78_216/0.45)]"
          >
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-white/20 pb-4 mb-6">
                <h3 className="font-display font-bold text-xl text-white">
                  {language === "id" ? "Ringkasan Pendekatan" : "Engineering Narrative"}
                </h3>
                <span className="font-mono text-xs font-semibold text-blue-50">
                  {currentStory.code} / 04
                </span>
              </div>

              <div
                role="tablist"
                aria-label={language === "id" ? "Bab profil" : "Profile chapters"}
                className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 bg-[#0F276D]/55 p-1 rounded-xl border border-white/20 mb-6"
              >
                {storyChapters.map((chap, idx) => {
                  const active = idx === storyTab;
                  return (
                    <button
                      key={chap.code}
                      id={`story-tab-${chap.code}`}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-controls={`story-panel-${chap.code}`}
                      onClick={() => setStoryTab(idx)}
                      className={`relative py-2 px-2 min-h-[40px] rounded-lg text-xs font-medium transition-colors text-center ${
                        active
                          ? "text-[#1E40AF] font-semibold"
                          : "text-blue-100 hover:text-white"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="story-tab-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-white shadow-sm"
                        />
                      )}
                      <span className="relative z-10">{chap.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStory.code}
                  id={`story-panel-${currentStory.code}`}
                  role="tabpanel"
                  aria-labelledby={`story-tab-${currentStory.code}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                  className="space-y-5"
                >
                  <p className="text-sm sm:text-[15px] leading-[1.8] text-white">
                    {currentStory.body}
                  </p>
                  <div className="rounded-xl border-l-4 border-l-white bg-[#0F276D]/55 px-4 py-3.5">
                    <p className="text-xs font-medium text-blue-50 leading-relaxed">
                      {currentStory.highlight}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 pt-6 border-t border-white/20 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-4">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-blue-100">
                  {language === "id" ? "Domisili" : "Base"}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-white mt-1">
                  Madiun, Jawa Timur
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-blue-100">
                  {language === "id" ? "Almamater" : "Alma Mater"}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-white mt-1">
                  UNS · Teknik Informatika
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-blue-100">
                  {language === "id" ? "Organisasi" : "Leadership"}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-white mt-1">
                  HIMA UNS · MYTHIC 1.0
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Capabilities & Tech Stack Matrix — Calm slide from Right */}
          <motion.div
            initial={{ opacity: 0, x: 22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT_EXPO }}
            className="lg:col-span-7 rounded-2xl border border-ivory/10 bg-paperlight p-5 sm:p-8 flex flex-col justify-between shadow-sm lg:shadow-[0_12px_36px_-18px_rgb(15_23_42/0.08)]"
          >
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-ivory/10 pb-4 mb-6">
                <h3 className="font-display font-bold text-xl text-ivory">
                  {t("aboutStackTitle")}
                </h3>
                <span className="font-mono text-xs text-ash">
                  {currentStack.items.length} Modules
                </span>
              </div>

              <div
                role="tablist"
                aria-label={language === "id" ? "Kategori keahlian" : "Skill categories"}
                className="flex flex-wrap gap-2 mb-5"
              >
                {stackGroups.map((group) => {
                  const isActive = group.id === activeStackId;
                  return (
                    <button
                      key={group.id}
                      id={`stack-tab-${group.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`stack-panel-${group.id}`}
                      onClick={() => setActiveStackId(group.id)}
                      className={`relative px-3.5 py-2 min-h-[44px] rounded-xl text-xs font-medium border transition-colors ${
                        isActive
                          ? "border-ember text-white font-semibold"
                          : "border-ivory/12 bg-slatebase text-ash hover:text-ivory hover:border-ivory/25"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="stack-tab-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-xl bg-ember"
                        />
                      )}
                      <span className="relative z-10">{group.label[language]}</span>
                    </button>
                  );
                })}
              </div>

              <p className="text-sm text-ash mb-6 leading-relaxed">
                {currentStack.description[language]}
              </p>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStack.id}
                  id={`stack-panel-${currentStack.id}`}
                  role="tabpanel"
                  aria-labelledby={`stack-tab-${currentStack.id}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                >
                  {currentStack.items.map((item, idx) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.24, delay: idx * 0.035, ease: EASE_OUT_EXPO }}
                      whileHover={{ y: -2 }}
                      className="group rounded-xl border border-ivory/10 hover:border-ember/40 bg-slatebase p-4 flex items-center justify-between gap-3 transition-colors duration-200 hover:shadow-[0_8px_24px_-14px_rgb(37_99_235/0.25)]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="font-mono text-xs text-emberdeep font-semibold shrink-0">
                          0{idx + 1}
                        </span>
                        <span className="font-display font-bold text-sm sm:text-base text-ivory group-hover:text-emberdeep transition-colors truncate">
                          {item.name}
                        </span>
                      </div>
                      <span className="text-xs text-ash text-right shrink-0">{item.role}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
