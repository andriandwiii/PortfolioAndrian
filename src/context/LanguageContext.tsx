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
    // Masthead & Command
    statusAvailable: "TERSEDIA UNTUK KOLABORASI",
    navIntro: "01 · Profil",
    navWork: "02 · Karya",
    navAbout: "03 · Kapabilitas",
    navJourney: "04 · Kronik",
    navCredentials: "05 · Kredensial",
    navContact: "06 · Kontak",
    cmdTrigger: "Navigasi",
    viewResume: "Lihat CV",
    themeLight: "Mode Terang",
    themeDark: "Mode Gelap",

    // Hero
    heroCoord: "MADIUN, ID · 7.6298° S, 111.5239° E",
    heroBadge: "LULUSAN CUM LAUDE D3 TEKNIK INFORMATIKA UNS · IPK 3,72",
    heroHeadlinePre: "Merancang",
    heroHeadlineAccent: "Sistem Skalabel",
    heroHeadlineMid: "& Antarmuka",
    heroHeadlineAccent2: "Cerdas.",
    heroSub:
      "Saya Andrian Dwi Saputra, A.Md.Kom., Full-Stack, Mobile, IoT & AI Software Engineer yang membangun layanan backend terstruktur, basis data relasional, serta aplikasi web dan mobile.",
    heroCtaWork: "Jelajahi Karya Pilihan",
    heroCtaResume: "Buka CV Interaktif",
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
    workEyebrow: "02 // ARSIP KARYA PILIHAN",
    workTitlePre: "Proyek yang dibangun untuk",
    workTitleAccent: "dampak terukur.",
    workAll: "Semua",
    workLiveSite: "Kunjungi Situs",
    workSource: "Repositori / Figma",
    workOpenStudy: "Baca Studi Kasus",
    workSelectHint: "Pilih proyek di daftar untuk inspeksi detail & metrik.",

    // About & Engineering Bento
    aboutEyebrow: "03 // DOSSIER & KAPABILITAS",
    aboutTitlePre: "Mengubah kompleksitas sistem menjadi",
    aboutTitleAccent: "produk siap pakai.",
    aboutTab1: "01 · Profil",
    aboutTab2: "02 · Pengalaman",
    aboutTab3: "03 · Inovasi",
    aboutTab4: "04 · Kolaborasi",
    aboutStory1:
      "Lulusan D3 Teknik Informatika Universitas Sebelas Maret (UNS) dengan IPK 3,72/4,00 yang berfokus pada pengembangan perangkat lunak (Fullstack Web & Mobile Development). Memiliki keahlian dalam membangun aplikasi menggunakan React Native, Next.js, dan Tailwind CSS, serta merancang arsitektur backend dan basis data relasional dengan Node.js (Express.js) dan MySQL.",
    aboutStory2:
      "Berpengalaman menangani siklus pengembangan sistem secara menyeluruh mulai dari perancangan, pengembangan, deployment, hingga maintenance melalui peran sebagai Fullstack Developer Intern di PT Garapan Indonesia Sukses serta PT Marstech Global dalam membangun sistem informasi akademik (SIAKAD) sekolah.",
    aboutStory3:
      "Selain pengalaman industri, saya aktif mengembangkan RINTISKU.ID, platform ERP untuk UMKM yang lolos pendanaan Sebelas Maret Startup Academy (SEMESTA UNS). Saya juga berpengalaman merancang sistem terintegrasi melalui proyek akhir 'Growsafe', yang menggabungkan Mobile App, IoT, dan AI (YOLO) untuk menciptakan solusi inovatif dan aplikatif.",
    aboutStory4:
      "Terbiasa bekerja dalam lingkungan tim yang kolaboratif dengan pengelolaan version control menggunakan Git, adaptif terhadap teknologi baru, serta berorientasi pada penyediaan solusi digital yang efisien dan terukur bagi kebutuhan perusahaan.",
    aboutStackTitle: "Matriks Teknologi & Keahlian",

    // Journey Chronicle
    journeyEyebrow: "04 // KRONIK PERJALANAN",
    journeyTitlePre: "Magang industri, akademik,",
    journeyTitleAccent: "& kepemimpinan.",
    filterAll: "Semua Jejak",
    filterWork: "Magang Industri",
    filterEdu: "Pendidikan",
    filterOrg: "Organisasi",
    journeyDeliverables: "Kontribusi & Pencapaian Kunci",
    journeyEvidence: "Dokumentasi Visual (Klik untuk memperbesar)",

    // Credentials Vault
    credEyebrow: "05 // BRANKAS KREDENSIAL",
    credTitlePre: "Sertifikasi terverifikasi",
    credTitleAccent: "& kompetensi profesi.",
    credSub:
      "Rekam jejak pencapaian, sertifikasi keahlian, dan pelatihan resmi dari BNSP, Meta, serta University of Glasgow yang memvalidasi kompetensi profesional.",
    credInspect: "Inspeksi Kompetensi",
    credVerify: "Verifikasi Kredensial",
    credViewCert: "Lihat Sertifikat",

    // Contact Studio
    contactEyebrow: "06 // KOLABORASI & KONTAK",
    contactTitlePre: "Mari bangun sistem yang",
    contactTitleAccent: "tangguh bersama.",
    contactSub:
      "Terbuka untuk peluang Full-Stack Software Engineer, Mobile Developer, maupun kolaborasi proyek sistem web, IoT, dan integrasi AI.",
    copyEmail: "Salin Email",
    emailCopied: "Alamat email disalin ke clipboard!",
    formName: "Nama Anda",
    formTopic: "Topik Kolaborasi",
    formMessage: "Ringkasan Kebutuhan / Pesan",
    formSend: "Kirim via Aplikasi Email",
    formHint: "Membuka draf email siap kirim ke andriands025@gmail.com",
    localTime: "Waktu Lokal · Madiun (WIB)",
    backToTop: "Kembali ke Atas",
    rights: "Dirancang & dibangun dari nol.",

    // Case Study Reader
    caseStudyLabel: "STUDI KASUS TEKNIS",
    caseStudyBack: "Tutup Studi Kasus",
    caseStudyPrev: "Proyek Sebelumnya",
    caseStudyNext: "Proyek Berikutnya",
    caseStudyDocs: "05 · Dokumentasi Visual",
  },
  en: {
    // Masthead & Command
    statusAvailable: "AVAILABLE FOR OPPORTUNITIES",
    navIntro: "01 · Intro",
    navWork: "02 · Work",
    navAbout: "03 · Capabilities",
    navJourney: "04 · Chronicle",
    navCredentials: "05 · Credentials",
    navContact: "06 · Contact",
    cmdTrigger: "Quick Jump",
    viewResume: "View CV",
    themeLight: "Light Mode",
    themeDark: "Dark Mode",

    // Hero
    heroCoord: "MADIUN, ID · 7.6298° S, 111.5239° E",
    heroBadge: "CUM LAUDE INFORMATICS GRADUATE UNS · 3.72 GPA",
    heroHeadlinePre: "Engineering",
    heroHeadlineAccent: "Scalable Systems",
    heroHeadlineMid: "& Intelligent",
    heroHeadlineAccent2: "Interfaces.",
    heroSub:
      "I'm Andrian Dwi Saputra, A.Md.Kom., a Full-Stack, Mobile, IoT & AI Software Engineer building reliable backend APIs, normalized databases, and web/mobile applications.",
    heroCtaWork: "Explore Selected Work",
    heroCtaResume: "Open Interactive CV",
    focusTab1: "Full-Stack Web",
    focusTab2: "IoT & AI Vision",
    focusTab3: "Mobile & UI/UX",
    focusDesc1:
      "Built production-grade ERP (Rintisku.id) & Academic Information Systems with Next.js, Express.js, MySQL, and multi-role RBAC.",
    focusDesc2:
      "Bridging ESP32 hardware sensors, async FastAPI services, and YOLOv11s vision models achieving 0.9765 R² accuracy.",
    focusDesc3:
      "Crafting React Native cross-platform apps and Figma design systems validated directly with real users.",

    // Selected Works
    workEyebrow: "02 // SELECTED ARCHIVE",
    workTitlePre: "Projects engineered for",
    workTitleAccent: "measurable impact.",
    workAll: "All",
    workLiveSite: "Visit Live Site",
    workSource: "Source / Figma",
    workOpenStudy: "Open Case Study",
    workSelectHint: "Select an index entry to inspect architecture & metrics.",

    // About & Engineering Bento
    aboutEyebrow: "03 // ENGINEERING DOSSIER",
    aboutTitlePre: "Turning systemic complexity into",
    aboutTitleAccent: "resilient software.",
    aboutTab1: "01 · Profile",
    aboutTab2: "02 · Experience",
    aboutTab3: "03 · Innovation",
    aboutTab4: "04 · Collaboration",
    aboutStory1:
      "An Informatics Engineering Diploma graduate from Universitas Sebelas Maret (UNS) with a 3.72/4.00 GPA, focused on software development (Fullstack Web & Mobile Development). Skilled in building applications using React Native, Next.js, and Tailwind CSS, as well as designing backend architecture and relational databases with Node.js (Express.js) and MySQL.",
    aboutStory2:
      "Experienced in handling the full system development lifecycle (from design, development, deployment, to maintenance) through roles as a Fullstack Developer Intern at PT Garapan Indonesia Sukses and PT Marstech Global, building school academic information systems (SIAKAD).",
    aboutStory3:
      "Beyond industry experience, I actively develop RINTISKU.ID, an ERP platform for SMEs that secured funding from the Sebelas Maret Startup Academy (SEMESTA UNS). I am also experienced in designing integrated systems through my final project 'Growsafe', which combines a Mobile App, IoT, and AI (YOLO) to create innovative and applicable solutions.",
    aboutStory4:
      "Accustomed to working in collaborative team environments with version control management using Git, adaptive to new technologies, and oriented toward providing efficient and measurable digital solutions for company needs.",
    aboutStackTitle: "Capabilities & Stack Matrix",

    // Journey Chronicle
    journeyEyebrow: "04 // CAREER CHRONICLE",
    journeyTitlePre: "Industry internships, education,",
    journeyTitleAccent: "& campus leadership.",
    filterAll: "All Entries",
    filterWork: "Internships",
    filterEdu: "Education",
    filterOrg: "Organizations",
    journeyDeliverables: "Key Deliverables & Impact",
    journeyEvidence: "Visual Evidence (Click to inspect)",

    // Credentials Vault
    credEyebrow: "05 // CREDENTIALS VAULT",
    credTitlePre: "Verified licenses",
    credTitleAccent: "& professional training.",
    credSub:
      "A verified track record of skill certifications and professional training from BNSP, Meta, and the University of Glasgow.",
    credInspect: "Inspect Competencies",
    credVerify: "Verify Online",
    credViewCert: "View Certificate",

    // Contact Studio
    contactEyebrow: "06 // COLLABORATION STUDIO",
    contactTitlePre: "Let's engineer something",
    contactTitleAccent: "built to last.",
    contactSub:
      "Open to Full-Stack Software Engineer roles, Mobile Developer opportunities, and web, IoT, or AI-integrated product collaborations.",
    copyEmail: "Copy Email",
    emailCopied: "Email address copied to clipboard!",
    formName: "Your Name",
    formTopic: "Collaboration Topic",
    formMessage: "Project Brief / Message",
    formSend: "Compose in Email App",
    formHint: "Opens a pre-filled draft to andriands025@gmail.com",
    localTime: "Local Time · Madiun (UTC+7)",
    backToTop: "Back to Top",
    rights: "Designed & engineered from scratch.",

    // Case Study Reader
    caseStudyLabel: "ENGINEERING CASE STUDY",
    caseStudyBack: "Close Reader",
    caseStudyPrev: "Previous Project",
    caseStudyNext: "Next Project",
    caseStudyDocs: "05 · Visual Evidence",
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
