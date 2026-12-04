import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { socialLinks, credentialsData } from "../data/portfolio";
import { CloseIcon, PrinterIcon } from "./Icons";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  const { language } = useLanguage();
  const credentials = credentialsData[language];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) {
      window.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[240] flex items-center justify-center p-2 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="no-print fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.24 }}
            className="print-only-sheet relative z-10 w-full max-w-4xl max-h-[92dvh] bg-[#FAF8F4] text-[#111214] border-2 border-ivory/30 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Toolbar (theme-aware, hidden when printing) */}
            <div className="no-print shrink-0 flex items-center justify-between gap-2 sm:gap-4 px-4 sm:px-5 py-3 sm:py-3.5 bg-slatebase text-ivory border-b border-ivory/15">
              <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-ash truncate">
                CV · ANDRIAN DWI SAPUTRA
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 bg-ember hover:bg-ivory text-void font-mono text-[11px] sm:text-xs font-bold transition-colors"
                >
                  <PrinterIcon className="w-3.5 h-3.5" />
                  <span>{language === "id" ? "Cetak / PDF" : "Print / PDF"}</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume"
                  className="p-1.5 border border-ivory/25 hover:border-ember hover:text-ember transition-colors"
                >
                  <CloseIcon className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Printable Resume Body (always clean archival white paper for authentic print sheet) */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-10 space-y-6 sm:space-y-8">
              {/* Resume Header */}
              <div className="border-b-2 border-[#111214] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#111214]">
                    Andrian Dwi Saputra, A.Md.Kom.
                  </h2>
                  <p className="font-mono text-xs sm:text-sm text-[#E03E12] font-bold mt-1 uppercase tracking-wider">
                    Full-Stack · Mobile · IoT &amp; AI Software Engineer
                  </p>
                </div>
                <div className="font-mono text-xs text-black/75 space-y-1 sm:text-right">
                  <p>Madiun, Jawa Timur, Indonesia</p>
                  <p>{socialLinks.email}</p>
                  <p>github.com/andriandwiii</p>
                </div>
              </div>

              {/* Summary */}
              <div>
                <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#E03E12] mb-2">
                  {language === "id" ? "Ringkasan Profesional" : "Professional Summary"}
                </h3>
                <p className="text-sm leading-relaxed text-black/85">
                  {language === "id"
                    ? "Lulusan Cum Laude D3 Teknik Informatika Universitas Sebelas Maret (IPK 3,72/4,00) dengan pengalaman nyata membangun platform ERP (Rintisku.id — didanai SEMESTA UNS, 30 pengguna UMKM aktif), Sistem Informasi Akademik (SIAKAD), serta ekosistem IoT ESP32 + FastAPI + YOLOv11s (GrowSafe). Terbiasa menangani pengembangan full-stack dengan React, Next.js, React Native, Node.js/Express.js, dan MySQL."
                    : "Cum Laude Diploma 3 Informatics Engineering graduate from Universitas Sebelas Maret (3.72/4.00 GPA) experienced in building production SME ERP platforms (Rintisku.id — SEMESTA UNS funded, 30 active SME users), Academic Information Systems (SIAKAD), and IoT + AI vision systems (GrowSafe). Skilled across React, Next.js, React Native, Node.js/Express.js, FastAPI, and MySQL."}
                </p>
              </div>

              {/* Experience */}
              <div>
                <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#E03E12] mb-3">
                  {language === "id" ? "Pengalaman Kerja & Magang" : "Work & Internship Experience"}
                </h3>
                <div className="space-y-4">
                  <div className="border-l-2 border-[#111214] pl-4">
                    <div className="flex flex-wrap justify-between gap-2">
                      <p className="font-bold text-sm">
                        Full Stack Developer Intern — PT Garapan Indonesia Sukses
                      </p>
                      <span className="font-mono text-xs text-black/60">Feb 2026 — Mar 2026</span>
                    </div>
                    <p className="text-xs text-black/80 mt-1 leading-relaxed">
                      {language === "id"
                        ? "Mengembangkan platform ERP Rintisku.id (Next.js, Express.js, MySQL) meliputi manajemen batch produksi, logbook berjenjang, autentikasi JWT + RBAC, dan presensi geofencing."
                        : "Engineered Rintisku.id ERP platform (Next.js, Express.js, MySQL) covering batch tracking, multi-tier work logbooks, JWT + RBAC auth, and geofenced attendance."}
                    </p>
                  </div>

                  <div className="border-l-2 border-[#111214] pl-4">
                    <div className="flex flex-wrap justify-between gap-2">
                      <p className="font-bold text-sm">
                        Full Stack Developer Intern — PT Marstech Global
                      </p>
                      <span className="font-mono text-xs text-black/60">Sep 2025 — Dec 2025</span>
                    </div>
                    <p className="text-xs text-black/80 mt-1 leading-relaxed">
                      {language === "id"
                        ? "Merancang dan membangun Sistem Informasi Akademik (SIAKAD) terpadu menggunakan Next.js, Express.js, dan MySQL untuk meningkatkan efisiensi administrasi akademik."
                        : "Designed and built an integrated Academic Information System (SIAKAD) using Next.js, Express.js, and MySQL to improve academic administration efficiency."}
                    </p>
                  </div>
                </div>
              </div>

              {/* Education & Key Projects */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#E03E12] mb-3">
                    {language === "id" ? "Pendidikan" : "Education"}
                  </h3>
                  <p className="font-bold text-sm">Universitas Sebelas Maret (UNS)</p>
                  <p className="text-xs text-black/75">
                    D3 Teknik Informatika · 2023 — 2026
                  </p>
                  <p className="font-mono text-xs font-bold mt-1">IPK / GPA: 3.72 / 4.00 (Cum Laude)</p>
                </div>

                <div>
                  <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#E03E12] mb-3">
                    {language === "id" ? "Keahlian Utama" : "Core Stack"}
                  </h3>
                  <p className="text-xs text-black/85 leading-relaxed">
                    React, Next.js, React Native, TypeScript, JavaScript, Node.js, Express.js,
                    Python (FastAPI), YOLOv11s, ESP32, MySQL, Tailwind CSS, Figma, Draw.io, Git, Postman.
                  </p>
                </div>
              </div>

              {/* Organizations */}
              <div>
                <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#E03E12] mb-3">
                  {language === "id" ? "Organisasi & Kepanitiaan" : "Organizations & Committees"}
                </h3>
                <ul className="space-y-1.5 text-xs text-black/85">
                  <li>
                    <span className="font-bold">Himpunan Mahasiswa (HIMA UNS PSDKU Madiun)</span> —{" "}
                    {language === "id" ? "Staf Divisi Sosial & Humas" : "Social & PR Division Staff"} (Jan 2024 — Jan 2025)
                  </li>
                  <li>
                    <span className="font-bold">MYTHIC 1.0 (National IT Competition)</span> —{" "}
                    {language === "id" ? "Divisi Perlengkapan" : "Logistics Division"} (Sep 2024)
                  </li>
                  <li>
                    <span className="font-bold">Farewell Party 2023</span> —{" "}
                    {language === "id" ? "Divisi Perlengkapan" : "Logistics Division"} ({language === "id" ? "Des 2023" : "Dec 2023"})
                  </li>
                </ul>
              </div>

              {/* Credentials */}
              <div>
                <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#E03E12] mb-3">
                  {language === "id" ? "Sertifikasi & Pelatihan" : "Certifications & Licenses"}
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {credentials.map((c) => (
                    <li key={c.id} className="border border-black/15 bg-[#EFECE5] px-3 py-2">
                      <span className="font-bold">{c.title}</span> —{" "}
                      <span className="text-black/70">
                        {c.issuer} ({c.period})
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
