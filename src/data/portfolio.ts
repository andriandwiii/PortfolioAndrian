// ─── Portfolio V2 Unified Data Source ──────────────────────────────────────────

export type Language = "id" | "en";

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  org: string;
  role: string;
  period: string;
  category: string;
  tagline: string;
  highlight: string;
  metrics: { label: string; value: string }[];
  tags: string[];
  hasCaseStudy: boolean;
  githubUrl?: string;
  siteUrl?: string;
  imageUrl: string;
}

export interface CaseStudyData {
  title: string;
  subtitle: string;
  sections: {
    problem: string;
    solution: string;
    challenges: string;
    testing: string;
  };
  documentation?: { image: string; caption: string }[];
}

export interface ChronicleItem {
  id: string;
  track: "work" | "education" | "organization";
  title: string;
  subtitle: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tags: string[];
  images: { src: string; caption: string }[];
}

export interface CredentialItem {
  id: string;
  issuer: string;
  issuerCode: string;
  title: string;
  period: string;
  summary: string;
  tags: string[];
  competencies: string[];
  credentialUrl?: string;
  previewImage?: string;
}

export interface StackGroup {
  id: string;
  label: { id: string; en: string };
  description: { id: string; en: string };
  items: { name: string; role: string }[];
}

// ─── Social & Contact ──────────────────────────────────────────────────────────

export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/andrian-dwi-0250a3407/",
  github: "https://github.com/andriandwiii",
  email: "andriands025@gmail.com",
  instagram: "https://www.instagram.com/",
  threads: "https://www.threads.net/",
  facebook: "https://www.facebook.com/",
};

// ─── Projects (Bilingual) ──────────────────────────────────────────────────────

export const projectsData: Record<Language, ProjectItem[]> = {
  id: [
    {
      id: "growsafe",
      code: "PRJ-01",
      title: "Growsafe",
      org: "Proyek Tugas Akhir · UNS",
      role: "IoT & Mobile Developer",
      period: "2026",
      category: "IoT & AI",
      tagline: "Pemantauan Kumbung Jamur IoT + AI YOLO",
      highlight:
        "Sistem pemantauan budidaya jamur terintegrasi IoT, backend FastAPI, dan AI YOLO untuk mendeteksi penyakit Black Mold serta memprediksi risiko panen secara otomatis.",
      metrics: [
        { label: "Skor R² Polinomial", value: "0.9765" },
        { label: "Parameter Fusi", value: "5 Fitur" },
        { label: "Efisiensi Biologis", value: "0.4 kg/log" },
      ],
      tags: ["React Native", "Python (FastAPI)", "YOLO", "ESP32", "Polynomial Regression"],
      hasCaseStudy: true,
      githubUrl: "https://github.com/andriandwiii/TA_GrowSafe.git",
      imageUrl: "/img/growsafe mockup.png",
    },
    {
      id: "rintisku",
      code: "PRJ-02",
      title: "Rintisku.id",
      org: "PT Garapan Indonesia Sukses · SEMESTA UNS",
      role: "Full-Stack Developer Intern",
      period: "2026",
      category: "Web Development",
      tagline: "Platform ERP Terintegrasi untuk UMKM",
      highlight:
        "Platform Enterprise Resource Planning (ERP) UMKM dengan Modul Persediaan dan Modul SDM & Penggajian (Presensi Geofencing) yang lolos pendanaan SEMESTA UNS.",
      metrics: [
        { label: "Pengguna Aktif", value: "30 UMKM" },
        { label: "Skema Akses", value: "5 Role RBAC" },
        { label: "Inkubasi", value: "SEMESTA UNS" },
      ],
      tags: ["Next.js", "Express.js", "MySQL", "Geofencing API", "JWT + RBAC"],
      hasCaseStudy: true,
      githubUrl: "https://github.com/andriandwiii/ERP.git",
      siteUrl: "https://rintisku.id/",
      imageUrl: "/img/rintisku1.png",
    },
    {
      id: "siakad",
      code: "PRJ-03",
      title: "Sistem Informasi Akademik",
      org: "PT Marstech Global",
      role: "Full-Stack Developer Intern",
      period: "2025",
      category: "Web Development",
      tagline: "Digitalisasi Administrasi & Kurikulum Sekolah",
      highlight:
        "Aplikasi berbasis web untuk mengelola proses akademik dan administrasi secara terintegrasi (Siswa, Guru, Jadwal, Absensi, Nilai).",
      metrics: [
        { label: "Cakupan", value: "5 Modul" },
        { label: "Arsitektur", value: "Multi-Role" },
        { label: "Verifikasi", value: "Jest & UAT" },
      ],
      tags: ["Next.js", "Express.js", "MySQL", "Geofencing API", "RBAC"],
      hasCaseStudy: true,
      githubUrl: "https://github.com/andriandwiii/SistemAkademik.git",
      imageUrl: "/img/mockup siakad.png",
    },
    {
      id: "rintisku-ui",
      code: "PRJ-04",
      title: "Rintisku.id Landing Page",
      org: "PT Garapan Indonesia Sukses",
      role: "UI/UX Designer",
      period: "2026",
      category: "UI/UX Design",
      tagline: "Sistem Desain & Prototipe Antarmuka ERP",
      highlight:
        "Merancang antarmuka (UI) dan pengalaman pengguna (UX) untuk halaman utama promosi platform ERP Rintisku.id menggunakan Figma.",
      metrics: [
        { label: "Usability Test", value: "5 Partisipan" },
        { label: "Iterasi Desain", value: "3 Siklus" },
        { label: "Alat Utama", value: "Figma" },
      ],
      tags: ["Figma", "UI/UX Design", "Wireframing", "Prototyping"],
      hasCaseStudy: true,
      githubUrl:
        "https://www.figma.com/design/Skdthski5YdEGcDofCikox/Landing-page-Rintisku?node-id=0-1&t=gyXZ7WAM61P12Mki-0",
      imageUrl: "/img/figma.png",
    },
    {
      id: "portfolio",
      code: "PRJ-05",
      title: "Personal Portfolio V2",
      org: "Personal Project",
      role: "Frontend Architect & Designer",
      period: "2026",
      category: "Web Development",
      tagline: "Arsitektur Editorial Dual-Theme & Dossier Interaktif",
      highlight:
        "Website portofolio generasi kedua dengan tema ganda (Dark Obsidian & Light Archival Paper), navigasi Command Palette (⌘K), pembaca studi kasus bertab, dan CV cetak interaktif.",
      metrics: [
        { label: "Tema Visual", value: "Dark & Light" },
        { label: "Bahasa", value: "ID / EN" },
        { label: "Navigasi Cepat", value: "⌘K Palette" },
      ],
      tags: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
      hasCaseStudy: true,
      githubUrl: "https://github.com/andriandwiii/PortfolioAndrian.git",
      imageUrl:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
    },
  ],
  en: [
    {
      id: "growsafe",
      code: "PRJ-01",
      title: "Growsafe",
      org: "Final Year Project · UNS",
      role: "IoT & Mobile Developer",
      period: "2026",
      category: "IoT & AI",
      tagline: "IoT + YOLO AI Mushroom Cultivation Monitor",
      highlight:
        "IoT and AI integrated mushroom cultivation monitoring system powered by a FastAPI backend and YOLO to automatically detect Black Mold and predict harvest risk.",
      metrics: [
        { label: "Polynomial R²", value: "0.9765" },
        { label: "Fused Features", value: "5 Params" },
        { label: "Bio-Efficiency", value: "0.4 kg/log" },
      ],
      tags: ["React Native", "Python (FastAPI)", "YOLO", "ESP32", "Polynomial Regression"],
      hasCaseStudy: true,
      githubUrl: "https://github.com/andriandwiii/TA_GrowSafe.git",
      imageUrl: "/img/growsafe mockup.png",
    },
    {
      id: "rintisku",
      code: "PRJ-02",
      title: "Rintisku.id",
      org: "PT Garapan Indonesia Sukses · SEMESTA UNS",
      role: "Full-Stack Developer Intern",
      period: "2026",
      category: "Web Development",
      tagline: "Integrated SME Enterprise Resource Planning",
      highlight:
        "SME Enterprise Resource Planning (ERP) platform with Inventory and HR & Payroll modules (Geofencing Presence) funded under the SEMESTA UNS program.",
      metrics: [
        { label: "Active SMEs", value: "30 Users" },
        { label: "Access Control", value: "5-Role RBAC" },
        { label: "Incubation", value: "SEMESTA UNS" },
      ],
      tags: ["Next.js", "Express.js", "MySQL", "Geofencing API", "JWT + RBAC"],
      hasCaseStudy: true,
      githubUrl: "https://github.com/andriandwiii/ERP.git",
      siteUrl: "https://rintisku.id/",
      imageUrl: "/img/rintisku1.png",
    },
    {
      id: "siakad",
      code: "PRJ-03",
      title: "Academic Information System",
      org: "PT Marstech Global",
      role: "Full-Stack Developer Intern",
      period: "2025",
      category: "Web Development",
      tagline: "School Administration & Curriculum Platform",
      highlight:
        "Web-based application to manage academic and administrative processes (Students, Teachers, Schedules, Attendance, Grading) in an integrated manner.",
      metrics: [
        { label: "Scope", value: "5 Modules" },
        { label: "Architecture", value: "Multi-Role" },
        { label: "Verification", value: "Jest & UAT" },
      ],
      tags: ["Next.js", "Express.js", "MySQL", "Geofencing API", "RBAC"],
      hasCaseStudy: true,
      githubUrl: "https://github.com/andriandwiii/SistemAkademik.git",
      imageUrl: "/img/mockup siakad.png",
    },
    {
      id: "rintisku-ui",
      code: "PRJ-04",
      title: "Rintisku.id Landing Page",
      org: "PT Garapan Indonesia Sukses",
      role: "UI/UX Designer",
      period: "2026",
      category: "UI/UX Design",
      tagline: "ERP Design System & Marketing Prototype",
      highlight:
        "Designed the user interface (UI) and user experience (UX) for the promotional landing page of the Rintisku.id ERP platform using Figma.",
      metrics: [
        { label: "Usability Test", value: "5 SME Users" },
        { label: "Design Cycles", value: "3 Iterations" },
        { label: "Primary Tool", value: "Figma" },
      ],
      tags: ["Figma", "UI/UX Design", "Wireframing", "Prototyping"],
      hasCaseStudy: true,
      githubUrl:
        "https://www.figma.com/design/Skdthski5YdEGcDofCikox/Landing-page-Rintisku?node-id=0-1&t=gyXZ7WAM61P12Mki-0",
      imageUrl: "/img/figma.png",
    },
    {
      id: "portfolio",
      code: "PRJ-05",
      title: "Personal Portfolio V2",
      org: "Personal Project",
      role: "Frontend Architect & Designer",
      period: "2026",
      category: "Web Development",
      tagline: "Dual-Theme Editorial Architecture & Dossier System",
      highlight:
        "Second-generation portfolio built around Dark Obsidian & Light Archival Paper themes, featuring instant ⌘K command navigation, split-stage showcase, drawer reader, and printable CV.",
      metrics: [
        { label: "Visual Modes", value: "Dark & Light" },
        { label: "Localization", value: "ID / EN" },
        { label: "Quick Jump", value: "⌘K Palette" },
      ],
      tags: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
      hasCaseStudy: true,
      githubUrl: "https://github.com/andriandwiii/PortfolioAndrian.git",
      imageUrl:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
    },
  ],
};

