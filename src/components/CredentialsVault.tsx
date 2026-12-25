import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { useDialogA11y } from "../hooks/useDialogA11y";
import { credentialsData, type CredentialItem } from "../data/portfolio";
import { ArrowUpRightIcon, CheckIcon, CloseIcon, ZoomInIcon } from "./Icons";
import {
  EASE_OUT_EXPO,
  KineticHeadline,
  SectionWatermark,
} from "./ScrollMotion";

interface CredentialsVaultProps {
  onInspectImage: (img: { src: string; caption: string }) => void;
}

export default function CredentialsVault({ onInspectImage }: CredentialsVaultProps) {
  const { language, t } = useLanguage();
  const credentials = credentialsData[language];
  const [inspecting, setInspecting] = useState<CredentialItem | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useDialogA11y({
    open: Boolean(inspecting),
    onClose: () => setInspecting(null),
    containerRef: modalRef,
  });

  return (
    <section
      id="credentials"
      className="relative w-full py-16 sm:py-24 bg-void bg-texture-noise border-b border-ivory/10 transition-colors duration-300 overflow-x-clip"
    >
      <SectionWatermark indexLabel="04" />
      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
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
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.05, ease: EASE_OUT_EXPO }}
            className="text-sm sm:text-base text-ash max-w-md leading-relaxed"
          >
            {t("credSub")}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {credentials.map((cred, idx) => (
            <motion.article
              key={cred.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.42, delay: Math.min(idx * 0.045, 0.2), ease: EASE_OUT_EXPO }}
              whileHover={{ y: -3 }}
              className="relative group overflow-hidden rounded-2xl bg-slatebase border border-ivory/10 hover:border-ember/40 p-5 sm:p-6 flex flex-col justify-between transition-colors duration-200 hover:shadow-[0_14px_34px_-16px_rgb(15_23_42/0.14)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-ember scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out"
              />
              <div>
                <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-ivory/10">
                  <span className="px-2.5 py-1 rounded-lg bg-ember text-white font-mono text-[11px] font-semibold tracking-wider">
                    {cred.issuerCode}
                  </span>
                  <span className="font-mono text-xs text-ash">{cred.period}</span>
                </div>

                <p className="text-xs uppercase tracking-wider text-emberdeep font-semibold mb-1.5">
                  {cred.issuer}
                </p>
                <h3 className="font-display font-bold text-lg sm:text-xl leading-snug text-ivory mb-2.5">
                  {cred.title}
                </h3>
                <p className="text-sm text-ash leading-relaxed mb-5">{cred.summary}</p>

                <div className="flex flex-wrap gap-1.5 mb-6">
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

              <div className="pt-4 border-t border-ivory/10 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setInspecting(cred)}
                  className="min-h-[44px] inline-flex items-center text-xs font-semibold text-ivory hover:text-emberdeep underline underline-offset-4 transition-colors"
                >
                  {t("credInspect")} ({cred.competencies.length})
                </button>

                {cred.previewImage ? (
                  <button
                    type="button"
                    onClick={() =>
                      onInspectImage({
                        src: cred.previewImage!,
                        caption: `${cred.issuer}: ${cred.title}`,
                      })
                    }
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-ember hover:bg-emberdeep text-white text-xs font-semibold transition-colors"
                  >
                    <ZoomInIcon className="w-3.5 h-3.5" />
                    <span>{t("credViewCert")}</span>
                  </button>
                ) : cred.credentialUrl ? (
                  <a
                    href={cred.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-ember hover:bg-emberdeep text-white text-xs font-semibold transition-colors"
                  >
                    <span>{t("credVerify")}</span>
                    <ArrowUpRightIcon className="w-3.5 h-3.5" />
                  </a>
                ) : null}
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
