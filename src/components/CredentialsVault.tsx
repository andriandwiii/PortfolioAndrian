import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { useDialogA11y } from "../hooks/useDialogA11y";
import { credentialsData, type CredentialItem } from "../data/portfolio";
import { ArrowUpRightIcon, CheckIcon, CloseIcon, ZoomInIcon } from "./Icons";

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
      className="w-full py-14 sm:py-20 md:py-28 bg-paper text-contrastink bg-paper-grid border-b border-contrastink/15 transition-colors duration-300"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-12 md:mb-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-contrastember font-bold mb-3">
              {t("credEyebrow")}
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-contrastink leading-[1.06] max-w-2xl">
              {t("credTitlePre")}{" "}
              <span className="font-serif italic font-normal text-contrastink">
                {t("credTitleAccent")}
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-contrastash max-w-md leading-relaxed">
            {t("credSub")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
          {credentials.map((cred) => (
            <article
              key={cred.id}
              className="group bg-paperlight border border-contrastink/20 hover:border-contrastink p-5 sm:p-6 flex flex-col justify-between transition-all shadow-[4px_4px_0px_rgb(var(--c-contrastink)/0.1)] hover:shadow-[6px_6px_0px_rgb(var(--c-contrastember))]"
            >
              <div>
                <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-contrastink/15">
                  <span className="px-2.5 py-1 bg-contrastink text-paperlight font-mono text-[11px] font-bold tracking-wider">
                    {cred.issuerCode}
                  </span>
                  <span className="font-mono text-[11px] text-contrastash">{cred.period}</span>
                </div>

                <p className="font-mono text-[11px] uppercase tracking-wider text-contrastember font-bold mb-1.5">
                  {cred.issuer}
                </p>
                <h3 className="font-display font-bold text-xl leading-snug text-contrastink mb-3">
                  {cred.title}
                </h3>
                <p className="text-sm text-contrastash leading-relaxed mb-5">
                  {cred.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {cred.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 border border-contrastink/20 bg-paper font-mono text-[10px] text-contrastink"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-contrastink/15 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setInspecting(cred)}
                  className="font-mono text-xs font-semibold text-contrastink hover:text-contrastember underline underline-offset-4 transition-colors"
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
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-contrastink hover:bg-contrastember text-paperlight hover:text-contrastemberink font-mono text-[11px] font-bold transition-colors"
                  >
                    <ZoomInIcon className="w-3.5 h-3.5" />
                    <span>{t("credViewCert")}</span>
                  </button>
                ) : cred.credentialUrl ? (
                  <a
                    href={cred.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-contrastink hover:bg-contrastember text-paperlight hover:text-contrastemberink font-mono text-[11px] font-bold transition-colors"
                  >
                    <span>{t("credVerify")}</span>
                    <ArrowUpRightIcon className="w-3.5 h-3.5" />
                  </a>
                ) : null}
              </div>
            </article>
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
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            />
            <motion.div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cred-modal-title"
              tabIndex={-1}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-2xl max-h-[90dvh] bg-paperlight text-contrastink border-2 border-contrastink shadow-[8px_8px_0px_rgb(var(--c-contrastember))] sm:shadow-[10px_10px_0px_rgb(var(--c-contrastember))] flex flex-col overflow-hidden focus:outline-none"
            >
              <div className="shrink-0 flex items-start justify-between gap-3 p-4 sm:px-8 sm:pt-7 sm:pb-4 border-b border-contrastink/15">
                <div className="min-w-0">
                  <span className="font-mono text-[11px] sm:text-xs text-contrastember font-bold uppercase tracking-widest block truncate">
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
                  className="p-2 border border-contrastink/25 hover:border-contrastember hover:text-contrastember transition-colors shrink-0"
                >
                  <CloseIcon className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 sm:px-8 sm:py-6">
                <p className="text-sm text-contrastash leading-relaxed mb-6">
                  {inspecting.summary}
                </p>

                <p className="font-mono text-[11px] uppercase tracking-widest text-contrastash font-semibold mb-3">
                  {language === "id"
                    ? `Keterampilan & Kompetensi (${inspecting.competencies.length})`
                    : `Skills & Competencies (${inspecting.competencies.length})`}
                </p>
                <ul className="space-y-3">
                  {inspecting.competencies.map((comp, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed">
                      <span className="mt-0.5 px-1.5 h-5 min-w-[26px] bg-contrastember text-contrastemberink font-mono text-[10px] font-bold flex items-center justify-center gap-1 shrink-0">
                        <CheckIcon className="w-2.5 h-2.5" />
                        <span>{String(idx + 1).padStart(2, "0")}</span>
                      </span>
                      <span>{comp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="shrink-0 flex items-center justify-between px-6 sm:px-8 py-4 border-t border-contrastink/15 bg-paper">
                <span className="font-mono text-xs text-contrastash">{inspecting.period}</span>
                {inspecting.credentialUrl && (
                  <a
                    href={inspecting.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-contrastink hover:bg-contrastember text-paperlight hover:text-contrastemberink font-mono text-xs font-bold transition-colors"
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
                    className="inline-flex items-center gap-2 px-4 py-2 bg-contrastink hover:bg-contrastember text-paperlight hover:text-contrastemberink font-mono text-xs font-bold transition-colors"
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
