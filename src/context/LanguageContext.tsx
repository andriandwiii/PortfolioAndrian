import { createContext, useState, useEffect, useContext, ReactNode } from "react";
import type { Language } from "../data/portfolio";

interface LanguageContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const translations = {
  id: {
    // Intro Overlay
    introEyebrow: "SELAMAT DATANG",
    introLoading: "MEMUAT PORTOFOLIO",
    introSkip: "Lewati Intro",
    introRole: "Andrian Dwi Saputra · Software Engineer",
    introHint: "Ketuk ikon stack untuk inspeksi",

    // Masthead & Command
    statusAvailable: "Tersedia untuk kolaborasi",
    navIntro: "Profil",
    navWork: "Karya",
    navAbout: "Fitur",
    navJourney: "Kronik",
    navCredentials: "Kredensial",
    navContact: "Kontak",
    cmdTrigger: "Navigasi",
    viewResume: "Lihat CV",
    themeLight: "Mode Terang",
    themeDark: "Mode Gelap",

    // Hero
    heroCoord: "Madiun, Jawa Timur",
    heroHeadlinePre: "Merancang",
    heroHeadlineAccent: "Sistem Skalabel",
    heroHeadlineMid: "& Antarmuka",
    heroHeadlineAccent2: "Presisi.",
    heroSub:
      "Saya Andrian Dwi Saputra, Full-Stack Web, Mobile, IoT & AI Engineer yang membangun layanan backend terstruktur, basis data relasional, serta aplikasi yang nyaman digunakan.",
    heroCtaWork: "Jelajahi Karya Pilihan",
    heroCtaResume: "Buka CV Interaktif",
    portraitBrushAria: "Arahkan kursor atau ketuk untuk lensa hover potret monokrom, klik untuk mengunci",
    focusTab1: "Full-Stack Web",
    focusTab2: "IoT & Visi AI",
    focusTab3: "Mobile & UI/UX",
    focusDesc1:
      "Membangun platform ERP (Rintisku.id) & SIAKAD menggunakan Next.js, Express.js, MySQL, serta RBAC multi-peran.",
    focusDesc2:
      "Menghubungkan sensor ESP32, backend FastAPI asinkron, dan deteksi visual YOLOv11s dengan skor prediksi R² 0,9765.",
    focusDesc3:
      "Merancang aplikasi mobile React Native dan design system Figma berbasis usability testing nyata.",

    // Selected Works
    workEyebrow: "Karya Pilihan",
    workTitlePre: "Proyek yang dibangun untuk",
    workTitleAccent: "dampak terukur.",
    workAll: "Semua",
    workLiveSite: "Kunjungi Situs",
    workSource: "Repositori / Figma",
    workOpenStudy: "Baca Studi Kasus",
    workSelectHint: "Pilih proyek di daftar untuk inspeksi detail & metrik.",

    // About & Features
    aboutEyebrow: "Fitur & Kapabilitas",
    aboutTitlePre: "Mengubah kompleksitas sistem menjadi",
    aboutTitleAccent: "produk siap pakai.",
    aboutTab1: "Profil",
    aboutTab2: "Pengalaman",
    aboutTab3: "Inovasi",
    aboutTab4: "Kolaborasi",
    aboutStory1:
      "Lulusan D3 Teknik Informatika Universitas Sebelas Maret (UNS) dengan IPK 3,72/4,00 yang berfokus pada pengembangan perangkat lunak Full-Stack Web & Mobile Development menggunakan React, Next.js, React Native, Tailwind CSS, Node.js (Express.js), dan MySQL.",
    aboutStory2:
      "Berpengalaman menangani siklus pengembangan sistem secara menyeluruh mulai dari analisis kebutuhan, perancangan ERD, implementasi API, pengujian, deployment, hingga maintenance melalui magang industri di PT Marstech Global (SIAKAD) dan PT Garapan Indonesia Sukses.",
    aboutStory3:
      "Mengembangkan RINTISKU.ID, platform ERP untuk 30 pengguna aktif UMKM yang lolos pendanaan Sebelas Maret Startup Academy (SEMESTA UNS), serta merancang sistem IoT + AI GrowSafe untuk Tugas Akhir dengan integrasi ESP32, FastAPI, dan YOLOv11s.",
    aboutStory4:
      "Terbiasa berkolaborasi dalam tim pengembangan menggunakan Git, melakukan pengujian fungsional bersama mitra sekolah maupun UMKM, serta mengasah kerja sama tim melalui Himpunan Mahasiswa PSDKU UNS.",
    aboutStackTitle: "Matriks Teknologi & Keahlian",

    // Journey Chronicle
    journeyEyebrow: "Kronik Perjalanan",
    journeyTitlePre: "Magang industri, akademik,",
    journeyTitleAccent: "& kepemimpinan.",
    filterAll: "Semua Jejak",
    filterWork: "Magang Industri",
    filterEdu: "Pendidikan",
    filterOrg: "Organisasi",
    journeyDeliverables: "Kontribusi & Pencapaian Kunci",
    journeyEvidence: "Dokumentasi Visual (Klik untuk memperbesar)",

    // Credentials Vault
    credEyebrow: "Kredensial & Sertifikasi",
    credTitlePre: "Kompetensi terverifikasi",
    credTitleAccent: "& lisensi profesi.",
    credSub:
      "Sertifikasi resmi dari BNSP, Meta, University of Glasgow, dan penghargaan kerja praktek PT Marstech Global.",
    credInspect: "Inspeksi Kompetensi",
    credVerify: "Verifikasi Kredensial",
    credViewCert: "Lihat Sertifikat",

    // Contact Studio
    contactEyebrow: "Kolaborasi & Kontak",
    contactTitlePre: "Mari bangun sistem yang",
    contactTitleAccent: "tangguh bersama.",
    contactSub:
      "Terbuka untuk peluang Full-Stack Software Engineer, Mobile Developer, maupun kolaborasi proyek web, IoT, dan integrasi AI.",
    copyEmail: "Salin Email",
    emailCopied: "Alamat email disalin ke clipboard!",
    formName: "Nama Anda",
    formTopic: "Topik Kolaborasi",
    formMessage: "Ringkasan Kebutuhan / Pesan",
    formSend: "Kirim via Aplikasi Email",
    formHint: "Membuka draf email siap kirim ke andriands025@gmail.com",
    localTime: "Waktu Lokal · Madiun (WIB)",
    backToTop: "Kembali ke Atas",
    rights: "Dirancang & dibangun oleh Andrian Dwi Saputra.",

    // Case Study Reader
    caseStudyLabel: "STUDI KASUS TEKNIS",
    caseStudyBack: "Tutup Studi Kasus",
    caseStudyPrev: "Proyek Sebelumnya",
    caseStudyNext: "Proyek Berikutnya",
    caseStudyDocs: "Dokumentasi Visual",
  },
  en: {
    // Intro Overlay
    introEyebrow: "WELCOME TO MY",
    introLoading: "LOADING PORTFOLIO",
    introSkip: "Skip Intro",
    introRole: "Andrian Dwi Saputra · Software Engineer",
    introHint: "Tap stack tiles to inspect",

    // Masthead & Command
    statusAvailable: "Available for opportunities",
    navIntro: "Profile",
    navWork: "Work",
    navAbout: "Features",
    navJourney: "Journey",
    navCredentials: "Credentials",
    navContact: "Contact",
    cmdTrigger: "Quick Jump",
    viewResume: "View CV",
    themeLight: "Light Mode",
    themeDark: "Dark Mode",

    // Hero
    heroCoord: "Madiun, East Java",
    heroHeadlinePre: "Engineering",
    heroHeadlineAccent: "Scalable Systems",
    heroHeadlineMid: "& Precise",
    heroHeadlineAccent2: "Interfaces.",
    heroSub:
      "I'm Andrian Dwi Saputra, a Full-Stack Web, Mobile, IoT & AI Engineer building structured backend services, normalized databases, and refined web/mobile apps.",
    heroCtaWork: "Explore Selected Work",
    heroCtaResume: "Open Interactive CV",
    portraitBrushAria: "Hover or tap for monochrome portrait spotlight reveal, click to lock",
    focusTab1: "Full-Stack Web",
    focusTab2: "IoT & AI Vision",
    focusTab3: "Mobile & UI/UX",
    focusDesc1:
      "Built production ERP (Rintisku.id) & Academic Systems using Next.js, Express.js, MySQL, and multi-role RBAC.",
    focusDesc2:
      "Connecting ESP32 hardware telemetry, async FastAPI services, and YOLOv11s vision models achieving 0.9765 R².",
    focusDesc3:
      "Crafting React Native cross-platform interfaces and Figma design systems validated with real users.",

    // Selected Works
    workEyebrow: "Selected Work",
    workTitlePre: "Projects engineered for",
    workTitleAccent: "measurable impact.",
    workAll: "All",
    workLiveSite: "Visit Live Site",
    workSource: "Source / Figma",
    workOpenStudy: "Open Case Study",
    workSelectHint: "Select an index entry to inspect architecture & metrics.",

    // About & Features
    aboutEyebrow: "Features & Capabilities",
    aboutTitlePre: "Turning systemic complexity into",
    aboutTitleAccent: "resilient software.",
    aboutTab1: "Profile",
    aboutTab2: "Experience",
    aboutTab3: "Innovation",
    aboutTab4: "Collaboration",
    aboutStory1:
      "Cum Laude Diploma 3 Informatics Engineering graduate from Universitas Sebelas Maret (UNS) with a 3.72/4.00 GPA focused on Full-Stack Web & Mobile Development with React, Next.js, React Native, Tailwind CSS, Node.js (Express.js), and MySQL.",
    aboutStory2:
      "Experienced across the complete software lifecycle including requirements analysis, ERD design, RESTful API implementation, testing, deployment, and maintenance at PT Marstech Global (SIAKAD) and PT Garapan Indonesia Sukses.",
    aboutStory3:
      "Built RINTISKU.ID, an SME ERP serving 30 active users funded by Sebelas Maret Startup Academy (SEMESTA UNS), and engineered GrowSafe as a Diploma final project uniting Mobile, IoT ESP32, FastAPI, and YOLOv11s.",
    aboutStory4:
      "Accustomed to collaborative Git workflows, end-user acceptance testing alongside schools and SMEs, and teamwork built through Himpunan Mahasiswa PSDKU UNS.",
    aboutStackTitle: "Capabilities & Stack Matrix",

    // Journey Chronicle
    journeyEyebrow: "Career Chronicle",
    journeyTitlePre: "Industry internships, academics,",
    journeyTitleAccent: "& campus leadership.",
    filterAll: "All Entries",
    filterWork: "Internships",
    filterEdu: "Education",
    filterOrg: "Organizations",
    journeyDeliverables: "Key Deliverables & Impact",
    journeyEvidence: "Visual Evidence (Click to inspect)",

    // Credentials Vault
    credEyebrow: "Credentials Vault",
    credTitlePre: "Verified licenses",
    credTitleAccent: "& professional training.",
    credSub:
      "Official certifications from BNSP, Meta, University of Glasgow, and internship appreciation from PT Marstech Global.",
    credInspect: "Inspect Competencies",
    credVerify: "Verify Online",
    credViewCert: "View Certificate",

    // Contact Studio
    contactEyebrow: "Contact & Collaboration",
    contactTitlePre: "Let's engineer something",
    contactTitleAccent: "built to last.",
    contactSub:
      "Open to Full-Stack Software Engineer roles, Mobile Developer opportunities, and web, IoT, or AI-integrated collaborations.",
    copyEmail: "Copy Email",
    emailCopied: "Email address copied to clipboard!",
    formName: "Your Name",
    formTopic: "Collaboration Topic",
    formMessage: "Project Brief / Message",
    formSend: "Compose in Email App",
    formHint: "Opens a pre-filled draft to andriands025@gmail.com",
    localTime: "Local Time · Madiun (UTC+7)",
    backToTop: "Back to Top",
    rights: "Designed & engineered by Andrian Dwi Saputra.",

    // Case Study Reader
    caseStudyLabel: "ENGINEERING CASE STUDY",
    caseStudyBack: "Close Reader",
    caseStudyPrev: "Previous Project",
    caseStudyNext: "Next Project",
    caseStudyDocs: "Visual Evidence",
  },
};

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("id");

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "id" ? "en" : "id"));
  };

  const t = (key: string) => {
    const text = translations[language][key as keyof (typeof translations)["id"]];
    return text !== undefined ? text : key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
