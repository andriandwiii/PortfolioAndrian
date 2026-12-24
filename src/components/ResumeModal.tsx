import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { useLanguage } from "../context/LanguageContext";
import { useDialogA11y } from "../hooks/useDialogA11y";
import { socialLinks } from "../data/portfolio";
import { CloseIcon, DownloadIcon } from "./Icons";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  const { language } = useLanguage();
  const dialogRef = useRef<HTMLDivElement>(null);
  const isId = language === "id";
  const pdfFileName = isId
    ? "Andrian Dwi Saputra · Full-Stack ID.pdf"
    : "Andrian Dwi Saputra · Full-Stack.pdf";
  const pdfHref = encodeURI(`/cv/${pdfFileName}`);

  useDialogA11y({
    open,
    onClose,
    containerRef: dialogRef,
  });

  useEffect(() => {
    document.body.classList.toggle("printing-resume", open);
    return () => {
      document.body.classList.remove("printing-resume");
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <div className="print-resume-portal fixed inset-0 z-[240] flex items-center justify-center p-2 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="no-print fixed inset-0 bg-black/80 lg:backdrop-blur-sm"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            tabIndex={-1}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="print-only-sheet relative z-10 w-full max-w-[820px] max-h-[92dvh] rounded-2xl bg-sheetbg text-sheetink border border-ivory/20 shadow-2xl flex flex-col overflow-hidden focus:outline-none"
          >
            <div className="no-print shrink-0 flex items-center justify-between gap-2 sm:gap-4 px-4 sm:px-5 py-3 bg-slatebase text-ivory border-b border-ivory/15">
              <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest text-ash truncate">
                ATS CV · ANDRIAN DWI SAPUTRA
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={pdfHref}
                  download={pdfFileName}
                  data-resume-download="true"
                  onClick={() =>
                    toast.success(
                      isId ? "Mengunduh CV ATS (PDF)..." : "Downloading ATS CV (PDF)..."
                    )
                  }
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 min-h-[38px] rounded-lg bg-ember hover:bg-emberdeep text-white text-xs font-semibold transition-colors"
                >
                  <DownloadIcon className="w-3.5 h-3.5" />
                  <span>{isId ? "Unduh CV (PDF)" : "Download CV (PDF)"}</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={isId ? "Tutup CV" : "Close resume"}
                  className="p-1.5 min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg border border-ivory/20 hover:border-ember hover:text-emberdeep transition-colors"
                >
                  <CloseIcon className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              style={{ fontFamily: "'Times New Roman', Times, Georgia, serif" }}
              className="print-only-scroll flex-1 overflow-y-auto px-6 py-6 sm:px-11 sm:py-9 text-[15px] print:text-[10pt] leading-[1.55] print:leading-[1.32] text-sheetink space-y-4 print:space-y-2 antialiased"
            >
              {/* ATS Header */}
              <header className="ats-resume-header border-b-2 border-sheetink pb-2.5 print:pb-2 text-center">
                <h2
                  id="resume-modal-title"
                  className="text-[26px] sm:text-[32px] print:text-[21pt] font-bold tracking-[0.02em] text-sheetink leading-tight"
                >
                  ANDRIAN DWI SAPUTRA
                </h2>
                <p className="text-[13px] print:text-[9pt] text-sheetmuted mt-1 print:mt-0.5 leading-snug">
                  Madiun, Jawa Timur, Indonesia | {socialLinks.email} | github.com/andriandwiii | linkedin.com/in/andrian-dwi-0250a3407
                </p>
              </header>

              {/* Summary */}
              <section className="ats-entry">
                <h3 className="ats-section-title text-[14px] print:text-[10.5pt] font-bold uppercase tracking-[0.04em] border-b border-sheetink pb-0.5 mb-1.5 text-sheetink">
                  {isId ? "RINGKASAN PROFESIONAL" : "PROFESSIONAL SUMMARY"}
                </h3>
                <p className="text-sheetink text-justify">
                  {isId
                    ? "Lulusan Cum Laude D3 Teknik Informatika Universitas Sebelas Maret (UNS) dengan IPK 3,72/4,00 yang berfokus pada pengembangan perangkat lunak full-stack web dan mobile. Berpengalaman membangun antarmuka menggunakan React, Next.js, React Native, dan Tailwind CSS, serta arsitektur backend dengan Node.js (Express.js), RESTful API, autentikasi JWT + RBAC, dan basis data relasional MySQL. Menangani analisis kebutuhan sistem, perancangan ERD, pengujian aplikasi (Unit, Integration, dan UAT), deployment, maintenance, hingga version control Git sebagai Full Stack Developer Intern di PT Marstech Global (sistem SIAKAD) dan PT Garapan Indonesia Sukses (platform ERP RINTISKU.ID untuk 30 pengguna aktif UMKM, didanai program SEMESTA UNS). Sebagai proyek Tugas Akhir, merancang GrowSafe, sistem IoT dan AI untuk prediksi risiko black mold serta potensi panen jamur (ESP32, FastAPI, YOLOv11s, R² 0,9765) dengan aplikasi mobile React Native. Terbiasa berkolaborasi lintas tim melalui proyek magang dan Himpunan Mahasiswa PSDKU UNS."
                    : "Cum Laude Diploma 3 Informatics Engineering graduate from Universitas Sebelas Maret (UNS) with a 3.72/4.00 GPA focused on full-stack web and mobile development. Experienced in building interfaces with React, Next.js, React Native, and Tailwind CSS, alongside backend architectures using Node.js (Express.js), RESTful APIs, JWT + RBAC authentication, and MySQL relational databases. Handled requirements analysis, ERD design, application testing (Unit, Integration, and UAT), deployment, maintenance, and Git version control as a Full Stack Developer Intern at PT Marstech Global (SIAKAD platform) and PT Garapan Indonesia Sukses (RINTISKU.ID SME ERP serving 30 active SMEs, funded by SEMESTA UNS). For the Diploma final project, built GrowSafe, an IoT and AI system for black mold risk and mushroom yield prediction (ESP32, FastAPI, YOLOv11s, 0.9765 R²) with a React Native mobile app. Accustomed to cross-team collaboration through software internships and Himpunan Mahasiswa PSDKU UNS."}
                </p>
              </section>

              {/* Experience */}
              <section>
                <h3 className="ats-section-title text-[14px] print:text-[10.5pt] font-bold uppercase tracking-[0.04em] border-b border-sheetink pb-0.5 mb-2 text-sheetink">
                  {isId ? "PENGALAMAN KERJA & MAGANG" : "WORK & INTERNSHIP EXPERIENCE"}
                </h3>
                <div className="space-y-3 print:space-y-2">
                  <div className="ats-entry">
                    <div className="flex flex-wrap justify-between gap-x-4 font-bold text-sheetink">
                      <span>Full Stack Developer Intern | PT Garapan Indonesia Sukses</span>
                      <span className="text-sheetmuted font-semibold">Feb 2026 - Mar 2026</span>
                    </div>
                    <p className="text-[13.5px] print:text-[9.5pt] italic text-sheetmuted">
                      {isId ? "Madiun, Jawa Timur | Proyek: Platform ERP Rintisku.id" : "Madiun, East Java | Project: Rintisku.id ERP Platform"}
                    </p>
                    <ul className="list-disc pl-5 mt-1 space-y-0.5 text-justify">
                      <li>
                        {isId
                          ? "Mengembangkan platform ERP berbasis web terintegrasi (Next.js, Express.js, MySQL) yang mengotomatisasi pencatatan operasional, batch produksi, stok gudang, SDM, dan keuangan untuk 30 pengguna aktif UMKM."
                          : "Built an integrated web ERP platform (Next.js, Express.js, MySQL) automating daily operations, production batches, inventory, HR, and finance for 30 active SME users."}
                      </li>
                      <li>
                        {isId
                          ? "Membangun autentikasi JWT dengan blacklist token serta 5-role RBAC (SUPERADMIN, HR, PRODUKSI, GUDANG, KEUANGAN), alur penugasan batch anti-duplikasi, dan presensi karyawan berbasis Geofencing API."
                          : "Implemented JWT authentication with token blacklisting, 5-role RBAC (SUPERADMIN, HR, PRODUCTION, WAREHOUSE, FINANCE), deduplicated batch assignment, and Geofencing attendance."}
                      </li>
                      <li>
                        {isId
                          ? "Mengimplementasikan logbook kerja harian dengan persetujuan berjenjang HR, fungsi sinkronisasi progres otomatis (recalculateBatchProgress), optimasi query bulk JOIN (dailyMap), kalkulasi skor kinerja 0-100, dan ekspor Excel."
                          : "Engineered daily work logbooks with multi-tier HR approval, real-time progress recalculation (recalculateBatchProgress), anti-N+1 bulk JOIN queries (dailyMap), 0-100 performance scoring, and Excel export."}
                      </li>
                    </ul>
                  </div>

                  <div className="ats-entry">
                    <div className="flex flex-wrap justify-between gap-x-4 font-bold text-sheetink">
                      <span>Full Stack Developer Intern | PT Marstech Global</span>
                      <span className="text-sheetmuted font-semibold">Sep 2025 - Dec 2025</span>
                    </div>
                    <p className="text-[13.5px] print:text-[9.5pt] italic text-sheetmuted">
                      {isId ? "Madiun, Jawa Timur | Proyek: Sistem Informasi Akademik (SIAKAD)" : "Madiun, East Java | Project: Academic Information System (SIAKAD)"}
                    </p>
                    <ul className="list-disc pl-5 mt-1 space-y-0.5 text-justify">
                      <li>
                        {isId
                          ? "Merancang skema basis data relasional (ERD ternormalisasi) serta mengembangkan aplikasi web SIAKAD terpadu mencakup 5 modul utama: Siswa, Guru, Penjadwalan anti-konflik, Absensi Digital, dan Penilaian / Rapor."
                          : "Designed normalized relational database schemas (ERD) and built an integrated SIAKAD web platform covering 5 core modules: Students, Teachers, conflict-free Scheduling, Digital Attendance, and Grading."}
                      </li>
                      <li>
                        {isId
                          ? "Membangun middleware keamanan RBAC multi-peran (Admin, Guru, Siswa, Orang Tua), menerapkan strategic indexing MySQL dan server-side pagination untuk ribuan data nilai."
                          : "Developed multi-role RBAC security middleware (Admin, Teacher, Student, Parent) with strategic MySQL indexing and server-side pagination for high-volume academic records."}
                      </li>
                      <li>
                        {isId
                          ? "Melakukan verifikasi menyeluruh melalui Unit & Integration Testing (Jest, Supertest), Black-Box Testing, serta User Acceptance Testing (UAT) langsung bersama pihak sekolah mitra."
                          : "Executed end-to-end verification using Unit & Integration Testing (Jest, Supertest), Black-Box Testing, and User Acceptance Testing (UAT) with partner schools."}
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Key Projects */}
              <section>
                <h3 className="ats-section-title text-[14px] print:text-[10.5pt] font-bold uppercase tracking-[0.04em] border-b border-sheetink pb-0.5 mb-2 text-sheetink">
                  {isId ? "PROYEK TEKNIK PILIHAN" : "KEY ENGINEERING PROJECTS"}
                </h3>
                <div className="space-y-2.5 print:space-y-1.5">
                  <div className="ats-entry">
                    <div className="flex flex-wrap justify-between gap-x-4 font-bold text-sheetink">
                      <span>Growsafe: Sistem Prediksi Risiko Black Mold &amp; Panen Jamur (IoT + AI)</span>
                      <span className="text-sheetmuted font-semibold">2026</span>
                    </div>
                    <p className="text-[13.5px] print:text-[9.5pt] italic text-sheetmuted">
                      React Native, Python (FastAPI ASGI), ESP32 + DHT22, YOLOv11s, Polynomial Regression
                    </p>
                    <ul className="list-disc pl-5 mt-0.5 space-y-0.5 text-justify">
                      <li>
                        {isId
                          ? "Menghubungkan telemetri sensor real-time ESP32 DHT22 ke backend FastAPI asinkron, pemindaian visual baglog dengan model YOLOv11s (overlap masking), dan Push Notification peringatan dini via FCM di aplikasi mobile React Native."
                          : "Integrated real-time ESP32 DHT22 sensor telemetry with an async FastAPI backend, YOLOv11s baglog disease detection (overlap masking), and FCM early-warning alerts in React Native."}
                      </li>
                      <li>
                        {isId
                          ? "Menggabungkan 5 parameter fusi dalam Regresi Linier Polinomial (Degree 2) dengan akurasi R² 0,9765 serta menghitung estimasi hasil panen berbasis Efisiensi Biologis (0,4 kg/baglog)."
                          : "Fused 5 telemetry and visual parameters into a Degree-2 Polynomial Regression model achieving 0.9765 R² accuracy alongside Biological Efficiency yield estimation (0.4 kg/baglog)."}
                      </li>
                    </ul>
                  </div>

                  <div className="ats-entry">
                    <div className="flex flex-wrap justify-between gap-x-4 font-bold text-sheetink">
                      <span>Rintisku.id: ERP UMKM &amp; Landing Page UI/UX Design System</span>
                      <span className="text-sheetmuted font-semibold">2026</span>
                    </div>
                    <p className="text-[13.5px] print:text-[9.5pt] italic text-sheetmuted">
                      Next.js, Express.js, MySQL, Figma | SEMESTA UNS Funded Startup
                    </p>
                    <ul className="list-disc pl-5 mt-0.5 space-y-0.5 text-justify">
                      <li>
                        {isId
                          ? "Merancang wireframe, design system Figma, dan prototipe interaktif landing page Rintisku.id serta memvalidasinya melalui 3 siklus iterasi dan usability testing pada 5 partisipan UMKM; lolos pendanaan SEMESTA UNS & demo day Surabaya Great Expo."
                          : "Designed wireframes, Figma design systems, and interactive prototypes for Rintisku.id, validated across 3 iteration cycles and usability testing with 5 SME participants; secured SEMESTA UNS funding."}
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Education */}
              <section>
                <h3 className="ats-section-title text-[14px] print:text-[10.5pt] font-bold uppercase tracking-[0.04em] border-b border-sheetink pb-0.5 mb-2 text-sheetink">
                  {isId ? "PENDIDIKAN" : "EDUCATION"}
                </h3>
                <div className="space-y-2 print:space-y-1.5">
                  <div className="ats-entry">
                    <div className="flex flex-wrap justify-between gap-x-4 font-bold text-sheetink">
                      <span>Universitas Sebelas Maret (UNS) | Diploma 3 Teknik Informatika</span>
                      <span className="text-sheetmuted font-semibold">2023 - 2026</span>
                    </div>
                    <p>
                      {isId
                        ? "PSDKU Madiun, Jawa Timur | IPK: 3,72 / 4,00 (Cum Laude)"
                        : "PSDKU Madiun, East Java | GPA: 3.72 / 4.00 (Cum Laude)"}
                    </p>
                    <p className="text-[13.5px] print:text-[9.5pt] text-sheetmuted text-justify">
                      {isId
                        ? "Mata kuliah relevan: Algoritma & Struktur Data, Pemrograman Web Framework (Next.js, Laravel), Basis Data Relasional, Rekayasa Perangkat Lunak, Kecerdasan Buatan."
                        : "Relevant coursework: Algorithms & Data Structures, Web Frameworks (Next.js, Laravel), Relational Databases, Software Engineering, Artificial Intelligence."}
                    </p>
                  </div>

                  <div className="ats-entry">
                    <div className="flex flex-wrap justify-between gap-x-4 font-bold text-sheetink">
                      <span>SMAN 1 Pilangkenceng | Jurusan IPS (Double Track Multimedia)</span>
                      <span className="text-sheetmuted font-semibold">2020 - 2023</span>
                    </div>
                    <p className="text-[13.5px] print:text-[9.5pt] text-sheetmuted text-justify">
                      {isId
                        ? "Kab. Madiun, Jawa Timur | Program vokasi Double Track Multimedia: pengolahan citra digital dan desain grafis."
                        : "Madiun Regency, East Java | Vocational Multimedia Double Track covering digital image processing and graphic design."}
                    </p>
                  </div>
                </div>
              </section>

              {/* Organizations */}
              <section className="ats-entry">
                <h3 className="ats-section-title text-[14px] print:text-[10.5pt] font-bold uppercase tracking-[0.04em] border-b border-sheetink pb-0.5 mb-1.5 text-sheetink">
                  {isId ? "ORGANISASI & KEPANITIAAN" : "ORGANIZATIONS & LEADERSHIP"}
                </h3>
                <ul className="list-disc pl-5 space-y-0.5 text-justify">
                  <li>
                    <span className="font-bold">Himpunan Mahasiswa (HIMA UNS PSDKU Madiun)</span> |{" "}
                    {isId
                      ? "Staf Divisi Sosial & Humas (Jan 2024 - Jan 2025): Mengelola program pengabdian masyarakat, kunjungan panti asuhan, kegiatan berbagi makanan, serta komunikasi eksternal organisasi."
                      : "Social & PR Division Staff (Jan 2024 - Jan 2025): Coordinated community outreach, orphanage visits, food-sharing initiatives, and public relations."}
                  </li>
                  <li>
                    <span className="font-bold">MYTHIC 1.0 (Madiun Youth IT Competition)</span> |{" "}
                    {isId
                      ? "Divisi Perlengkapan (Sep 2024): Inventarisasi peralatan dan koordinasi logistik antar-divisi untuk kompetisi IT tingkat nasional D3 TI UNS."
                      : "Logistics Division (Sep 2024): Managed technical equipment inventory and cross-team logistics for UNS's national IT competition."}
                  </li>
                  <li>
                    <span className="font-bold">Farewell Party 2023</span> |{" "}
                    {isId
                      ? "Divisi Perlengkapan (Des 2023): Pengelolaan perlengkapan dan persiapan teknis pelaksanaan acara."
                      : "Logistics Division (Dec 2023): Coordinated technical venue preparation and event equipment."}
                  </li>
                </ul>
              </section>

              {/* Categorized ATS Skills */}
              <section className="ats-entry">
                <h3 className="ats-section-title text-[14px] print:text-[10.5pt] font-bold uppercase tracking-[0.04em] border-b border-sheetink pb-0.5 mb-1.5 text-sheetink">
                  {isId ? "KEAHLIAN TEKNIS & KOMPETENSI" : "TECHNICAL & PROFESSIONAL SKILLS"}
                </h3>
                <ul className="space-y-0.5 text-justify">
                  <li>
                    <span className="font-bold">Frontend &amp; Mobile:</span> React, Next.js, React Native, TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS
                  </li>
                  <li>
                    <span className="font-bold">Backend &amp; Database:</span> Node.js, Express.js, Python (FastAPI), RESTful API, MySQL, ERD &amp; Query Optimization, JWT, Role-Based Access Control (RBAC), Geofencing API
                  </li>
                  <li>
                    <span className="font-bold">IoT, AI &amp; Testing:</span> ESP32, DHT22, YOLOv11s, Polynomial Linear Regression, Jest, Supertest, Unit Testing, Black-Box Testing, UAT
                  </li>
                  <li>
                    <span className="font-bold">Tools &amp; Design:</span> Git, GitHub, Figma, Draw.io, Postman, Google Workspace, Microsoft Office (Excel)
                  </li>
                  <li>
                    <span className="font-bold">Soft Skills:</span>{" "}
                    {isId
                      ? "Kerjasama Tim, Manajemen Waktu, Manajemen Proyek, Adaptasi Teknologi, Problem Solving, Critical Thinking"
                      : "Team Collaboration, Time Management, Project Management, Tech Adaptability, Problem Solving, Critical Thinking"}
                  </li>
                </ul>
              </section>

              {/* Certifications & Full BNSP Competencies */}
              <section>
                <h3 className="ats-section-title text-[14px] print:text-[10.5pt] font-bold uppercase tracking-[0.04em] border-b border-sheetink pb-0.5 mb-1.5 text-sheetink">
                  {isId ? "SERTIFIKASI & PELATIHAN PROFESI" : "CERTIFICATIONS & LICENSES"}
                </h3>
                <div className="space-y-1.5">
                  <div className="ats-entry">
                    <p className="font-bold">
                      {isId ? "Pemrogram (Programmer) | BNSP (Badan Nasional Sertifikasi Profesi)" : "Programmer | BNSP (National Professional Certification Board)"}{" "}
                      <span className="font-normal text-sheetmuted">(Apr 2026 - Apr 2029)</span>
                    </p>
                    <p className="text-[13.5px] print:text-[9.5pt] text-sheetink text-justify">
                      {isId
                        ? "9 Unit Kompetensi: Analisis spesifikasi perangkat lunak & arsitektur sistem, penulisan clean code, logika pemrograman terstruktur, OOP, integrasi pustaka pre-existing, akses basis data aman, dokumentasi kode, debugging sistematis, dan unit testing."
                        : "9 Core Competencies: Software specification analysis & architecture design, clean code authoring, structured programming logic, OOP reusability, pre-existing library integration, secure database access, code documentation, systematic debugging, and unit testing."}
                    </p>
                  </div>
                  <ul className="list-disc pl-5 space-y-0.5">
                    <li>
                      <span className="font-bold">Advanced MySQL Topics</span> | Meta via Coursera (Feb 2025) | Verify ID: KNJBVKU4V62F
                    </li>
                    <li>
                      <span className="font-bold">Database Engineer Capstone</span> | Meta via Coursera (Feb 2025) | Verify ID: Z7SPORC8NHTE
                    </li>
                    <li>
                      <span className="font-bold">The Full Stack</span> | Meta via Coursera (Feb 2025) | Verify ID: TUQI4QICYJ5R
                    </li>
                    <li>
                      <span className="font-bold">React Native</span> | Meta via Coursera (Feb 2025) | Verify ID: GOIG2WD5IMDA
                    </li>
                    <li>
                      <span className="font-bold">Generative AI for Project Managers</span> | University of Glasgow via Coursera (Feb 2025) | Verify ID: DG7D0TDW9YLL
                    </li>
                  </ul>
                </div>
              </section>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