// ─── Case Studies (Bilingual) ──────────────────────────────────────────────────

export const caseStudies: Record<Language, Record<string, CaseStudyData>> = {
  id: {
    growsafe: {
      title: "Growsafe — Sistem Prediksi Risiko Black Mold & Potensi Panen Jamur Berbasis IoT dan AI",
      subtitle: "Fusi Data Sensor IoT ESP32, Backend FastAPI, & Computer Vision YOLOv11s",
      sections: {
        problem: `Sektor budidaya jamur tiram merupakan komoditas agribisnis yang menjanjikan, namun rentan terhadap serangan patogen. Kerugian terbesar sering disebabkan oleh **Black Mold (Mucor spp.)**, yang muncul akibat kondisi lingkungan yang tidak ideal—terutama suhu ruangan yang terlalu tinggi dan kelembaban yang berlebihan.

Suhu optimal untuk pertumbuhan jamur berada pada rentang **22°C - 28°C** dengan kelembaban optimal **80% - 90%**. Penyakit ini tidak hanya merusak media tanam (baglog), tetapi juga secara signifikan menurunkan potensi kuantitas dan kualitas hasil panen.

Secara tradisional, petani mengandalkan pengawasan visual dan manual terhadap kondisi lingkungan dan gejala penyakit. Pendekatan ini rentan terhadap **human error** dan seringkali terlambat dalam mendeteksi kontaminasi, menyebabkan penyakit menyebar dengan cepat. Penanganan yang bersifat **reaktif, bukan preventif**, pada akhirnya menyebabkan kerugian finansial yang besar.`,

        solution: `Sistem ini mengintegrasikan tiga pilar teknologi utama ke dalam satu ekosistem yang utuh:

**1. Hardware IoT (ESP32 + DHT22)**
Sensor presisi tinggi DHT22 yang terhubung ke mikrokontroler ESP32 membaca data suhu dan kelembapan secara real-time dari dalam kumbung jamur. Data dikirimkan secara berkala ke server backend untuk dianalisis.

**2. Backend AI & API Service (Python FastAPI)**
Server backend dibangun menggunakan framework **FastAPI** berkinerja tinggi sebagai pusat orkestrasi data, manajemen RESTful API, dan inferensi AI:
• **RESTful API Asinkron:** Menyediakan endpoint API berkecepatan tinggi berbasis asynchronous (ASGI) untuk menerima data telemetri dari mikrokontroler ESP32, melayani permintaan data aplikasi mobile, dan mengelola alur autentikasi.
• **Deteksi Visual YOLO (YOLOv11s):** Memproses gambar hasil pemindaian kamera langsung dari aplikasi mobile untuk mendeteksi persentase luasan area gejala black mold pada baglog secara instan.
• **Prediksi Risiko — Regresi Linier Polinomial:** Meleburkan data sensor IoT (suhu, kelembapan) dengan hasil deteksi visual YOLO untuk menghasilkan prediksi risiko black mold (0%-100%) berbasis 5 parameter: suhu, kelembapan, fase pertumbuhan, durasi stres lingkungan, dan persentase area terinfeksi.
• **Estimasi Potensi Panen:** Menggunakan metode Efisiensi Biologis dengan konstanta produktivitas 0,4 kg/baglog yang tervalidasi mitra petani, direduksi proporsional berdasarkan prinsip Yield Loss dari output model prediksi.

**3. Frontend Mobile (React Native)**
Antarmuka mobile interaktif sebagai dashboard pemantauan real-time, fitur pemindaian kamera langsung (live scan YOLO), grafik sensor, dan Sistem Peringatan Dini melalui Push Notification (FCM).`,

        challenges: `**Tantangan 1: Fusi Data Multi-Sumber (Data Fusion)**
Menggabungkan data sensor IoT real-time dengan hasil ekstraksi Computer Vision menjadi input tunggal untuk model prediksi merupakan tantangan arsitektur yang kompleks. Solusi: Merancang pipeline data asinkron di FastAPI yang mengorkestrasikan aliran data dari ESP32 dan hasil inferensi YOLO ke dalam satu vektor fitur sebelum diumpankan ke model Regresi Polinomial.

**Tantangan 2: Pola Biologis Non-Linier**
Penyebaran black mold pada jamur bersifat eksponensial dan non-linier—tidak bisa dimodelkan dengan regresi linier sederhana. Solusi: Menggunakan **Polynomial Features (Degree 2)** pada Regresi Linier agar model dapat membaca interaksi kuadratik antar fitur, meningkatkan R² Score menjadi **0.9765**.

**Tantangan 3: Deteksi Visual pada Objek Organik**
Baglog jamur memiliki variasi warna, tekstur, dan bentuk yang tinggi, membuat deteksi black mold menjadi challenging. Solusi: Melatih model YOLOv11s dengan dataset custom menggunakan teknik **overlap masking** untuk filtrasi area infeksi, dan augmentasi data untuk meningkatkan generalisasi.

**Tantangan 4: Latensi Pemindaian Real-Time di Mobile**
Memproses gambar dari kamera mobile dan mengirimkannya ke server AI tanpa delay yang mengganggu UX. Solusi: Mengoptimalkan payload gambar dengan kompresi JPEG sebelum dikirim, dan mengimplementasikan loading state yang informatif di sisi frontend.`,

        testing: `**Fase 1 — Pengujian Fungsionalitas (Black Box Testing)**
Menguji kelancaran aliran data dari sensor IoT, pemrosesan endpoint REST API di backend FastAPI, hingga tampilan di aplikasi mobile. Semua fitur utama (monitoring real-time, scan kamera, prediksi risiko, estimasi panen, push notification) diverifikasi berfungsi sesuai spesifikasi.

**Fase 2 — Evaluasi Model Computer Vision (YOLO)**
Mengukur akurasi model YOLOv11s dalam mendeteksi area infeksi black mold menggunakan metrik standar:
• **Precision:** Ketepatan deteksi positif
• **Recall:** Kemampuan menangkap seluruh objek target
• **mAP (Mean Average Precision):** Rata-rata akurasi deteksi keseluruhan

**Fase 3 — Evaluasi Model Machine Learning (Regresi Polinomial)**
Memvalidasi akurasi prediksi risiko dan estimasi panen menggunakan metrik evaluasi standar:
• **MAE (Mean Absolute Error):** Rata-rata simpangan absolut prediksi
• **RMSE (Root Mean Square Error):** Akar kuadrat rata-rata kuadrat error
• **R² Score: 0.9765** — Model mampu menjelaskan 97.65% variansi data

**Fase 4 — Pengujian Integrasi & Simulasi**
Memverifikasi logika estimasi potensi panen berbasis Efisiensi Biologis, komunikasi dua arah backend↔mobile, dan ketepatan pemicu Push Notification peringatan dini.`,
      },
      documentation: [
        { image: "/img/growsafe mockup.png", caption: "Mockup Aplikasi Mobile GrowSafe — Dashboard & Login Screen" },
        { image: "/img/POSTER growsafe.jpg", caption: "Poster Penelitian Tugas Akhir — Arsitektur Sistem & Hasil Evaluasi" },
      ],
    },

    rintisku: {
      title: "Rintisku.id — Digitalisasi Pencatatan UMKM",
      subtitle: "Produksi Batch, Manajemen SDM Geofencing, dan Inkubasi SEMESTA UNS",
      sections: {
        problem: `UMKM di Kabupaten Madiun menghadapi kendala dalam mengelola data operasional yang masih terpisah-pisah antar divisi (Gudang, Produksi, SDM, dan Penjualan). Catatan stok, produksi, dan laporan penjualan sering kali tidak akurat. Selain itu, verifikasi kinerja harian karyawan sering kali tidak terdokumentasi secara objektif, dan terdapat hambatan dalam perhitungan Harga Pokok Penjualan (HPP) secara akurat.`,

        solution: `Saya mengembangkan platform Enterprise Resource Planning (ERP) berbasis web terintegrasi dengan fitur utama:

**Manajemen Pengguna & Autentikasi**
Sistem login aman dengan implementasi JWT, *blacklist token*, serta *Role-Based Access Control* (SUPERADMIN, HR, PRODUKSI, GUDANG, KEUANGAN).

**Sistem Penugasan Produksi (Batch Management)**
Sistem pelacakan produksi yang mengatur penugasan personel ke dalam siklus (batch) produksi yang tepat, mencegah duplikasi penugasan, serta otomatisasi sinkronisasi progres output.

**Logbook Pekerjaan Terintegrasi**
Fitur pelaporan harian (jam kerja, jumlah output, unggah foto bukti) yang terintegrasi dengan alur validasi berjenjang (Approve/Reject/Revisi) oleh departemen HR.

**Rekapitulasi Kinerja & Analisis**
Algoritma kalkulasi skor otomatis (skala 0-100) berdasarkan metrik kehadiran dan pencapaian produksi, lengkap dengan visualisasi dashboard reaktif dan fitur Export ke format Excel.`,

        challenges: `**Tantangan 1: Integritas & Relasi Data Operasional**
Mencegah duplikasi data penugasan dan memastikan integritas data. Solusi: Menggabungkan data pengguna dengan identitas operasional melalui relasi alamat email, dan menyematkan \`karyawan_id\` secara langsung ke dalam *payload* JWT.

**Tantangan 2: Performa N+1 Query pada Rekapitulasi**
Menyajikan laporan performa dari ribuan data mentah logbook dan presensi. Solusi: Menerapkan strategi *bulk query*, penggabungan tabel (JOIN) yang efisien, dan algoritma pemetaan harian (\`dailyMap\`) untuk menghindari beban komputasi berlebih di sisi server.

**Tantangan 3: Mencegah Human Error dalam Produksi**
Sinkronisasi progres produksi sering meleset jika diinput manual. Solusi: Membangun fungsi \`recalculateBatchProgress\` yang secara real-time menghitung ulang output hanya dari logbook yang berstatus "Approved", lalu otomatis mengubah status batch menjadi "Completed".`,

        testing: `**Fase 1 — Pengujian Fungsional (Black-box Testing)**
Melakukan simulasi alur penugasan karyawan pada setiap batch produksi dan pengisian logbook harian untuk memastikan validitas sinkronisasi data serta keamanan hak akses sesuai peran masing-masing pengguna.

**Fase 2 — Validasi Bisnis & Inkubasi (SEMESTA UNS)**
Terpilih sebagai salah satu tim yang lolos pendanaan dalam program Sebelas Maret Startup Academy (SEMESTA UNS). Selama program, kami mendapat mentoring rutin dari ahli bisnis dan teknologi, serta berkesempatan demo day di Surabaya Great Expo untuk pitching langsung di hadapan para expert dan calon investor. Proses pitching memberikan masukan berharga terkait validasi model bisnis dan arah pengembangan produk. Saat ini, RINTISKU.ID telah digunakan oleh 30 pengguna aktif dari kalangan UMKM. Program ini sangat mengasah kemampuan validasi bisnis, pengembangan produk berbasis kebutuhan pengguna nyata, serta komunikasi persuasif di hadapan audiens profesional.`,
      },
      documentation: [
        { image: "/img/rintisku1.png", caption: "Mockup Rintisku" },
        { image: "/img/rintisku2.png", caption: "Landing Page Rintisku" },
        { image: "/img/rintisku3 login screen.png", caption: "Halaman Login Rintisku" },
        { image: "/img/Dokumentasi.jpeg", caption: "Kegiatan Diskusi dan Validasi Produk Rintisku.id bersama Tim/Mentor" },
      ],
    },

    siakad: {
      title: "Sistem Informasi Akademik — Digitalisasi Administrasi Sekolah",
      subtitle: "Manajemen Kurikulum, Jadwal Terpadu, Presensi Digital & Rapor",
      sections: {
        problem: `Banyak sekolah masih mengelola data akademik secara manual menggunakan spreadsheet atau bahkan buku catatan. Proses pencatatan siswa, penjadwalan, absensi, dan penilaian yang tersebar di berbagai file menyebabkan inkonsistensi data dan memperlambat proses administrasi.

Guru menghabiskan waktu berlebih untuk input nilai dan rekap absensi, sementara pihak sekolah kesulitan mendapatkan laporan akademik yang akurat dan real-time. Orang tua juga tidak memiliki akses untuk memantau perkembangan anak mereka secara langsung.`,

        solution: `Saya membangun Sistem Informasi Akademik berbasis web yang mengintegrasikan seluruh proses administrasi sekolah:

**Manajemen Data Siswa & Guru**
Dashboard terpusat untuk mengelola data master siswa, guru, dan kelas dengan fitur pencarian dan filter canggih.

**Penjadwalan Otomatis**
Sistem penjadwalan mata pelajaran yang meminimalkan konflik waktu dan ruangan, dengan visualisasi timetable yang intuitif.

**Absensi Digital**
Pencatatan kehadiran siswa dan guru secara digital dengan laporan otomatis per hari, minggu, dan bulan.

**Sistem Penilaian Terintegrasi**
Input nilai tugas, UTS, UAS dengan kalkulasi otomatis dan pembuatan rapor digital yang bisa diakses oleh orang tua.`,

        challenges: `**Tantangan 1: Skema Relasi Data Kompleks**
Mendesain database yang mampu merelasikan siswa, guru, kelas, jadwal, absensi, dan nilai tanpa redundansi. Solusi: Merancang ERD (Entity Relationship Diagram) yang ternormalisasi dengan relationship mapping yang ketat.

**Tantangan 2: Role-Based Access Control (RBAC)**
Setiap pengguna (Admin, Guru, Siswa, Orang Tua) memiliki hak akses yang berbeda. Solusi: Implementasi middleware RBAC di Express.js dengan JWT token yang menyimpan informasi role dan permissions.

**Tantangan 3: Performa Query pada Data Besar**
Sekolah dengan ratusan siswa dan ribuan record nilai membutuhkan query yang efisien. Solusi: Implementasi indexing strategis pada kolom yang sering diquery, pagination server-side, dan caching layer.`,

        testing: `**Fase 1 — Unit Testing & Integration Testing**
Pengujian endpoint API menggunakan Jest dan Supertest, memastikan setiap modul (CRUD siswa, penjadwalan, absensi, penilaian) berfungsi secara independen dan terintegrasi.

**Fase 2 — Black Box Testing**
Pengujian fungsionalitas sistem secara menyeluruh mencakup alur kerja dari pendaftaran siswa hingga pencetakan rapor, memastikan semua fitur berjalan sesuai spesifikasi kebutuhan.

**Fase 3 — User Acceptance Testing (UAT)**
Demonstrasi sistem kepada pihak sekolah mitra untuk mendapatkan umpan balik langsung dari end-user (admin sekolah, guru, dan siswa).`,
      },
      documentation: [
        { image: "/img/mockup siakad.png", caption: "Mockup Sistem Informasi Akademik" },
        { image: "/img/siakadd.png", caption: "Dashboard Kurikulum Sistem Informasi Akademik" },
        { image: "/img/siakad.png", caption: "Halaman Login SIAKAD" },
      ],
    },

    "rintisku-ui": {
      title: "Rintisku.id Landing Page — Desain Antarmuka ERP",
      subtitle: "User Research UMKM, Design System Figma & Prototyping Interaktif",
      sections: {
        problem: `Platform ERP Rintisku.id membutuhkan halaman utama (landing page) yang mampu mengkomunikasikan value proposition produk secara efektif kepada target audiens UMKM. Tanpa landing page yang menarik dan informatif, calon pengguna sulit memahami manfaat platform dan enggan untuk mendaftar.

Tantangan utamanya adalah bagaimana menyajikan fitur-fitur ERP yang kompleks dalam bahasa visual yang sederhana dan mudah dipahami oleh pelaku UMKM yang umumnya belum familiar dengan teknologi digital.`,

        solution: `Saya merancang UI/UX landing page menggunakan Figma dengan pendekatan user-centered design:

**Riset & Wireframing**
Melakukan analisis kompetitor dan user persona UMKM, kemudian merancang wireframe low-fidelity untuk memvalidasi alur informasi sebelum masuk ke desain visual.

**Visual Design System**
Membangun design system yang konsisten meliputi tipografi, color palette, spacing, dan komponen UI yang reusable—memastikan brand identity Rintisku.id terjaga di seluruh halaman.

**Storytelling Visual**
Menyusun hierarki konten yang mengarahkan pengunjung dari hero section yang eye-catching, fitur highlight dengan ilustrasi, testimonial, hingga CTA (Call to Action) yang persuasif.

**Prototyping Interaktif**
Membuat prototype high-fidelity dengan micro-interactions dan transisi halaman untuk mensimulasikan pengalaman pengguna sebelum implementasi.`,

        challenges: `**Tantangan 1: Menyederhanakan Kompleksitas ERP**
Fitur ERP seperti manajemen inventaris dan penggajian secara inheren kompleks. Solusi: Menggunakan pendekatan "show, don't tell" dengan ilustrasi visual dan screenshot produk yang dipoles, sehingga pengunjung bisa langsung membayangkan pengalaman menggunakan platform.

**Tantangan 2: Aksesibilitas untuk Audiens Non-Teknis**
Target audiens UMKM memiliki tingkat literasi digital yang bervariasi. Solusi: Menggunakan bahasa visual yang universal, ikon yang intuitif, dan CTA yang jelas dengan teks aksi langsung seperti "Mulai Gratis" alih-alih jargon teknis.

**Tantangan 3: Konsistensi dengan Platform Utama**
Landing page harus terasa seamless dengan dashboard ERP tanpa mengorbankan daya tarik promosi. Solusi: Mengekstrak komponen design system dari dashboard utama dan mengadaptasinya untuk konteks marketing.`,

        testing: `**Fase 1 — Usability Testing**
Melakukan usability testing dengan 5 partisipan dari segmen UMKM, menggunakan metode think-aloud untuk mengidentifikasi pain points navigasi dan pemahaman konten.

**Fase 2 — Design Review dengan Stakeholder**
Presentasi desain kepada tim development dan product manager untuk memvalidasi feasibility teknis dan kesesuaian dengan roadmap produk.

**Fase 3 — Iterasi Berdasarkan Feedback**
Melakukan 3 iterasi desain berdasarkan umpan balik, termasuk penyesuaian hierarki CTA, penambahan section FAQ, dan penyempurnaan responsive layout untuk mobile.`,
      },
      documentation: [
        { image: "/img/figma.png", caption: "Proses Wireframing & UI Design di Figma" },
      ],
    },

    portfolio: {
      title: "Personal Portfolio V2 — Arsitektur Editorial & Dual-Theme System",
      subtitle: "Rancang Ulang Total UI/UX dengan Swiss Grid, Command Palette & Mode Terang/Gelap",
      sections: {
        problem: `Portofolio generasi pertama memiliki beberapa keterbatasan UX seperti scroll-locking pada hero yang memperlambat akses konten, pola akordeon berulang di banyak bagian, dan interaksi proyek yang bergantung pada hover desktop.

Untuk portofolio generasi kedua ini, tujuannya adalah merombak 100% seluruh sistem visual, navigasi, struktur informasi, dan pola interaksi agar terasa lebih cepat, matang, berkarakter editorial, dan ramah di perangkat sentuh maupun desktop.`,

        solution: `Seluruh arsitektur UI/UX dibangun ulang dari nol dengan pendekatan **Obsidian & Archival Paper**:

**1. Sistem Tema Ganda (Mode Gelap & Mode Terang)**
Menggunakan CSS variables RGB dinamis pada \`tailwind.config.js\` dan \`ThemeContext\` sehingga pengunjung dapat beralih mulus antara *Obsidian Dark* (\`#0B0C0E\`) dan *Daylight Archival Paper* (\`#F3EFE7\`) dengan persistensi \`localStorage\`.

**2. Navigasi Tanpa Hambatan & Command Palette (⌘K)**
Menggantikan hero pengunci scroll dengan tata letak Swiss Split-Hero yang langsung responsif, ditemani Masthead persisten dengan indikator scroll real-time dan Command Palette cepat (\`Ctrl+K\` / \`⌘K\`).

**3. Panggung Proyek Terpisah (Split-Stage Showcase)**
Menghilangkan kartu tersembunyi berbasis hover. Pengunjung dapat memfilter kategori dan menelusuri pratinjau visual, metrik utama, tautan sumber, serta tombol studi kasus secara langsung di semua perangkat.

**4. Kronik Perjalanan & Brankas Kredensial**
Menyatukan Pengalaman Magang, Pendidikan, dan Organisasi ke dalam tampilan Master-Detail Chronicle dengan galeri lightbox, serta mengubah daftar sertifikat menjadi kisi kredensial terverifikasi yang dapat diperiksa detailnya.`,

        challenges: `**Tantangan 1: Konsistensi Kontras pada Dual-Theme**
Memastikan warna aksen dan seksi kontras tetap tajam pada latar gelap maupun terang. Solusi: Menggunakan pasangan token semantik (\`--c-void\`, \`--c-ivory\`, \`--c-paper\`, \`--c-contrastink\`, \`--c-volt\`) yang menyesuaikan kecerahan secara otomatis di masing-masing mode.

**Tantangan 2: Konsistensi Pengalaman Sentuh & Desktop**
Menghindari komponen yang hanya berfungsi saat hover mouse. Solusi: Mengubah panggung proyek dan kronik perjalanan menjadi sistem pilihan eksplisit (click/tap master-detail) dengan umpan balik transisi \`layoutId\` dari Framer Motion.

**Tantangan 3: Penggantian Fitur CV Statis**
Alih-alih mengandalkan tautan file PDF eksternal yang rentan gagal muat, dibangun komponen **Interactive Resume Modal** dengan dukungan \`@media print\` sehingga pengunjung dapat melihat ringkasan CV atau mencetaknya ke PDF langsung dari browser.`,

        testing: `**Fase 1 — Audit TypeScript & Dual-Theme**
Memastikan seluruh komponen baru lulus pemeriksaan tipe ketat \`tsc --noEmit\` dan \`tsc -b\` tanpa error maupun variabel tidak terpakai, serta memiliki rasio kontras yang jelas pada Mode Gelap maupun Mode Terang.

**Fase 2 — Pengujian Responsif & Aksesibilitas**
Memverifikasi navigasi keyboard (\`Escape\`, \`⌘K\` / \`Ctrl+K\`), dukungan \`prefers-reduced-motion\`, dan tata letak adaptif di layar mobile hingga ultrawide desktop.

**Fase 3 — Validasi Aset Lokal & Build Produksi**
Memeriksa bahwa seluruh gambar proyek, dokumentasi magang, poster penelitian, dan sertifikat terhubung ke aset lokal valid di \`public/img/\` dan lulus kompilasi \`vite build\`.`,
      },
      documentation: [],
    },
  },

  en: {
    growsafe: {
      title: "Growsafe — Black Mold Risk Prediction & Mushroom Harvest Potential System Based on IoT and AI",
      subtitle: "ESP32 IoT Telemetry Fusion, Async FastAPI, & YOLOv11s Vision Inference",
      sections: {
        problem: `The oyster mushroom cultivation sector is a promising agribusiness commodity, yet it is vulnerable to pathogen attacks. The greatest losses are often caused by **Black Mold (Mucor spp.)**, which emerges due to non-ideal environmental conditions—particularly excessively high room temperatures and excessive humidity.

The optimal temperature for mushroom growth ranges between **22°C - 28°C** with optimal humidity of **80% - 90%**. This disease not only damages the growing medium (baglog) but also significantly reduces the potential quantity and quality of harvest yields.

Traditionally, farmers rely on visual and manual observation of environmental conditions and disease symptoms. This approach is prone to **human error** and often detects contamination too late, causing the disease to spread rapidly. A **reactive rather than preventive** approach ultimately leads to significant financial losses.`,

        solution: `The system integrates three main technology pillars into one unified ecosystem:

**1. IoT Hardware (ESP32 + DHT22)**
High-precision DHT22 sensors connected to an ESP32 microcontroller read real-time temperature and humidity data from inside the mushroom cultivation house. Data is periodically transmitted to the backend server for analysis.

**2. AI Backend & API Service (Python FastAPI)**
The backend server was built using the high-performance **FastAPI** framework, serving as the central hub for data orchestration, asynchronous RESTful API management, and AI inference:
• **Asynchronous RESTful API:** Provides high-speed ASGI-based endpoints to ingest real-time IoT sensor telemetry from the ESP32 microcontroller, serve mobile application data requests, and manage authentication workflows.
• **YOLO Visual Detection (YOLOv11s):** Processes images from the mobile app's live camera scan to instantly detect the percentage of black mold symptom area on baglogs.
• **Risk Prediction — Polynomial Linear Regression:** Fuses IoT sensor data (temperature, humidity) with YOLO detection results to generate black mold risk predictions (0%-100%) based on 5 parameters: temperature, humidity, growth phase, environmental stress duration, and infected area percentage.
• **Harvest Potential Estimation:** Uses the Biological Efficiency method with a validated productivity constant of 0.4 kg/baglog, proportionally reduced based on Yield Loss principles from the prediction model output.

**3. Mobile Frontend (React Native)**
An interactive mobile interface serving as a real-time monitoring dashboard, live camera scanning feature (YOLO live scan), sensor graphs, and an Early Warning System through Push Notifications (FCM).`,

        challenges: `**Challenge 1: Multi-Source Data Fusion**
Combining real-time IoT sensor data with Computer Vision extraction results into a single input for the prediction model was a complex architectural challenge. Solution: Designed an asynchronous data pipeline in FastAPI that orchestrates data flow from ESP32 and YOLO inference results into a single feature vector before feeding it to the Polynomial Regression model.

**Challenge 2: Non-Linear Biological Patterns**
Black mold spread on mushrooms is exponential and non-linear—it cannot be modeled with simple linear regression. Solution: Used **Polynomial Features (Degree 2)** on Linear Regression so the model can capture quadratic interactions between features, achieving an R² Score of **0.9765**.

**Challenge 3: Visual Detection on Organic Objects**
Mushroom baglogs have high variation in color, texture, and shape, making black mold detection challenging. Solution: Trained the YOLOv11s model with a custom dataset using **overlap masking** technique for infection area filtration, and data augmentation to improve generalization.

**Challenge 4: Real-Time Scanning Latency on Mobile**
Processing images from the mobile camera and sending them to the AI server without UX-disrupting delay. Solution: Optimized image payload with JPEG compression before transmission, and implemented informative loading states on the frontend.`,

        testing: `**Phase 1 — Functional Testing (Black Box Testing)**
Tested the smooth flow of data from IoT sensors, FastAPI REST API endpoint processing, to mobile app display. All main features (real-time monitoring, camera scan, risk prediction, harvest estimation, push notification) were verified to function according to specifications.

**Phase 2 — Computer Vision Model Evaluation (YOLO)**
Measured YOLOv11s model accuracy in detecting black mold infection areas using standard metrics:
• **Precision:** Positive detection accuracy
• **Recall:** Ability to capture all target objects
• **mAP (Mean Average Precision):** Overall detection accuracy average

**Phase 3 — Machine Learning Model Evaluation (Polynomial Regression)**
Validated risk prediction and harvest estimation accuracy using standard evaluation metrics:
• **MAE (Mean Absolute Error):** Average absolute prediction deviation
• **RMSE (Root Mean Square Error):** Root of mean squared error
• **R² Score: 0.9765** — The model explains 97.65% of data variance

**Phase 4 — Integration & Simulation Testing**
Verified Biological Efficiency-based harvest potential estimation logic, two-way backend↔mobile communication, and early warning Push Notification trigger accuracy.`,
      },
      documentation: [
        { image: "/img/growsafe mockup.png", caption: "GrowSafe Mobile App Mockup — Dashboard & Login Screen" },
        { image: "/img/POSTER growsafe.jpg", caption: "Final Year Research Poster — System Architecture & Evaluation Results" },
      ],
    },

    rintisku: {
      title: "Rintisku.id — SME Digital Record-Keeping",
      subtitle: "Production Batches, Geofenced HR Management, & SEMESTA UNS Incubation",
      sections: {
        problem: `SMEs in Madiun Regency faced significant challenges managing operational data that was fragmented across divisions (Warehouse, Production, HR, and Sales). Stock records, production logs, and sales reports were frequently inaccurate. Additionally, daily employee performance verification was not documented objectively, creating bottlenecks in calculating accurate Cost of Goods Sold (COGS).`,

        solution: `I developed an integrated web-based Enterprise Resource Planning (ERP) platform with the following core features:

**Authentication & User Management**
A secure login system implementing JWT with token blacklisting and strict Role-Based Access Control (SUPERADMIN, HR, PRODUCTION, WAREHOUSE, FINANCE).

**Production Batch Management**
A tracking system that accurately assigns personnel to specific production cycles (batches), prevents duplicate assignments, and automates output progress synchronization.

**Integrated Work Logbook**
A daily reporting feature (working hours, production output, photo evidence upload) integrated with a multi-tier validation workflow (Approve/Reject/Revise) handled by the HR department.

**Performance Recapitulation & Analytics**
An automated scoring algorithm (0-100 scale) based on attendance and production metrics, complete with reactive dashboard visualizations and an Excel export feature.`,

        challenges: `**Challenge 1: Operational Data Integrity & Relations**
Preventing duplicate assignments and ensuring data integrity. Solution: Merged user account data with operational employee identities via email relations, injecting the \`karyawan_id\` directly into the JWT payload.

**Challenge 2: N+1 Query Performance Issue**
Generating performance reports from thousands of raw logbook and attendance data entries. Solution: Implemented bulk query strategies, efficient JOINs, and a daily mapping algorithm (\`dailyMap\`) to prevent excessive server-side computational load.

**Challenge 3: Mitigating Human Error in Production**
Manual production tracking is prone to calculation errors. Solution: Built a \`recalculateBatchProgress\` function that aggregates output strictly from "Approved" logbooks in real-time, subsequently auto-updating the batch status to "Completed" when targets are met.`,

        testing: `**Phase 1 — Functional Testing (Black-box Testing)**
Conducted simulation testing on the employee assignment workflow for production batches and daily logbook entries to ensure data synchronization validity and role-based access security.

**Phase 2 — Business Validation & Incubation (SEMESTA UNS)**
Selected as one of the teams that received funding in the Sebelas Maret Startup Academy (SEMESTA UNS) program. During the program, we received regular mentoring from business and technology experts, and had the opportunity to conduct a demo day at the Surabaya Great Expo, pitching the product directly to experts and potential investors. The pitching process provided valuable feedback regarding business model validation and future product development. To date, RINTISKU.ID has been used by 30 active SME users. This program significantly honed skills in business validation, user-centric product development, and persuasive communication in front of a professional audience.`,
      },
      documentation: [
        { image: "/img/rintisku1.png", caption: "Mockup Rintisku" },
        { image: "/img/rintisku2.png", caption: "Landing Page Rintisku" },
        { image: "/img/rintisku3 login screen.png", caption: "Rintisku Login Screen" },
        { image: "/img/Dokumentasi.jpeg", caption: "Rintisku.id Product Discussion and Validation Session" },
      ],
    },

    siakad: {
      title: "Academic Information System — School Administration Digitalization",
      subtitle: "Curriculum Dashboard, Conflict-Free Timetables & Integrated Grading",
      sections: {
        problem: `Many schools still manage academic data manually using spreadsheets or even notebooks. The process of student registration, scheduling, attendance, and grading scattered across various files causes data inconsistency and slows down administrative processes.

Teachers spend excessive time on grade input and attendance reports, while school administrators struggle to get accurate and real-time academic reports. Parents also lack access to monitor their children's progress directly.`,

        solution: `I built a web-based Academic Information System that integrates all school administrative processes:

**Student & Teacher Data Management**
Centralized dashboard for managing master data of students, teachers, and classes with advanced search and filter features.

**Automated Scheduling**
Course scheduling system that minimizes time and room conflicts, with an intuitive timetable visualization.

**Digital Attendance**
Digital attendance recording for students and teachers with automatic reports per day, week, and month.

**Integrated Grading System**
Assignment, midterm, and final exam grade input with automatic calculation and digital report card generation accessible by parents.`,

        challenges: `**Challenge 1: Complex Data Relationship Schema**
Designing a database capable of relating students, teachers, classes, schedules, attendance, and grades without redundancy. Solution: Designing a normalized ERD (Entity Relationship Diagram) with strict relationship mapping.

**Challenge 2: Role-Based Access Control (RBAC)**
Each user (Admin, Teacher, Student, Parent) has different access rights. Solution: Implementing RBAC middleware in Express.js with JWT tokens storing role and permission information.

**Challenge 3: Query Performance on Large Data**
Schools with hundreds of students and thousands of grade records require efficient queries. Solution: Implementing strategic indexing on frequently queried columns, server-side pagination, and caching layer.`,

        testing: `**Phase 1 — Unit Testing & Integration Testing**
Testing API endpoints using Jest and Supertest, ensuring each module (student CRUD, scheduling, attendance, grading) functions independently and in integration.

**Phase 2 — Black Box Testing**
Comprehensive system functionality testing covering the workflow from student registration to report card printing, ensuring all features work according to requirement specifications.

**Phase 3 — User Acceptance Testing (UAT)**
System demonstration to partner schools to get direct feedback from end-users (school admin, teachers, and students).`,
      },
      documentation: [
        { image: "/img/mockup siakad.png", caption: "Academic Information System Mockup" },
        { image: "/img/siakadd.png", caption: "Curriculum Dashboard - Academic Information System" },
        { image: "/img/siakad.png", caption: "SIAKAD Login Page" },
      ],
    },

    "rintisku-ui": {
      title: "Rintisku.id Landing Page — ERP Interface Design",
      subtitle: "SME User Research, Figma Design System & Interactive Prototyping",
      sections: {
        problem: `The Rintisku.id ERP platform needed a landing page capable of effectively communicating the product's value proposition to its target SME audience. Without an attractive and informative landing page, potential users struggle to understand the platform's benefits and are reluctant to sign up.

The main challenge was how to present complex ERP features in a visual language that is simple and easy to understand for SME operators who are generally unfamiliar with digital technology.`,

        solution: `I designed the landing page UI/UX using Figma with a user-centered design approach:

**Research & Wireframing**
Conducted competitor analysis and SME user persona research, then designed low-fidelity wireframes to validate information flow before proceeding to visual design.

**Visual Design System**
Built a consistent design system encompassing typography, color palette, spacing, and reusable UI components—ensuring Rintisku.id's brand identity is maintained throughout the page.

**Visual Storytelling**
Structured content hierarchy guiding visitors from an eye-catching hero section, feature highlights with illustrations, testimonials, to a persuasive CTA (Call to Action).

**Interactive Prototyping**
Created high-fidelity prototypes with micro-interactions and page transitions to simulate the user experience before implementation.`,

        challenges: `**Challenge 1: Simplifying ERP Complexity**
ERP features like inventory management and payroll are inherently complex. Solution: Using a "show, don't tell" approach with visual illustrations and polished product screenshots, so visitors can directly envision the platform experience.

**Challenge 2: Accessibility for Non-Technical Audiences**
The SME target audience has varying levels of digital literacy. Solution: Using universal visual language, intuitive icons, and clear CTAs with direct action text like "Start Free" instead of technical jargon.

**Challenge 3: Consistency with Main Platform**
The landing page must feel seamless with the ERP dashboard without sacrificing promotional appeal. Solution: Extracting design system components from the main dashboard and adapting them for a marketing context.`,

        testing: `**Phase 1 — Usability Testing**
Conducted usability testing with 5 participants from the SME segment, using the think-aloud method to identify navigation pain points and content comprehension issues.

**Phase 2 — Design Review with Stakeholders**
Presented designs to the development team and product manager to validate technical feasibility and alignment with the product roadmap.

**Phase 3 — Feedback-Based Iteration**
Performed 3 design iterations based on feedback, including CTA hierarchy adjustments, FAQ section addition, and responsive layout refinements for mobile.`,
      },
      documentation: [
        { image: "/img/figma.png", caption: "Wireframing & UI Design Process in Figma" },
      ],
    },

    portfolio: {
      title: "Personal Portfolio V2 — Editorial Architecture & Dual-Theme System",
      subtitle: "Ground-Up UI/UX Overhaul with Swiss Grid, Command Palette & Light/Dark Modes",
      sections: {
        problem: `The first-generation portfolio suffered from scroll-locking on hero entry, repeated identical accordion lists across multiple sections, and desktop-only hover card reveals that hid vital project context on mobile devices.

For this second edition, the objective was a complete 100% UI/UX overhaul—creating a faster, non-blocking, distinctly editorial engineering showcase without any carryover layout patterns.`,

        solution: `Rebuilt from the ground up around an **Obsidian & Archival Paper** design language:

**1. Dual-Theme System (Dark Obsidian & Daylight Archival Paper)**
Powered by dynamic RGB CSS variables inside \`tailwind.config.js\` and \`ThemeContext\`, allowing instant switching between *Obsidian Dark* (\`#0B0C0E\`) and *Daylight Archival Paper* (\`#F3EFE7\`) with \`localStorage\` persistence.

**2. Unblocked Navigation & Command Palette (⌘K)**
Replaces scroll-trapping animations with a viewport-fitted Swiss split hero, a persistent top utility masthead with live scroll telemetry, and keyboard-first \`Ctrl+K\` / \`⌘K\` quick jumping.

**3. Split-Stage Project Showcase**
Replaces hover-masked wipe cards with a tactile master-detail stage where visitors filter categories and immediately inspect mockups, verified metrics, source links, and deep case studies across all screen sizes.

**4. Unified Chronicle & Credentials Vault**
Consolidates work internships, education, and campus leadership into a single filterable Master-Detail Chronicle with image lightbox inspection, paired with a dedicated Credentials Vault.`,

        challenges: `**Challenge 1: Contrast Parity Across Dark & Light Themes**
Ensuring accent badges, technical metrics, and inverted contrast sections remain legible in both modes. Solution: Defining semantic RGB channel tokens (\`--c-void\`, \`--c-ivory\`, \`--c-paper\`, \`--c-contrastink\`, \`--c-volt\`) calibrated independently for Dark and Light modes.

**Challenge 2: Touch & Mobile Parity**
Eliminating hover-gated information. Solution: Moving all project details, metrics, and case study triggers into explicit click/tap selection flows with smooth \`layoutId\` state transitions.

**Challenge 3: Resilient Resume Delivery**
Avoiding fragile static PDF links by engineering an in-app **Interactive Resume Sheet** backed by \`@media print\` CSS rules for crisp browser PDF export.`,

        testing: `**Phase 1 — Strict TypeScript & Dual-Theme Verification**
Verified zero strict-mode TypeScript errors via \`tsc --noEmit\` and \`tsc -b\`, alongside balanced contrast across both Light and Dark themes.

**Phase 2 — Responsive & Keyboard Accessibility Audit**
Validated keyboard navigation (\`Escape\`, \`⌘K\` / \`Ctrl+K\`), \`prefers-reduced-motion\` compatibility, and layout parity across mobile and desktop viewports.

**Phase 3 — Local Asset Integrity & Production Bundle**
Confirmed all local project mockups, research posters, certificates, and documentation photos resolve cleanly under \`vite build\`.`,
      },
      documentation: [],
    },
  },
};

