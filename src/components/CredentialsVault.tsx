import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { useDialogA11y } from "../hooks/useDialogA11y";
import { credentialsData, type CredentialItem } from "../data/portfolio";
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon, CloseIcon, ZoomInIcon } from "./Icons";
import {
  EASE_OUT_EXPO,
  KineticHeadline,
} from "./ScrollMotion";

interface CredentialsVaultProps {
  onInspectImage: (img: { src: string; caption: string }) => void;
}

export default function CredentialsVault({ onInspectImage }: CredentialsVaultProps) {
  const { language, t } = useLanguage();
  const credentials = credentialsData[language];
  const flagshipCred = credentials[0];
  const deckCredentials = credentials.slice(1);

  const [activeDeckId, setActiveDeckId] = useState<string>(
    deckCredentials[0]?.id ?? "CRD-02"
  );
  const [inspecting, setInspecting] = useState<CredentialItem | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useDialogA11y({
    open: Boolean(inspecting),
    onClose: () => setInspecting(null),
    containerRef: modalRef,
  });

  const renderCredentialAction = (cred: CredentialItem) => {
    if (cred.previewImage) {
      return (
        <button
          type="button"
          onClick={() =>
            onInspectImage({
              src: cred.previewImage!,
              caption: `${cred.issuer}: ${cred.title}`,
            })
          }
          className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-ember hover:bg-emberdeep text-white text-xs font-semibold transition-colors shrink-0"
        >
          <ZoomInIcon className="w-3.5 h-3.5" />
          <span>{t("credViewCert")}</span>
        </button>
      );
    }

    if (cred.credentialUrl) {
      return (
        <a
          href={cred.credentialUrl}
          target="_blank"
          rel="noreferrer"
          className="min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-ember hover:bg-emberdeep text-white text-xs font-semibold transition-colors shrink-0"
        >
          <span>{t("credVerify")}</span>
          <ArrowUpRightIcon className="w-3.5 h-3.5" />
        </a>
      );
    }

    return null;
  };

  return (
    <section
      id="credentials"
      className="relative w-full py-16 sm:py-24 bg-void bg-texture-noise border-b border-ivory/10 transition-colors duration-300 overflow-x-clip"
    >
      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.48, ease: EASE_OUT_EXPO }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emberdeep mb-2.5">
              {t("credEyebrow")}
            </p>
            <KineticHeadline
              prefix={t("credTitlePre")}
              accent={t("credTitleAccent")}
              className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] text-ivory leading-[1.1] max-w-2xl"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.48, delay: 0.05, ease: EASE_OUT_EXPO }}
            className="text-sm sm:text-base text-ash max-w-md leading-relaxed"
          >
            {t("credSub")}
          </motion.p>
        </div>

        {/* Tier 1: Flagship National License Showcase (BNSP) — enters from Left */}
        {flagshipCred && (
          <motion.article
            initial={{ opacity: 0, x: -26 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="relative overflow-hidden rounded-2xl bg-slatebase border border-ember/25 p-5 sm:p-8 mb-5 sm:mb-6 shadow-sm"
          >
            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.75, delay: 0.12, ease: EASE_OUT_EXPO }}
              style={{ transformOrigin: "left center" }}
              className="pointer-events-none absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#93C5FD]"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-4">
                    <span className="px-2.5 py-1 rounded-lg bg-ember text-white font-mono text-[11px] font-semibold tracking-wider">
                      {flagshipCred.issuerCode}
                    </span>
                    <span className="font-mono text-xs text-emberdeep font-semibold">
                      01 · {language === "id" ? "LISENSI NASIONAL" : "NATIONAL LICENSE"}
                    </span>
                    <span className="font-mono text-xs text-ash sm:ml-auto">
                      {flagshipCred.period}
                    </span>
                  </div>

                  <p className="text-xs uppercase tracking-wider text-ash font-semibold mb-1.5">
                    {flagshipCred.issuer}
                  </p>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl leading-tight text-ivory mb-3">
                    {flagshipCred.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-ash leading-relaxed mb-5 max-w-2xl">
                    {flagshipCred.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {flagshipCred.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md border border-ivory/12 bg-void font-mono text-[11px] text-ivory"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-ivory/10">
                  <button
                    type="button"
                    onClick={() => setInspecting(flagshipCred)}
                    className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-ivory/15 bg-void hover:border-ember/50 text-xs font-semibold text-ivory hover:text-emberdeep transition-colors"
                  >
                    <span>
                      {t("credInspect")} ({flagshipCred.competencies.length})
                    </span>
                  </button>
                  {renderCredentialAction(flagshipCred)}
                </div>
              </div>

              {/* Preview of Top BNSP Units sliding smoothly from Right */}
              <div className="lg:col-span-5 rounded-xl border border-ivory/12 bg-paperlight p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 pb-3 mb-3.5 border-b border-ivory/10 font-mono text-[11px]">
                  <span className="text-ivory font-semibold">
                    {language === "id" ? "PRATINJAU UNIT KOMPETENSI" : "CORE COMPETENCIES PREVIEW"}
                  </span>
                  <span className="text-emberdeep font-bold">
                    01–03 / 0{flagshipCred.competencies.length}
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {flagshipCred.competencies.slice(0, 3).map((comp, cIdx) => (
                    <motion.li
                      key={cIdx}
                      initial={{ opacity: 0, x: 18 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.4, delay: 0.12 + cIdx * 0.06, ease: EASE_OUT_EXPO }}
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] text-ivory/90 leading-snug"
                    >
                      <span className="mt-0.5 px-1.5 py-0.5 rounded bg-ember/12 text-emberdeep font-mono text-[10px] font-bold shrink-0">
                        0{cIdx + 1}
                      </span>
                      <span>{comp}</span>
                    </motion.li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => setInspecting(flagshipCred)}
                  className="mt-4 w-full min-h-[40px] rounded-lg border border-dashed border-ivory/20 hover:border-ember/50 bg-slatebase/70 text-xs font-medium text-ash hover:text-emberdeep transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>
                    {language === "id"
                      ? `Lihat +${flagshipCred.competencies.length - 3} unit kompetensi lainnya`
                      : `Inspect +${flagshipCred.competencies.length - 3} more competencies`}
                  </span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.article>
        )}

        {/* Tier 2 Desktop: Interactive Expanding Horizontal Accordion Deck — enters from Right */}
        <motion.div
          initial={{ opacity: 0, x: 26 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="hidden lg:flex items-stretch gap-3 h-[370px]"
        >
          {deckCredentials.map((cred, idx) => {
            const isExpanded = activeDeckId === cred.id;
            const indexNum = `0${idx + 2}`;

            return (
              <motion.div
                key={cred.id}
                layout
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                onMouseEnter={() => {
                  if (!isExpanded) setActiveDeckId(cred.id);
                }}
                className={`relative rounded-2xl border overflow-hidden transition-colors ${
                  isExpanded
                    ? "flex-[2.8] min-w-[380px] bg-paperlight border-ember/45 shadow-[0_14px_34px_-16px_rgb(37_99_235/0.18)]"
                    : "flex-1 min-w-[128px] bg-slatebase border-ivory/10 hover:border-ember/50"
                }`}
              >
                {!isExpanded ? (
                  <button
                    type="button"
                    aria-expanded={false}
                    aria-label={`${cred.issuer}: ${cred.title}`}
                    onClick={() => setActiveDeckId(cred.id)}
                    className="group w-full h-full p-4 text-left flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <span className="px-2 py-0.5 rounded-md bg-void border border-ivory/12 font-mono text-[10px] font-semibold text-emberdeep">
                        {cred.issuerCode}
                      </span>
                      <span className="font-mono text-xs text-ash group-hover:text-emberdeep transition-colors">
                        {indexNum}
                      </span>
                    </div>

                    <div className="my-auto py-3">
                      <p className="font-mono text-[10px] text-ash mb-1.5">{cred.period}</p>
                      <h3 className="font-display font-bold text-[15px] leading-snug text-ivory group-hover:text-emberdeep transition-colors">
                        {cred.title}
                      </h3>
                    </div>

                    <div className="pt-3 border-t border-ivory/10 flex items-center justify-between text-[11px] font-mono text-ash group-hover:text-emberdeep transition-colors w-full">
                      <span>{language === "id" ? "Buka" : "Open"}</span>
                      <ArrowRightIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </div>
                  </button>
                ) : (
                  <article className="relative w-full h-full p-6 flex flex-col justify-between">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-ember"
                    />

                    <div>
                      <div className="flex items-center justify-between gap-3 pb-3.5 mb-3.5 border-b border-ivory/10">
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-1 rounded-lg bg-ember text-white font-mono text-[11px] font-semibold tracking-wider">
                            {cred.issuerCode}
                          </span>
                          <span className="font-mono text-xs text-emberdeep font-bold">
                            {indexNum}
                          </span>
                        </div>
                        <span className="font-mono text-xs text-ash">{cred.period}</span>
                      </div>

                      <motion.div
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                      >
                        <p className="text-xs uppercase tracking-wider text-emberdeep font-semibold mb-1">
                          {cred.issuer}
                        </p>
                        <h3 className="font-display font-bold text-xl leading-snug text-ivory mb-2">
                          {cred.title}
                        </h3>
                        <p className="text-[13.5px] text-ash leading-relaxed mb-4 line-clamp-3">
                          {cred.summary}
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                          {cred.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-0.5 rounded-md border border-ivory/12 bg-slatebase font-mono text-[11px] text-ivory"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    </div>

                    <div className="pt-3.5 border-t border-ivory/10 flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setInspecting(cred)}
                        className="min-h-[40px] inline-flex items-center text-xs font-semibold text-ivory hover:text-emberdeep underline underline-offset-4 transition-colors"
                      >
                        {t("credInspect")} ({cred.competencies.length})
                      </button>
                      {renderCredentialAction(cred)}
                    </div>
                  </article>
                )}
              </motion.div>
            );
          })}
        </motion.div>

        {/* Tier 2 Mobile & Tablet: Always-visible full cards (zero extra taps for HR scanning) */}
        <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-4">
          {deckCredentials.map((cred, idx) => (
            <motion.article
              key={cred.id}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -16 : 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.42, delay: Math.min(idx * 0.04, 0.16), ease: EASE_OUT_EXPO }}
              className="rounded-2xl bg-slatebase border border-ivory/10 p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 pb-3.5 mb-3.5 border-b border-ivory/10">
                  <span className="px-2.5 py-1 rounded-lg bg-ember text-white font-mono text-[11px] font-semibold tracking-wider">
                    {cred.issuerCode}
                  </span>
                  <span className="font-mono text-xs text-ash">{cred.period}</span>
                </div>

                <p className="text-xs uppercase tracking-wider text-emberdeep font-semibold mb-1.5">
                  {cred.issuer}
                </p>
                <h3 className="font-display font-bold text-lg leading-snug text-ivory mb-2.5">
                  {cred.title}
                </h3>
                <p className="text-sm text-ash leading-relaxed mb-4">{cred.summary}</p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {cred.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-md border border-ivory/12 bg-void font-mono text-[11px] text-ivory"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3.5 border-t border-ivory/10 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setInspecting(cred)}
                  className="min-h-[44px] inline-flex items-center text-xs font-semibold text-ivory hover:text-emberdeep underline underline-offset-4 transition-colors"
                >
                  {t("credInspect")} ({cred.competencies.length})
                </button>
                {renderCredentialAction(cred)}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {inspecting && (
          <div className="no-print fixed inset-0 z-[220] flex items-center justify-center p-3 sm:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setInspecting(null)}
              className="fixed inset-0 bg-slate-950/70 lg:backdrop-blur-sm"
            />
            <motion.div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cred-modal-title"
              tabIndex={-1}
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="relative z-10 w-full max-w-2xl max-h-[90dvh] rounded-2xl bg-paperlight text-contrastink border border-ivory/15 shadow-2xl flex flex-col overflow-hidden focus:outline-none"
            >
              <div className="shrink-0 flex items-start justify-between gap-3 p-5 sm:px-8 sm:pt-7 sm:pb-4 border-b border-ivory/10">
                <div className="min-w-0">
                  <span className="font-mono text-xs text-emberdeep font-semibold uppercase tracking-wider block truncate">
                    {inspecting.id} · {inspecting.issuer}
                  </span>
                  <h3 id="cred-modal-title" className="font-display font-bold text-xl sm:text-2xl mt-1 leading-tight">
                    {inspecting.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setInspecting(null)}
                  aria-label={language === "id" ? "Tutup inspeksi kompetensi" : "Close competency inspection"}
                  className="p-2 rounded-lg border border-ivory/15 hover:border-ember hover:text-emberdeep transition-colors shrink-0"
                >
                  <CloseIcon className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 sm:px-8 sm:py-6">
                <p className="text-sm text-ash leading-relaxed mb-6">{inspecting.summary}</p>

                <p className="text-xs uppercase tracking-wider text-ash font-semibold mb-3">
                  {language === "id"
                    ? `Keterampilan & Kompetensi (${inspecting.competencies.length})`
                    : `Skills & Competencies (${inspecting.competencies.length})`}
                </p>
                <ul className="space-y-3">
                  {inspecting.competencies.map((comp, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.22, delay: idx * 0.03, ease: EASE_OUT_EXPO }}
                      className="flex items-start gap-3 text-sm leading-relaxed"
                    >
                      <span className="mt-0.5 px-2 h-5 min-w-[32px] rounded-md bg-contrastember text-contrastemberink font-mono text-[11px] font-semibold flex items-center justify-center gap-1 shrink-0">
                        <CheckIcon className="w-3 h-3" />
                        <span>{String(idx + 1).padStart(2, "0")}</span>
                      </span>
                      <span>{comp}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="shrink-0 flex items-center justify-between px-6 sm:px-8 py-4 border-t border-ivory/10 bg-slatebase">
                <span className="font-mono text-xs text-ash">{inspecting.period}</span>
                {inspecting.credentialUrl && (
                  <a
                    href={inspecting.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-ember hover:bg-emberdeep text-white text-xs font-semibold transition-colors"
                  >
                    <span>{t("credVerify")}</span>
                    <ArrowUpRightIcon className="w-3.5 h-3.5" />
                  </a>
                )}
                {inspecting.previewImage && (
                  <button
                    type="button"
                    onClick={() => {
                      const img = {
                        src: inspecting.previewImage!,
                        caption: `${inspecting.issuer}: ${inspecting.title}`,
                      };
                      setInspecting(null);
                      onInspectImage(img);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-ember hover:bg-emberdeep text-white text-xs font-semibold transition-colors"
                  >
                    <ZoomInIcon className="w-3.5 h-3.5" />
                    <span>{t("credViewCert")}</span>
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
