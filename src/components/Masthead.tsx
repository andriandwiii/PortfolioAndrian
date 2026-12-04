import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import { useDialogA11y } from "../hooks/useDialogA11y";
import { projectsData, socialLinks } from "../data/portfolio";
import { CloseIcon, CommandIcon, FileTextIcon, ArrowUpRightIcon, SunIcon, MoonIcon } from "./Icons";

interface MastheadProps {
  onOpenResume: () => void;
  onOpenCaseStudy: (id: string) => void;
}

const SECTION_IDS = ["intro", "work", "about", "chronicle", "credentials", "contact"] as const;

export default function Masthead({ onOpenResume, onOpenCaseStudy }: MastheadProps) {
  const { language, setLanguage, t } = useLanguage();
  const { theme, setTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<string>("intro");
  const [cmdOpen, setCmdOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const cmdDialogRef = useRef<HTMLDivElement>(null);
  const cmdInputRef = useRef<HTMLInputElement>(null);

  useDialogA11y({
    open: cmdOpen,
    onClose: () => setCmdOpen(false),
    containerRef: cmdDialogRef,
    initialFocusRef: cmdInputRef,
  });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  const navItems = [
    { id: "intro", label: t("navIntro"), href: "#intro" },
    { id: "work", label: t("navWork"), href: "#work" },
    { id: "about", label: t("navAbout"), href: "#about" },
    { id: "chronicle", label: t("navJourney"), href: "#chronicle" },
    { id: "credentials", label: t("navCredentials"), href: "#credentials" },
    { id: "contact", label: t("navContact"), href: "#contact" },
  ];

  // Track active section smoothly while scrolling
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(SECTION_IDS[i]);
          break;
        }
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle global Ctrl+K / Cmd+K shortcut and mobile menu Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const projects = projectsData[language];

  const commandActions = [
    ...navItems.map((n) => ({
      id: `nav-${n.id}`,
      group: language === "id" ? "Navigasi Seksi" : "Jump to Section",
      label: n.label,
      hint: n.href,
      run: () => {
        document.getElementById(n.id)?.scrollIntoView({ behavior: "smooth" });
        setCmdOpen(false);
      },
    })),
    ...projects.map((p) => ({
      id: `case-${p.id}`,
      group: language === "id" ? "Studi Kasus Proyek" : "Project Case Studies",
      label: `${p.code} · ${p.title}`,
      hint: p.category,
      run: () => {
        onOpenCaseStudy(p.id);
        setCmdOpen(false);
      },
    })),
    {
      id: "action-cv",
      group: language === "id" ? "Aksi Cepat" : "Quick Actions",
      label: language === "id" ? "Buka CV / Resume Interaktif" : "Open Interactive Resume / CV",
      hint: "Print / PDF",
      run: () => {
        onOpenResume();
        setCmdOpen(false);
      },
    },
    {
      id: "action-lang",
      group: language === "id" ? "Aksi Cepat" : "Quick Actions",
      label: language === "id" ? "Ubah Bahasa ke English (EN)" : "Switch Language to Indonesian (ID)",
      hint: language.toUpperCase(),
      run: () => {
        setLanguage(language === "id" ? "en" : "id");
        setCmdOpen(false);
      },
    },
    {
      id: "action-theme",
      group: language === "id" ? "Aksi Cepat" : "Quick Actions",
      label:
        theme === "dark"
          ? language === "id"
            ? "Ganti ke Mode Terang (Light Mode)"
            : "Switch to Light Mode"
          : language === "id"
          ? "Ganti ke Mode Gelap (Dark Mode)"
          : "Switch to Dark Mode",
      hint: theme.toUpperCase(),
      run: () => {
        setTheme(theme === "dark" ? "light" : "dark");
        setCmdOpen(false);
      },
    },
    {
      id: "action-github",
      group: language === "id" ? "Tautan Luar" : "External",
      label: "GitHub (@andriandwiii)",
      hint: "github.com",
      run: () => {
        window.open(socialLinks.github, "_blank", "noreferrer");
        setCmdOpen(false);
      },
    },
  ];

  const filteredCommands = commandActions.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.group.toLowerCase().includes(query.toLowerCase()) ||
      item.hint.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <header className="no-print fixed top-0 left-0 right-0 z-50 bg-void/90 backdrop-blur-md border-b border-ivory/10">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-8 h-14 flex items-center justify-between gap-2 sm:gap-4">
          <a href="#intro" className="flex items-center gap-2 sm:gap-3 group shrink-0 min-w-0">
            <span className="w-7 h-7 bg-ember text-void font-mono font-bold text-xs flex items-center justify-center tracking-tighter transition-transform group-hover:rotate-6 shrink-0">
              ADS
            </span>
            <div className="flex flex-col leading-none min-w-0">
              <span className="font-display font-bold text-xs sm:text-sm tracking-tight text-ivory truncate">
                Porto <span className="text-ember">Andrian</span>
              </span>
              <span className="hidden sm:block font-mono text-[10px] tracking-[0.12em] text-ash mt-0.5">
                {t("statusAvailable")}
              </span>
            </div>
          </a>

          <nav
            aria-label={language === "id" ? "Navigasi Utama" : "Primary Navigation"}
            className="hidden xl:flex items-center gap-1 bg-slatebase/90 border border-ivory/10 px-1.5 py-1"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors ${
                    isActive ? "text-void font-semibold" : "text-ash hover:text-ivory"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="masthead-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-ivory"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCmdOpen(true);
              }}
              aria-expanded={cmdOpen}
              className="hidden md:inline-flex items-center gap-2 px-2.5 py-1.5 border border-ivory/15 bg-slatebase hover:border-ember/60 text-ash hover:text-ivory font-mono text-[11px] transition-colors"
              title="Command Palette (Ctrl+K)"
            >
              <CommandIcon className="w-3.5 h-3.5 text-ember" />
              <span>{t("cmdTrigger")}</span>
              <kbd className="px-1.5 py-0.5 text-[10px] bg-void border border-ivory/15 text-ivory">
                ⌘K
              </kbd>
            </button>

            <div
              role="group"
              aria-label={language === "id" ? "Pengatur tema" : "Theme switcher"}
              className="inline-flex border border-ivory/15 bg-slatebase p-0.5 font-mono text-[11px]"
            >
              <button
                type="button"
                onClick={() => setTheme("light")}
                title={t("themeLight")}
                aria-label={t("themeLight")}
                aria-pressed={theme === "light"}
                className={`p-1.5 transition-colors flex items-center justify-center ${
                  theme === "light" ? "bg-ivory text-void" : "text-ash hover:text-ivory"
                }`}
              >
                <SunIcon className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setTheme("dark")}
                title={t("themeDark")}
                aria-label={t("themeDark")}
                aria-pressed={theme === "dark"}
                className={`p-1.5 transition-colors flex items-center justify-center ${
                  theme === "dark" ? "bg-ivory text-void" : "text-ash hover:text-ivory"
                }`}
              >
                <MoonIcon className="w-3.5 h-3.5" />
              </button>
            </div>

            <div
              role="group"
              aria-label={language === "id" ? "Pengatur bahasa" : "Language switcher"}
              className="inline-flex border border-ivory/15 bg-slatebase p-0.5 font-mono text-[11px]"
            >
              <button
                type="button"
                onClick={() => setLanguage("id")}
                aria-pressed={language === "id"}
                className={`px-2 py-1 transition-colors ${
                  language === "id" ? "bg-ivory text-void font-bold" : "text-ash hover:text-ivory"
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                aria-pressed={language === "en"}
                className={`px-2 py-1 transition-colors ${
                  language === "en" ? "bg-ivory text-void font-bold" : "text-ash hover:text-ivory"
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenResume}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-ember hover:bg-ivory text-void font-mono text-[11px] font-bold uppercase tracking-wider transition-colors"
            >
              <FileTextIcon className="w-3.5 h-3.5" />
              <span>{t("viewResume")}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={language === "id" ? "Buka menu navigasi" : "Toggle navigation menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="xl:hidden inline-flex items-center justify-center px-2.5 py-1.5 border border-ivory/15 bg-slatebase font-mono text-[11px] text-ivory hover:border-ember"
            >
              {mobileMenuOpen ? "CLOSE" : "MENU"}
            </button>
          </div>
        </div>

        <motion.div
          style={{ scaleX, transformOrigin: "0% 50%" }}
          className="h-[2px] w-full bg-ember"
        />

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="xl:hidden border-t border-ivory/10 bg-slatebase/95 backdrop-blur-xl overflow-hidden"
            >
              <div className="px-4 py-4 grid grid-cols-2 gap-2">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3 py-2.5 font-mono text-xs border transition-colors ${
                      activeSection === item.id
                        ? "border-ember bg-ember/15 text-ivory font-semibold"
                        : "border-ivory/10 text-ash hover:text-ivory"
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setQuery("");
                    setCmdOpen(true);
                  }}
                  className="py-2.5 px-3 border border-ivory/15 bg-void text-ivory font-mono text-xs font-semibold flex items-center justify-center gap-2"
                >
                  <CommandIcon className="w-3.5 h-3.5 text-ember" />
                  <span>{t("cmdTrigger")}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="py-2.5 px-3 border border-ivory/15 bg-void text-ivory font-mono text-xs font-semibold flex items-center justify-center gap-2"
                >
                  {theme === "dark" ? (
                    <>
                      <SunIcon className="w-3.5 h-3.5 text-ember" />
                      <span>{t("themeLight")}</span>
                    </>
                  ) : (
                    <>
                      <MoonIcon className="w-3.5 h-3.5 text-ember" />
                      <span>{t("themeDark")}</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="col-span-2 mt-1 py-2.5 bg-ember text-void font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <FileTextIcon className="w-3.5 h-3.5" />
                  {t("viewResume")}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {cmdOpen && (
          <div className="no-print fixed inset-0 z-[120] flex items-start justify-center pt-[12vh] px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCmdOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              ref={cmdDialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cmd-palette-title"
              tabIndex={-1}
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-xl bg-slatebase border-2 border-ivory/25 overflow-hidden focus:outline-none"
            >
              <h2 id="cmd-palette-title" className="sr-only">
                {language === "id" ? "Navigasi Cepat" : "Command Palette"}
              </h2>
              <div className="flex items-center gap-3 px-4 py-3 border-b border-ivory/10">
                <CommandIcon className="w-4 h-4 text-ember shrink-0" />
                <label htmlFor="cmd-search-input" className="sr-only">
                  {language === "id" ? "Cari perintah navigasi" : "Search navigation commands"}
                </label>
                <input
                  ref={cmdInputRef}
                  id="cmd-search-input"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    language === "id"
                      ? "Cari seksi, studi kasus, atau aksi..."
                      : "Search sections, case studies, or actions..."
                  }
                  className="w-full bg-transparent text-sm text-ivory placeholder:text-ash focus:outline-none font-mono"
                />
                <button
                  type="button"
                  onClick={() => setCmdOpen(false)}
                  className="p-1 text-ash hover:text-ivory"
                  aria-label={language === "id" ? "Tutup navigasi cepat" : "Close command palette"}
                >
                  <CloseIcon className="w-4 h-4" />
                </button>
              </div>

              <div className="max-h-[55vh] overflow-y-auto divide-y divide-ivory/5">
                {filteredCommands.length === 0 ? (
                  <p className="px-4 py-8 text-center font-mono text-xs text-ash">
                    {language === "id" ? "Tidak ada hasil yang cocok." : "No matching commands."}
                  </p>
                ) : (
                  filteredCommands.map((cmd) => (
                    <button
                      key={cmd.id}
                      type="button"
                      onClick={cmd.run}
                      className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-slateelev transition-colors group"
                    >
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-widest text-ash">
                          {cmd.group}
                        </p>
                        <p className="text-sm font-medium text-ivory group-hover:text-ember transition-colors mt-0.5">
                          {cmd.label}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ash border border-ivory/10 px-2 py-0.5">
                        {cmd.hint}
                        <ArrowUpRightIcon className="w-3 h-3" />
                      </span>
                    </button>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