// ─── Chronicle Data: Work + Education + Organizations ──────────────────────────

export const chronicleData: Record<Language, ChronicleItem[]> = {
  id: [
    {
      id: "WRK-01",
      track: "work",
      title: "PT Garapan Indonesia Sukses",
      subtitle: "Full Stack Developer Intern",
      period: "Feb 2026 — Mar 2026",
      location: "Madiun, Jawa Timur",
      summary:
        "Bertanggung jawab mengembangkan platform ERP berbasis web (Rintisku.id) untuk mengotomatisasi pencatatan operasional harian dan pengelolaan keuangan UMKM lokal.",
      highlights: [
        "Membangun platform Enterprise Resource Planning (ERP) berbasis web terintegrasi.",
        "Merancang struktur basis data dan alur antarmuka aplikasi.",
        "Mengelola kontrol versi kode menggunakan Git dan GitHub secara kolaboratif.",
      ],
      tags: ["Next.js", "Express.js", "MySQL", "ERP", "Geofencing"],
      images: [
        { src: "/img/Dokumentasi.jpeg", caption: "Team Discussion — Validasi Fitur Rintisku.id" },
        { src: "/img/dokumentasi2.png", caption: "Workspace & Koordinasi Perancangan Sistem" },
      ],
    },
    {
      id: "WRK-02",
      track: "work",
      title: "PT Marstech Global",
      subtitle: "Full Stack Developer Intern",
      period: "Sep 2025 — Dec 2025",
      location: "Madiun, Jawa Timur",
      summary:
        "Membangun dan merancang Sistem Informasi Akademik (SIAKAD) menggunakan teknologi web modern untuk meningkatkan efisiensi administrasi akademik.",
      highlights: [
        "Mengembangkan arsitektur dan antarmuka Sistem Informasi Akademik.",
        "Merancang sistem backend dan integrasi basis data relasional untuk ribuan data.",
        "Berkolaborasi bersama tim pengembang dalam siklus hidup perangkat lunak secara agile.",
      ],
      tags: ["Next.js", "Express.js", "MySQL", "SIAKAD", "RBAC"],
      images: [
        { src: "/img/mockup siakad.png", caption: "SIAKAD Mockup — Sistem Informasi Akademik" },
        { src: "/img/siakad.png", caption: "SIAKAD Interface — Halaman Autentikasi" },
      ],
    },
    {
      id: "EDU-01",
      track: "education",
      title: "Universitas Sebelas Maret (UNS)",
      subtitle: "Diploma 3 Teknik Informatika · IPK 3.72 / 4.00 (Cum Laude)",
      period: "2023 — 2026",
      location: "PSDKU Madiun, Jawa Timur",
      summary:
        "Fokus pada pengembangan perangkat lunak, pemrograman web modern, dan basis data dengan IPK 3.72/4.00 (Cum Laude).",
      highlights: [
        "Mata Kuliah Utama: Algoritma, Pemrograman Web Berbasis Framework (Next.js, Laravel), dan Kecerdasan Buatan.",
        "Proyek Praktikum: Mengembangkan berbagai sistem informasi dan aplikasi terintegrasi dengan RESTful API.",
        "Fokus Studi: Menjadi Fullstack Developer yang mampu menangani masalah skalabilitas aplikasi web.",
        "Tugas Akhir & Startup: Merancang GrowSafe (IoT ESP32 + FastAPI + YOLOv11s, R² 0.9765) dan lolos pendanaan SEMESTA UNS lewat Rintisku.id.",
      ],
      tags: ["Software Engineering", "Web Development", "Mobile Development", "Database Architecture"],
      images: [
        { src: "/img/POSTER growsafe.jpg", caption: "Poster Penelitian Tugas Akhir D3 Teknik Informatika UNS" },
        {
          src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
          caption: "Software Engineering & Full-Stack Practice",
        },
        {
          src: "https://upload.wikimedia.org/wikipedia/commons/d/d4/Gerbang_Depan_UNS_Universitas_Sebelas_Maret_Surakarta_03.jpg",
          caption: "Sebelas Maret University Campus",
        },
      ],
    },
    {
      id: "EDU-02",
      track: "education",
      title: "SMAN 1 Pilangkenceng",
      subtitle: "Jurusan IPS (Double Track Multimedia)",
      period: "2020 — 2023",
      location: "Kab. Madiun, Jawa Timur",
      summary:
        "Mengikuti program vokasi Double Track dengan fokus pada pengolahan media digital dan multimedia.",
      highlights: [
        "Berpartisipasi aktif dalam kegiatan ekstrakurikuler sekolah untuk mengasah kerjasama tim.",
        "Mempelajari dasar-dasar pengolahan citra dan desain grafis.",
      ],
      tags: ["Multimedia", "Double Track", "Creative"],
      images: [
        {
          src: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=85&w=1200&auto=format&fit=crop",
          caption: "Multimedia & Design",
        },
      ],
    },
    {
      id: "ORG-01",
      track: "organization",
      title: "Himpunan Mahasiswa",
      subtitle: "Staf Divisi Sosial dan Humas (Soshum)",
      period: "Jan 2024 — Jan 2025",
      location: "Madiun, Jawa Timur",
      summary:
        "Himpunan Mahasiswa (HIMA) merupakan organisasi kemahasiswaan di Universitas Sebelas Maret PSDKU Madiun yang menaungi tiga program studi, yaitu Akuntansi, Teknik Informatika, dan Teknologi Hasil Pertanian.",
      highlights: [
        "Melaksanakan program kerja pengabdian kepada masyarakat.",
        "Mengoordinasikan kegiatan sosial seperti kunjungan ke panti asuhan dan kegiatan berbagi makanan.",
        "Mengelola program sosial kemasyarakatan serta menjalin hubungan masyarakat (public relations).",
      ],
      tags: ["Sosial & Humas", "Public Relations", "Pengabdian Masyarakat"],
      images: [
        { src: "/img/soshumkunanti.jpg", caption: "Dokumentasi Kunjungan dan Pengabdian ke Panti Asuhan" },
        { src: "/img/soshumberbaginasi.jpg", caption: "Dokumentasi Kegiatan Sosial Berbagi Makanan kepada Masyarakat" },
      ],
    },
    {
      id: "ORG-02",
      track: "organization",
      title: "MYTHIC 1.0",
      subtitle: "Divisi Perlengkapan",
      period: "Sep 2024",
      location: "Madiun, Jawa Timur",
      summary:
        "MYTHIC (Madiun Youth IT Competition) 1.0 merupakan kompetisi tingkat nasional yang diselenggarakan oleh Program Studi D3 Teknik Informatika PSDKU Universitas Sebelas Maret Madiun.",
      highlights: [
        "Melakukan pendataan dan identifikasi seluruh perlengkapan, peralatan, serta kebutuhan acara pada setiap sesi kegiatan.",
        "Berkoordinasi dengan divisi lain seperti divisi acara, keamanan, dan konsumsi untuk memastikan kelancaran pelaksanaan.",
      ],
      tags: ["Event Organizer", "Kompetisi IT Nasional", "Logistik"],
      images: [
        { src: "/img/mythic1.jpg", caption: "Dokumentasi Kepanitiaan & Pelaksanaan Kompetisi MYTHIC 1.0" },
        { src: "/img/mythic2.jpg", caption: "Koordinasi Teknis & Manajemen Perlengkapan Acara MYTHIC 1.0" },
      ],
    },
    {
      id: "ORG-03",
      track: "organization",
      title: "Farewell Party 2023",
      subtitle: "Divisi Perlengkapan",
      period: "Des 2023",
      location: "Madiun, Jawa Timur",
      summary:
        "Acara perpisahan yang diselenggarakan sebagai bentuk penghargaan atas kebersamaan yang telah terjalin, sekaligus memberikan apresiasi kepada pihak yang akan meninggalkan lingkungan tersebut.",
      highlights: [
        "Bertanggung jawab memastikan kelancaran pelaksanaan teknis acara, termasuk pengelolaan perlengkapan.",
        "Koordinasi dengan tim serta penataan dan persiapan tempat kegiatan.",
      ],
      tags: ["Event Organizer", "Logistik", "Koordinasi Tim"],
      images: [
        { src: "/img/farewallparty1.jpg", caption: "Dokumentasi Kepanitiaan Farewell Party 2023" },
        { src: "/img/farewallparty2.jpg", caption: "Persiapan dan Pelaksanaan Acara Farewell Party 2023" },
      ],
    },
  ],
  en: [
    {
      id: "WRK-01",
      track: "work",
      title: "PT Garapan Indonesia Sukses",
      subtitle: "Full Stack Developer Intern",
      period: "Feb 2026 — Mar 2026",
      location: "Madiun, East Java",
      summary:
        "Responsible for developing a web-based ERP platform (Rintisku.id) to automate daily operational recording and financial management for local SMEs.",
      highlights: [
        "Built an integrated web-based Enterprise Resource Planning (ERP) platform.",
        "Designed database structures and application interface flows.",
        "Managed source code version control using Git and GitHub collaboratively.",
      ],
      tags: ["Next.js", "Express.js", "MySQL", "ERP", "Geofencing"],
      images: [
        { src: "/img/Dokumentasi.jpeg", caption: "Team Discussion — Rintisku.id Validation" },
        { src: "/img/dokumentasi2.png", caption: "Workspace & System Planning Session" },
      ],
    },
    {
      id: "WRK-02",
      track: "work",
      title: "PT Marstech Global",
      subtitle: "Full Stack Developer Intern",
      period: "Sep 2025 — Dec 2025",
      location: "Madiun, East Java",
      summary:
        "Built and designed an Academic Information System (SIAKAD) using modern web technologies to improve academic administration efficiency.",
      highlights: [
        "Developed the architecture and interface of the Academic Information System.",
        "Designed backend systems and relational database integration for thousands of data entries.",
        "Collaborated with the development team in an agile software lifecycle.",
      ],
      tags: ["Next.js", "Express.js", "MySQL", "SIAKAD", "RBAC"],
      images: [
        { src: "/img/mockup siakad.png", caption: "SIAKAD Mockup — Academic Information System" },
        { src: "/img/siakad.png", caption: "SIAKAD Interface — Login Screen" },
      ],
    },
    {
      id: "EDU-01",
      track: "education",
      title: "Sebelas Maret University (UNS)",
      subtitle: "Diploma 3 Informatics Engineering · GPA 3.72 / 4.00 (Cum Laude)",
      period: "2023 — 2026",
      location: "PSDKU Madiun, East Java",
      summary:
        "Focused on software engineering, modern web programming, and databases with a GPA of 3.72/4.00 (Cum Laude).",
      highlights: [
        "Core Subjects: Algorithms, Framework-based Web Programming (Next.js, Laravel), and Artificial Intelligence.",
        "Practicum Projects: Developed various information systems and applications integrated with RESTful APIs.",
        "Study Focus: Becoming a Fullstack Developer capable of handling web application scalability issues.",
        "Thesis & Startup: Built GrowSafe (ESP32 IoT + FastAPI + YOLOv11s, 0.9765 R²) and earned SEMESTA UNS funding for Rintisku.id.",
      ],
      tags: ["Software Engineering", "Web Development", "Mobile Development", "Database Architecture"],
      images: [
        { src: "/img/POSTER growsafe.jpg", caption: "Final Year Research Poster — D3 Informatics Engineering UNS" },
        {
          src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
          caption: "Software Engineering & Coding",
        },
        {
          src: "https://upload.wikimedia.org/wikipedia/commons/d/d4/Gerbang_Depan_UNS_Universitas_Sebelas_Maret_Surakarta_03.jpg",
          caption: "Sebelas Maret University Campus",
        },
      ],
    },
    {
      id: "EDU-02",
      track: "education",
      title: "SMAN 1 Pilangkenceng",
      subtitle: "Social Sciences (Multimedia Double Track)",
      period: "2020 — 2023",
      location: "Madiun Regency, East Java",
      summary:
        "Participated in the Double Track vocational program focusing on digital media processing and multimedia.",
      highlights: [
        "Actively participated in school extracurricular activities to hone teamwork skills.",
        "Learned the fundamentals of image processing and graphic design.",
      ],
      tags: ["Multimedia", "Double Track", "Creative"],
      images: [
        {
          src: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=85&w=1200&auto=format&fit=crop",
          caption: "Multimedia & Design",
        },
      ],
    },
    {
      id: "ORG-01",
      track: "organization",
      title: "Student Association",
      subtitle: "Social & Public Relations Division Staff",
      period: "Jan 2024 — Jan 2025",
      location: "Madiun, East Java",
      summary:
        "The Student Association (HIMA) is a student organization at Universitas Sebelas Maret PSDKU Madiun covering three study programs: Accounting, Informatics Engineering, and Agricultural Product Technology.",
      highlights: [
        "Implemented community service programs.",
        "Coordinated social activities such as orphanage visits and food-sharing events.",
        "Managed community social programs and public relations.",
      ],
      tags: ["Social & PR", "Public Relations", "Community Service"],
      images: [
        { src: "/img/soshumkunanti.jpg", caption: "Orphanage Visit & Community Service Documentation" },
        { src: "/img/soshumberbaginasi.jpg", caption: "Food-Sharing Social Activity Documentation for the Community" },
      ],
    },
    {
      id: "ORG-02",
      track: "organization",
      title: "MYTHIC 1.0",
      subtitle: "Logistics Division",
      period: "Sep 2024",
      location: "Madiun, East Java",
      summary:
        "MYTHIC (Madiun Youth IT Competition) 1.0 is a national-level competition organized by the D3 Informatics Engineering Program at Universitas Sebelas Maret Madiun.",
      highlights: [
        "Managed inventory and identification of all equipment and event requirements for each session.",
        "Coordinated with other divisions such as events, security, and catering to ensure smooth execution.",
      ],
      tags: ["Event Organizer", "National IT Competition", "Logistics"],
      images: [
        { src: "/img/mythic1.jpg", caption: "MYTHIC 1.0 Competition Execution & Committee Documentation" },
        { src: "/img/mythic2.jpg", caption: "Technical Coordination & Event Logistics Management for MYTHIC 1.0" },
      ],
    },
    {
      id: "ORG-03",
      track: "organization",
      title: "Farewell Party 2023",
      subtitle: "Logistics Division",
      period: "Dec 2023",
      location: "Madiun, East Java",
      summary:
        "A farewell event organized as a form of appreciation for the bonds that were built, while also honoring those who were leaving.",
      highlights: [
        "Ensured smooth technical execution of the event, including equipment management.",
        "Coordinated with the team and managed venue setup and preparation.",
      ],
      tags: ["Event Organizer", "Logistics", "Team Coordination"],
      images: [
        { src: "/img/farewallparty1.jpg", caption: "Farewell Party 2023 Committee Documentation" },
        { src: "/img/farewallparty2.jpg", caption: "Event Preparation & Execution of Farewell Party 2023" },
      ],
    },
  ],
};

