import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { stackGroups } from "../data/portfolio";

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
          ? "Fondasi akademis kuat di Teknik Informatika dengan fokus langsung pada sistem produksi."
          : "Strong Informatics Engineering academic foundation focused directly on production-grade software.",
    },
    {
      label: t("aboutTab2"),
      code: "02",
      body: t("aboutStory2"),
      highlight:
        language === "id"
          ? "Menjembatani frontend Next.js / React Native dengan API Express.js, FastAPI, & MySQL terindeks."
          : "Bridging Next.js / React Native UIs with Express.js, FastAPI services, and indexed MySQL databases.",
    },
    {
      label: t("aboutTab3"),
      code: "03",
      body: t("aboutStory3"),
      highlight:
        language === "id"
          ? "Tervalidasi lewat pendanaan startup SEMESTA UNS dan uji lapangan IoT + Computer Vision."
          : "Validated through SEMESTA UNS startup funding and field-tested IoT + Computer Vision deployment.",
    },
    {
      label: t("aboutTab4"),
      code: "04",
      body: t("aboutStory4"),
      highlight:
        language === "id"
          ? "Kolaboratif dengan Git, adaptif terhadap teknologi baru, dan berorientasi pada solusi terukur."
          : "Collaborative Git workflows, fast technology onboarding, and impact-oriented engineering.",
    },
  ];

  const currentStack = stackGroups.find((g) => g.id === activeStackId) || stackGroups[0];
  const currentStory = storyChapters[storyTab];

  return (
    <section
      id="about"
      className="w-full py-14 sm:py-20 md:py-28 bg-void border-b border-ivory/10"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-12 md:mb-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-ember font-semibold mb-3">
              {t("aboutEyebrow")}
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-ivory leading-[1.06] max-w-3xl">
              {t("aboutTitlePre")}{" "}
              <span className="font-serif italic font-normal text-paper">
                {t("aboutTitleAccent")}
              </span>
            </h2>
          </div>

          <div className="font-mono text-xs text-ash border border-ivory/15 bg-slatebase px-4 py-2.5 self-start lg:self-auto">
            STACK: <span className="text-ivory">FULL-STACK · IOT · AI</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 border border-ivory/15 bg-slatebase flex flex-col justify-between p-4 sm:p-8">
            <div>
              <div className="flex items-center justify-between border-b border-ivory/10 pb-4 mb-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ash">
                  ENGINEER PROFILE
                </span>
                <span className="font-mono text-[11px] text-volt font-semibold">
                  CHAPTER {currentStory.code} / 04
                </span>
              </div>

              <div
                role="tablist"
                aria-label={language === "id" ? "Bab profil" : "Profile chapters"}
                className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 bg-void p-1 border border-ivory/10 mb-6"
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
                      className={`py-2 px-2 font-mono text-[11px] transition-colors text-center ${
                        active
                          ? "bg-ember text-void font-bold"
                          : "text-ash hover:text-ivory"
                      }`}
                    >
                      {chap.label}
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
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-5"
                >
                  <p className="text-base sm:text-[17px] leading-[1.75] text-ivory">
                    {currentStory.body}
                  </p>
                  <div className="border-l-2 border-ember pl-4 py-1.5 bg-void/60">
                    <p className="font-mono text-xs text-ivory leading-relaxed">
                      {currentStory.highlight}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 pt-6 border-t border-ivory/10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-ash">
                  {language === "id" ? "Domisili" : "Base"}
                </p>
                <p className="text-sm font-semibold text-ivory mt-1">
                  Madiun, Jawa Timur, ID
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-ash">
                  {language === "id" ? "Almamater" : "Alma Mater"}
                </p>
                <p className="text-sm font-semibold text-ivory mt-1">
                  UNS · Teknik Informatika
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-ash">
                  {language === "id" ? "Kepemimpinan" : "Leadership"}
                </p>
                <p className="text-sm font-semibold text-ivory mt-1">
                  HIMA UNS · MYTHIC 1.0
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 border border-ivory/15 bg-slatebase p-4 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 border-b border-ivory/10 pb-4 mb-5 sm:mb-6">
                <h3 className="font-display font-bold text-xl text-ivory">
                  {t("aboutStackTitle")}
                </h3>
                <span className="font-mono text-[11px] text-ash">
                  {currentStack.items.length} MODULES
                </span>
              </div>

              <div
                role="tablist"
                aria-label={language === "id" ? "Kategori keahlian" : "Skill categories"}
                className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 mb-5 sm:mb-6"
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
                      className={`relative px-3 sm:px-3.5 py-2.5 sm:py-2 font-mono text-[11px] sm:text-xs border transition-colors text-center ${
                        isActive
                          ? "border-ivory bg-ivory text-void font-bold"
                          : "border-ivory/15 bg-void text-ash hover:text-ivory hover:border-ivory/35"
                      }`}
                    >
                      {group.label[language]}
                    </button>
                  );
                })}
              </div>

              <p className="text-sm text-ash mb-5 sm:mb-6">{currentStack.description[language]}</p>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStack.id}
                  id={`stack-panel-${currentStack.id}`}
                  role="tabpanel"
                  aria-labelledby={`stack-tab-${currentStack.id}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3"
                >
                  {currentStack.items.map((item, idx) => (
                    <div
                      key={item.name}
                      className="group border border-ivory/10 hover:border-ember/60 bg-void/70 p-3.5 sm:p-4 flex items-center justify-between gap-3 transition-colors"
                    >
                      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                        <span className="font-mono text-[11px] text-ember font-semibold shrink-0">
                          0{idx + 1}
                        </span>
                        <span className="font-display font-bold text-sm sm:text-base text-ivory group-hover:text-ember transition-colors truncate">
                          {item.name}
                        </span>
                      </div>
                      <span className="font-mono text-[10px] sm:text-[11px] text-ash text-right shrink-0">
                        {item.role}
                      </span>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 pt-5 border-t border-ivory/10 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-ash">
              <span>WORKFLOW: GIT COLLABORATIVE · AGILE · CLEAN CODE</span>
              <span className="text-volt font-semibold">RBAC · RESTFUL · ASGI</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