// ─── Credentials Vault Data (Complete Original Competencies) ───────────────────

export const credentialsData: Record<Language, CredentialItem[]> = {
  id: [
    {
      id: "CRD-01",
      issuer: "BNSP (Badan Nasional Sertifikasi Profesi)",
      issuerCode: "BNSP",
      title: "Pemrogram (Programmer)",
      period: "Apr 2026 — Apr 2029",
      summary:
        "Sertifikasi kompetensi kerja profesi Pemrogram berskala nasional dari Badan Nasional Sertifikasi Profesi (BNSP).",
      tags: ["Sertifikasi Profesi", "Programmer", "Nasional"],
      competencies: [
        "Menganalisis dan menggunakan spesifikasi perangkat lunak untuk merancang arsitektur sistem.",
        "Menulis kode program yang bersih (clean code) sesuai pedoman dan praktik terbaik industri.",
        "Mengimplementasikan logika pemrograman terstruktur yang efisien dan mudah dibaca.",
        "Menerapkan paradigma Pemrograman Berorientasi Objek (OOP) agar kode dapat digunakan kembali.",
        "Mengintegrasikan pustaka (library) dan komponen pre-existing untuk efisiensi pengembangan.",
        "Merancang dan mengimplementasikan mekanisme akses basis data secara aman.",
        "Menyusun dokumentasi kode program untuk mempermudah pemeliharaan sistem.",
        "Melakukan pelacakan dan perbaikan kesalahan (debugging) secara sistematis.",
        "Melaksanakan pengujian unit (unit testing) untuk memastikan kualitas fungsionalitas kode.",
      ],
      credentialUrl: "https://drive.google.com/file/d/1g5jFWTOBHoHrkjmQfg6_BihS4ytWVgrZ/view?usp=sharing",
    },
    {
      id: "CRD-02",
      issuer: "Meta · Coursera",
      issuerCode: "META",
      title: "Advanced MySQL Topics",
      period: "Feb 2025",
      summary:
        "Mempelajari topik tingkat lanjut manajemen basis data relasional menggunakan MySQL melalui program pelatihan Meta di Coursera, mencakup optimasi kueri, indeks, dan pemecahan masalah data.",
      tags: ["MySQL", "Database", "Meta", "Coursera"],
      competencies: [
        "Menerapkan teknik optimasi kueri tingkat lanjut untuk performa tinggi.",
        "Merancang dan mengelola indeks pada basis data skala besar.",
        "Memecahkan masalah pada pengelolaan data yang kompleks.",
      ],
      credentialUrl: "https://coursera.org/verify/KNJBVKU4V62F",
    },
    {
      id: "CRD-03",
      issuer: "Meta · Coursera",
      issuerCode: "META",
      title: "Database Engineer Capstone",
      period: "Feb 2025",
      summary:
        "Menyelesaikan proyek akhir (capstone) sertifikasi Database Engineer dari Meta di Coursera, yang melibatkan perancangan, implementasi, dan pengujian sistem basis data secara end-to-end.",
      tags: ["Database Engineer", "MySQL", "Meta", "Coursera"],
      competencies: [
        "Merancang struktur dan relasi arsitektur basis data relasional.",
        "Mengimplementasikan dan menguji sistem basis data dari tahap awal hingga akhir.",
      ],
      credentialUrl: "https://coursera.org/verify/Z7SPORC8NHTE",
    },
    {
      id: "CRD-04",
      issuer: "Meta · Coursera",
      issuerCode: "META",
      title: "The Full Stack",
      period: "Feb 2025",
      summary:
        "Mengikuti program pelatihan komprehensif dari Meta via Coursera yang mencakup prinsip pengembangan perangkat lunak secara menyeluruh dari sisi antarmuka (frontend) hingga pengelolaan server (backend).",
      tags: ["Full Stack", "Web Development", "Meta", "Coursera"],
      competencies: [
        "Menguasai arsitektur pengembangan frontend modern.",
        "Mengintegrasikan dan mengelola sistem backend secara efisien.",
      ],
      credentialUrl: "https://coursera.org/verify/TUQI4QICYJ5R",
    },
    {
      id: "CRD-05",
      issuer: "Meta · Coursera",
      issuerCode: "META",
      title: "React Native",
      period: "Feb 2025",
      summary:
        "Menyelesaikan kursus profesional bersertifikat dari Meta melalui Coursera yang membahas pengembangan aplikasi seluler lintas platform menggunakan React Native, pengelolaan komponen, serta navigasi aplikasi.",
      tags: ["React Native", "Mobile Development", "Meta", "Coursera"],
      competencies: [
        "Membangun aplikasi mobile lintas platform (iOS dan Android).",
        "Mengimplementasikan navigasi kompleks dan pengelolaan state yang reaktif.",
      ],
      credentialUrl: "https://coursera.org/verify/GOIG2WD5IMDA",
    },
    {
      id: "CRD-06",
      issuer: "University of Glasgow · Coursera",
      issuerCode: "UofG",
      title: "Generative AI for Project Managers",
      period: "Feb 2025",
      summary:
        "Mempelajari integrasi AI generatif dalam manajemen proyek melalui program University of Glasgow di Coursera, mencakup otomasi alur kerja, prompt engineering terstruktur, mitigasi risiko, dan etika AI.",
      tags: ["Generative AI", "Project Management", "Prompt Engineering", "Coursera"],
      competencies: [
        "Memanfaatkan AI generatif untuk menyusun jadwal kerja (WBS), perencanaan workshop, dan identifikasi risiko proyek.",
        "Menerapkan teknik rekayasa prompt (prompt engineering) terstruktur berbasis persona, tugas, batasan, dan format.",
        "Menjaga tata kelola etika, privasi data rahasia perusahaan, dan validasi output guna mencegah halusinasi AI.",
      ],
      credentialUrl: "https://coursera.org/verify/DG7D0TDW9YLL",
    },
  ],
  en: [
    {
      id: "CRD-01",
      issuer: "BNSP (National Professional Certification Board)",
      issuerCode: "BNSP",
      title: "Programmer",
      period: "Apr 2026 — Apr 2029",
      summary:
        "National competency certification for the Programmer profession from the National Professional Certification Board (BNSP).",
      tags: ["Professional Certification", "Programmer", "National"],
      competencies: [
        "Analyzed and applied software specifications for system architecture design.",
        "Authored clean code adhering to industry guidelines and best practices.",
        "Implemented structured programming logic for efficient and readable algorithms.",
        "Applied Object-Oriented Programming (OOP) paradigms for highly reusable code.",
        "Integrated libraries and pre-existing components for development efficiency.",
        "Designed and implemented secure database access mechanisms.",
        "Drafted program code documentation to streamline system maintenance.",
        "Systematically traced and resolved bugs (debugging) to ensure system reliability.",
        "Executed unit testing to continuously validate functional code quality.",
      ],
      credentialUrl: "https://drive.google.com/file/d/1g5jFWTOBHoHrkjmQfg6_BihS4ytWVgrZ/view?usp=sharing",
    },
    {
      id: "CRD-02",
      issuer: "Meta · Coursera",
      issuerCode: "META",
      title: "Advanced MySQL Topics",
      period: "Feb 2025",
      summary:
        "Learned advanced relational database management topics using MySQL through Meta's training program on Coursera, including query optimization, indexing, and data troubleshooting.",
      tags: ["MySQL", "Database", "Meta", "Coursera"],
      competencies: [
        "Applied advanced query optimization techniques for high performance.",
        "Designed and managed indexes on large-scale databases.",
        "Troubleshot complex data management issues.",
      ],
      credentialUrl: "https://coursera.org/verify/KNJBVKU4V62F",
    },
    {
      id: "CRD-03",
      issuer: "Meta · Coursera",
      issuerCode: "META",
      title: "Database Engineer Capstone",
      period: "Feb 2025",
      summary:
        "Completed the final capstone project for the Database Engineer certification from Meta on Coursera, involving the design, implementation, and testing of an end-to-end database system.",
      tags: ["Database Engineer", "MySQL", "Meta", "Coursera"],
      competencies: [
        "Designed the structure and relations of a relational database architecture.",
        "Implemented and tested the database system from start to finish.",
      ],
      credentialUrl: "https://coursera.org/verify/Z7SPORC8NHTE",
    },
    {
      id: "CRD-04",
      issuer: "Meta · Coursera",
      issuerCode: "META",
      title: "The Full Stack",
      period: "Feb 2025",
      summary:
        "Participated in a comprehensive training program from Meta via Coursera covering end-to-end software development principles, from the user interface (frontend) to server management (backend).",
      tags: ["Full Stack", "Web Development", "Meta", "Coursera"],
      competencies: [
        "Mastered modern frontend development architectures.",
        "Integrated and managed backend systems efficiently.",
      ],
      credentialUrl: "https://coursera.org/verify/TUQI4QICYJ5R",
    },
    {
      id: "CRD-05",
      issuer: "Meta · Coursera",
      issuerCode: "META",
      title: "React Native",
      period: "Feb 2025",
      summary:
        "Completed a certified professional course from Meta through Coursera covering cross-platform mobile application development using React Native, component management, and app navigation.",
      tags: ["React Native", "Mobile Development", "Meta", "Coursera"],
      competencies: [
        "Built cross-platform mobile applications (iOS and Android).",
        "Implemented complex navigation and reactive state management.",
      ],
      credentialUrl: "https://coursera.org/verify/GOIG2WD5IMDA",
    },
    {
      id: "CRD-06",
      issuer: "University of Glasgow · Coursera",
      issuerCode: "UofG",
      title: "Generative AI for Project Managers",
      period: "Feb 2025",
      summary:
        "Learned the integration of generative AI into project management via the University of Glasgow program on Coursera, covering workflow automation, structured prompt engineering, risk mitigation, and AI ethics.",
      tags: ["Generative AI", "Project Management", "Prompt Engineering", "Coursera"],
      competencies: [
        "Leveraged generative AI to draft work schedules (WBS), workshop planning, and proactive project risk identification.",
        "Applied structured prompt engineering frameworks utilizing persona, task, constraint, and format guidelines.",
        "Maintained ethical governance, sensitive corporate data privacy, and output validation to prevent AI hallucinations.",
      ],
      credentialUrl: "https://coursera.org/verify/DG7D0TDW9YLL",
    },
  ],
};

// ─── Structured Engineering Stack Matrix (All Original Skills Restored) ────────

export const stackGroups: StackGroup[] = [
  {
    id: "frontend",
    label: { id: "Frontend & Mobile", en: "Frontend & Mobile" },
    description: {
      id: "Membangun antarmuka web modern dan aplikasi mobile lintas platform yang responsif.",
      en: "Engineering modern web interfaces and cross-platform mobile applications.",
    },
    items: [
      { name: "Next.js", role: "Frontend Development" },
      { name: "React", role: "Web Development" },
      { name: "React Native", role: "Mobile Development" },
      { name: "TypeScript", role: "Strict Type Safety" },
      { name: "JavaScript", role: "ES6+ Core Logic" },
      { name: "Tailwind CSS", role: "Design System & UI" },
    ],
  },
  {
    id: "backend",
    label: { id: "Backend & Database", en: "Backend & Database" },
    description: {
      id: "Merancang arsitektur server Full-Stack, RESTful API, ERP, dan Database Management relasional.",
      en: "Architecting Full-Stack server logic, RESTful APIs, ERP workflows, and relational databases.",
    },
    items: [
      { name: "Node.js", role: "Backend Development" },
      { name: "Express.js", role: "RESTful API & RBAC" },
      { name: "Python (FastAPI)", role: "Async AI Service" },
      { name: "MySQL", role: "Database Management" },
      { name: "ERP Systems", role: "Full-Stack Development" },
      { name: "RESTful API", role: "Geofencing & JWT" },
    ],
  },
  {
    id: "tools",
    label: { id: "IoT, AI & Tools Core", en: "IoT, AI & Core Tools" },
    description: {
      id: "Integrasi IoT & AI (YOLO) serta perkakas desain, dokumentasi, pengujian, dan produktivitas.",
      en: "IoT & AI (YOLO) hardware integration alongside design, testing, and productivity tooling.",
    },
    items: [
      { name: "IoT & AI (YOLO)", role: "YOLOv11s + Prediction" },
      { name: "ESP32", role: "Sensor Telemetry" },
      { name: "Git", role: "Version Control" },
      { name: "Figma", role: "UI/UX & Prototyping" },
      { name: "Draw.io", role: "ERD & System Diagram" },
      { name: "Postman", role: "API Testing" },
      { name: "Google Workspace", role: "Team Docs & Sheets" },
      { name: "Microsoft Office", role: "Reporting & Excel" },
    ],
  },
  {
    id: "soft-skills",
    label: { id: "Soft Skills", en: "Soft Skills" },
    description: {
      id: "Kompetensi kolaborasi dan eksekusi tim yang diasah lewat magang, startup, dan organisasi.",
      en: "Collaboration and execution habits honed through internships, startup incubation, and organizations.",
    },
    items: [
      { name: "Kerjasama Tim", role: "Team Collaboration" },
      { name: "Manajemen Waktu", role: "Time Management" },
      { name: "Manajemen Proyek", role: "Project Management" },
      { name: "Adaptasi", role: "Tech Adaptability" },
      { name: "Problem Solving", role: "Debugging & Solutions" },
      { name: "Critical Thinking", role: "System Trade-offs" },
    ],
  },
];
