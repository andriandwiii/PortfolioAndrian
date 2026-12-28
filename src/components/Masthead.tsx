import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import {
  AwardIcon,
  BrandLogoIcon,
  ClockIcon,
  CpuIcon,
  FileTextIcon,
  LayersIcon,
  MailIcon,
  MoonIcon,
  SunIcon,
  UserIcon,
} from "./Icons";

interface MastheadProps {
  onOpenResume: () => void;
}

const SECTION_IDS = ["intro", "work", "about", "chronicle", "credentials", "contact"] as const;
const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

function AnimatedThemeGlyph({
  theme,
  className = "w-4 h-4",
}: {
  theme: "light" | "dark";
  className?: string;
}) {
  return (
    <motion.span
      key={theme}
      initial={{ rotate: -135, scale: 0.6, opacity: 0 }}
      animate={{ rotate: 0, scale: 1, opacity: 1 }}
      transition={{ duration: 0.68, ease: EASE_OUT_EXPO }}
      className="inline-flex items-center justify-center"
    >
      {theme === "dark" ? <SunIcon className={className} /> : <MoonIcon className={className} />}
    </motion.span>
  );
}

export default function Masthead({ onOpenResume }: MastheadProps) {
  const { language, setLanguage, t } = useLanguage();
  const { theme, setTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<string>("intro");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const [mobileHubOpen, setMobileHubOpen] = useState(false);
  const mobileDockRef = useRef<HTMLDivElement>(null);
  const lastInputTabRef = useRef(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        lastInputTabRef.current = true;
      }
    };
    const onPointerDown = () => {
      lastInputTabRef.current = false;
    };
    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("pointerdown", onPointerDown, true);
    return () => {
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("pointerdown", onPointerDown, true);
    };
  }, []);

  const { scrollYProgress } = useScroll();
  const readingProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  const isCompact = isScrolled && !isHovered && !isFocused;
  const mobileCompact = isScrolled && !mobileExpanded;
  const showMobileHub = isScrolled ? mobileExpanded && mobileHubOpen : mobileHubOpen;

  const navItems: { id: (typeof SECTION_IDS)[number]; label: string; href: string; icon: ReactNode }[] = [
    { id: "intro", label: t("navIntro"), href: "#intro", icon: <UserIcon className="w-4 h-4 shrink-0" /> },
    { id: "work", label: t("navWork"), href: "#work", icon: <LayersIcon className="w-4 h-4 shrink-0" /> },
    { id: "about", label: t("navAbout"), href: "#about", icon: <CpuIcon className="w-4 h-4 shrink-0" /> },
    { id: "chronicle", label: t("navJourney"), href: "#chronicle", icon: <ClockIcon className="w-4 h-4 shrink-0" /> },
    { id: "credentials", label: t("navCredentials"), href: "#credentials", icon: <AwardIcon className="w-4 h-4 shrink-0" /> },
    { id: "contact", label: t("navContact"), href: "#contact", icon: <MailIcon className="w-4 h-4 shrink-0" /> },
  ];

  // Mobile Bottom Bar uses 5 slots: 2 Left + Center A. + 2 Right
  const bottomLeftItems = [navItems[0], navItems[1]]; // Profil, Karya
  const bottomRightItems = [navItems[3], navItems[5]]; // Kronik, Kontak
  const secondaryHubItems = [navItems[2], navItems[4]]; // Fitur, Kredensial
  const activeNavLabel = navItems.find((n) => n.id === activeSection)?.label ?? t("navIntro");
  const isSecondaryActive = activeSection === "about" || activeSection === "credentials";

  useEffect(() => {
    let rafId = 0;

    const syncScrollFlag = () => {
      rafId = 0;
      const next = window.scrollY > 48;
      setIsScrolled((prev) => (prev !== next ? next : prev));
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection((prev) => (prev !== "contact" ? "contact" : prev));
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncScrollFlag);
      }
    };

    syncScrollFlag();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0.01 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!mobileExpanded && !mobileHubOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileExpanded(false);
        setMobileHubOpen(false);
      }
    };

    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      if (
        mobileDockRef.current &&
        !mobileDockRef.current.contains(e.target as Node | null)
      ) {
        setMobileExpanded(false);
        setMobileHubOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, [mobileExpanded, mobileHubOpen]);

  const handleMobileNavSelect = () => {
    setMobileHubOpen(false);
    if (isScrolled) {
      window.setTimeout(() => setMobileExpanded(false), 320);
    }
  };

  const handleCenterLogoClick = () => {
    if (isScrolled) {
      if (mobileCompact) {
        setMobileExpanded(true);
        setMobileHubOpen(true);
      } else {
        setMobileExpanded(false);
        setMobileHubOpen(false);
      }
    } else {
      setMobileHubOpen((prev) => !prev);
    }
  };

  return (
    <>
      <motion.div
        data-scroll-progress="true"
        aria-hidden="true"
        style={{ scaleX: readingProgress }}
        className="no-print hidden lg:block fixed top-0 inset-x-0 h-[2px] bg-ember origin-left z-[60] pointer-events-none"
      />

      {/* Desktop: Fixed Centered Floating Pill · Mobile: Static Non-Sticky Top Brand & Utility Bar */}
      <header className="no-print relative lg:fixed lg:top-4 lg:inset-x-0 z-50 flex flex-col items-center px-4 sm:px-6 border-b border-ivory/10 lg:border-b-0 bg-void lg:bg-transparent lg:pointer-events-none">
        {/* Desktop Floating Pill Navbar (Shrink on Scroll + Expand on Hover/Focus) */}
        <motion.div
          layout
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={(e) => {
            if (
              lastInputTabRef.current &&
              e.target instanceof HTMLElement &&
              e.target.matches(":focus-visible")
            ) {
              setIsFocused(true);
            }
          }}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setIsFocused(false);
            }
          }}
          data-scrolled={isScrolled ? "true" : "false"}
          data-compact={isCompact ? "true" : "false"}
          transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
          className={`pointer-events-auto hidden lg:flex items-center rounded-full bg-void/85 backdrop-blur-xl border border-ivory/15 shadow-[0_10px_35px_-10px_rgb(15_23_42/0.12)] transition-[padding,gap,box-shadow] duration-300 ease-out ${
            isCompact ? "px-2 py-1.5 gap-1" : "px-3.5 py-2 gap-2"
          }`}
        >
          {/* Brand */}
          <a
            href="#intro"
            aria-label={language === "id" ? "Beranda Porto Andrian" : "Porto Andrian Home"}
            className="flex items-center rounded-full p-1 hover:bg-slatebase transition-colors shrink-0"
          >
            <span className="w-8 h-8 rounded-full bg-ember text-white flex items-center justify-center shrink-0">
              <BrandLogoIcon className="w-[22px] h-[22px]" />
            </span>
            <span
              className={`font-display font-bold text-sm tracking-tight text-ivory whitespace-nowrap overflow-hidden transition-all duration-300 ease-out ${
                isCompact ? "max-w-0 opacity-0 ml-0" : "max-w-[140px] opacity-100 ml-2.5 mr-1"
              }`}
            >
              Porto <span className="text-emberdeep">Andrian</span>
            </span>
          </a>

          <span className="w-px h-5 bg-ivory/12 shrink-0" aria-hidden="true" />

          {/* Section Icons & Labels */}
          <nav
            aria-label={language === "id" ? "Navigasi Utama" : "Primary Navigation"}
            className="flex items-center gap-0.5"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-label={item.label}
                  title={item.label}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative rounded-full flex items-center transition-all duration-300 ease-out ${
                    isCompact ? "px-2.5 py-2" : "px-3 py-2"
                  } ${
                    isActive
                      ? "text-white font-semibold"
                      : "text-ash hover:text-ivory hover:bg-slatebase/80"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="masthead-active-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-ember"
                    />
                  )}
                  <span className="relative z-10 flex items-center">
                    {item.icon}
                    <span
                      className={`text-[13px] whitespace-nowrap overflow-hidden transition-all duration-300 ease-out ${
                        isCompact ? "max-w-0 opacity-0 ml-0" : "max-w-[96px] opacity-100 ml-1.5"
                      }`}
                    >
                      {item.label}
                    </span>
                  </span>
                </a>
              );
            })}
          </nav>

          <span className="w-px h-5 bg-ivory/12 shrink-0" aria-hidden="true" />

          {/* Action & Utility Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            <div
              role="group"
              aria-label={language === "id" ? "Pengatur tema" : "Theme switcher"}
              className={`inline-flex rounded-full border border-ivory/15 bg-slatebase/80 p-0.5 transition-all duration-300 overflow-hidden ${
                isCompact
                  ? "max-w-[38px] border-transparent bg-transparent p-0"
                  : "max-w-[80px]"
              }`}
            >
              {isCompact ? (
                <button
                  type="button"
                  onClick={(e) => setTheme(theme === "dark" ? "light" : "dark", e)}
                  title={theme === "dark" ? t("themeLight") : t("themeDark")}
                  aria-label={theme === "dark" ? t("themeLight") : t("themeDark")}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-ash hover:text-ivory hover:bg-slatebase transition-colors"
                >
                  <AnimatedThemeGlyph theme={theme} className="w-4 h-4" />
                </button>
              ) : (
                <>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => setTheme("light", e)}
                    title={t("themeLight")}
                    aria-label={t("themeLight")}
                    aria-pressed={theme === "light"}
                    className={`p-1.5 rounded-full transition-colors duration-200 flex items-center justify-center ${
                      theme === "light" ? "bg-ember text-white shadow-sm" : "text-ash hover:text-ivory"
                    }`}
                  >
                    <SunIcon className="w-3.5 h-3.5" />
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => setTheme("dark", e)}
                    title={t("themeDark")}
                    aria-label={t("themeDark")}
                    aria-pressed={theme === "dark"}
                    className={`p-1.5 rounded-full transition-colors duration-200 flex items-center justify-center ${
                      theme === "dark" ? "bg-ember text-white shadow-sm" : "text-ash hover:text-ivory"
                    }`}
                  >
                    <MoonIcon className="w-3.5 h-3.5" />
                  </motion.button>
                </>
              )}
            </div>

            <div
              role="group"
              aria-label={language === "id" ? "Pengatur bahasa" : "Language switcher"}
              className={`inline-flex rounded-full border border-ivory/15 bg-slatebase/80 p-0.5 text-xs transition-all duration-300 overflow-hidden ${
                isCompact
                  ? "max-w-0 opacity-0 p-0 border-0 pointer-events-none"
                  : "max-w-[90px] opacity-100"
              }`}
            >
              <button
                type="button"
                onClick={() => setLanguage("id")}
                aria-pressed={language === "id"}
                className={`px-2 py-1 rounded-full font-mono text-[11px] transition-colors ${
                  language === "id" ? "bg-ivory text-void font-bold" : "text-ash hover:text-ivory"
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                aria-pressed={language === "en"}
                className={`px-2 py-1 rounded-full font-mono text-[11px] transition-colors ${
                  language === "en" ? "bg-ivory text-void font-bold" : "text-ash hover:text-ivory"
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsHovered(false);
                setIsFocused(false);
                onOpenResume();
              }}
              aria-label={t("viewResume")}
              title={t("viewResume")}
              className={`inline-flex items-center justify-center rounded-full bg-ember hover:bg-emberdeep text-white text-xs font-semibold transition-all duration-300 shrink-0 ${
                isCompact ? "w-9 h-9 p-0" : "px-3.5 py-2 gap-1.5"
              }`}
            >
              <FileTextIcon className="w-3.5 h-3.5 shrink-0" />
              <span
                className={`whitespace-nowrap overflow-hidden transition-all duration-300 ease-out ${
                  isCompact ? "max-w-0 opacity-0 ml-0" : "max-w-[80px] opacity-100"
                }`}
              >
                {t("viewResume")}
              </span>
            </button>
          </div>
        </motion.div>

        {/* Mobile Non-Sticky Clean Top Brand & Utility Header */}
        <div className="lg:hidden w-full max-w-xl py-2.5 flex items-center justify-between gap-2">
          <a href="#intro" className="flex items-center gap-2 min-w-0 min-h-[44px]">
            <span className="w-9 h-9 rounded-full bg-ember text-white flex items-center justify-center shrink-0">
              <BrandLogoIcon className="w-6 h-6" />
            </span>
            <span className="font-display font-bold text-sm text-ivory truncate">
              Porto <span className="text-emberdeep">Andrian</span>
            </span>
          </a>

          <div className="flex items-center gap-1.5 shrink-0">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={(e) => setTheme(theme === "dark" ? "light" : "dark", e)}
              aria-label={theme === "dark" ? t("themeLight") : t("themeDark")}
              className="w-11 h-11 rounded-full border border-ivory/12 bg-slatebase flex items-center justify-center text-ivory hover:border-ember/40 transition-colors"
            >
              <AnimatedThemeGlyph theme={theme} className="w-4 h-4" />
            </motion.button>

            <button
              type="button"
              onClick={() => setLanguage(language === "id" ? "en" : "id")}
              aria-label={language === "id" ? "Ganti bahasa ke English" : "Switch language to Indonesian"}
              className="min-w-[44px] h-11 px-2.5 rounded-full border border-ivory/12 bg-slatebase font-mono text-[11px] font-bold text-ivory hover:border-ember/40 transition-colors"
            >
              {language.toUpperCase()}
            </button>

            <button
              type="button"
              onClick={() => {
                setIsHovered(false);
                setIsFocused(false);
                onOpenResume();
              }}
              aria-label={t("viewResume")}
              className="h-11 px-3.5 rounded-full bg-ember hover:bg-emberdeep text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <FileTextIcon className="w-3.5 h-3.5" />
              <span>{t("viewResume")}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Floating 5-Slot Bottom Tab Bar + A. Quick Hub */}
      <div
        ref={mobileDockRef}
        className="no-print lg:hidden fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] inset-x-0 z-50 flex flex-col items-center px-3 pointer-events-none"
      >
        <AnimatePresence>
          {showMobileHub && (
            <motion.div
              id="mobile-hub-popover"
              initial={{ opacity: 0, y: 10, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.94 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="pointer-events-auto mb-2.5 w-full max-w-[314px] rounded-2xl bg-void lg:backdrop-blur-xl border border-ivory/15 p-2.5 shadow-lg"
            >
              {/* Quick Destination Row for Fitur & Kredensial */}
              <div className="grid grid-cols-2 gap-1.5 pb-2 mb-2 border-b border-ivory/10">
                {secondaryHubItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={handleMobileNavSelect}
                      aria-current={isActive ? "location" : undefined}
                      className={`min-h-[44px] px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-2 transition-colors ${
                        isActive
                          ? "border-ember bg-ember text-white font-semibold"
                          : "border-ivory/12 bg-slatebase text-ivory hover:border-ember/40"
                      }`}
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </div>

              {/* Compact Status & Utility Row */}
              <div className="flex items-center justify-between gap-1.5">
                <span className="px-2 text-[11px] font-semibold text-emberdeep truncate">
                  {activeNavLabel}
                </span>

                <div className="flex items-center gap-1 shrink-0">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    onClick={(e) => setTheme(theme === "dark" ? "light" : "dark", e)}
                    aria-label={theme === "dark" ? t("themeLight") : t("themeDark")}
                    className="w-11 h-11 rounded-xl border border-ivory/10 bg-slatebase flex items-center justify-center text-ivory"
                  >
                    <AnimatedThemeGlyph theme={theme} className="w-3.5 h-3.5" />
                  </motion.button>
                  <button
                    type="button"
                    onClick={() => setLanguage(language === "id" ? "en" : "id")}
                    aria-label={language === "id" ? "Ganti bahasa ke English" : "Switch language to Indonesian"}
                    className="min-w-[44px] h-11 px-2 rounded-xl border border-ivory/10 bg-slatebase font-mono text-[11px] font-bold text-ivory"
                  >
                    {language.toUpperCase()}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileHubOpen(false);
                      setMobileExpanded(false);
                      onOpenResume();
                    }}
                    aria-label={t("viewResume")}
                    className="h-11 px-3 rounded-xl bg-ember text-white text-[11px] font-semibold inline-flex items-center gap-1.5"
                  >
                    <FileTextIcon className="w-3.5 h-3.5" />
                    <span>CV</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 5-Slot Symmetric Floating Bottom Pill (Profil · Karya | A. | Kronik · Kontak) */}
        <nav
          aria-label={language === "id" ? "Navigasi Tab Bawah" : "Mobile Bottom Tab Bar"}
          data-mobile-nav="true"
          data-compact={mobileCompact ? "true" : "false"}
          className={`pointer-events-auto flex items-center justify-center rounded-full bg-void border border-ivory/15 shadow-lg transition-[padding,gap] duration-300 ease-out ${
            mobileCompact ? "p-1.5 gap-0" : "px-3.5 py-2 gap-2.5"
          }`}
        >
          {/* Left 2 Primary Tabs Converging Inward */}
          <motion.div
            initial={false}
            animate={{
              width: mobileCompact ? 0 : "auto",
              opacity: mobileCompact ? 0 : 1,
              x: mobileCompact ? 20 : 0,
              scale: mobileCompact ? 0.65 : 1,
            }}
            transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
            className={`flex items-center gap-2 overflow-hidden shrink-0 ${
              mobileCompact ? "pointer-events-none" : "pointer-events-auto"
            }`}
          >
            {bottomLeftItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-label={item.label}
                  title={item.label}
                  tabIndex={mobileCompact ? -1 : undefined}
                  aria-hidden={mobileCompact}
                  aria-current={isActive ? "location" : undefined}
                  onClick={handleMobileNavSelect}
                  className={`relative w-[50px] h-[44px] rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                    isActive
                      ? "bg-ember text-white shadow-sm"
                      : "text-ash hover:text-ivory"
                  }`}
                >
                  <span className="relative z-10 flex items-center justify-center">{item.icon}</span>
                </a>
              );
            })}
          </motion.div>

          {/* Center Interactive Logo Emblem */}
          <motion.button
            type="button"
            data-mobile-logo-trigger="true"
            onClick={handleCenterLogoClick}
            whileTap={{ scale: 0.91 }}
            aria-expanded={showMobileHub}
            aria-controls="mobile-hub-popover"
            aria-label={
              isScrolled
                ? mobileExpanded
                  ? language === "id"
                    ? "Ringkas navigasi bawah"
                    : "Collapse bottom navigation"
                  : language === "id"
                    ? "Buka menu navigasi dan fitur cepat"
                    : "Expand navigation and quick menu"
                : language === "id"
                  ? "Buka menu cepat Fitur, Kredensial, dan CV"
                  : "Toggle Features, Credentials & CV menu"
            }
            className={`relative z-10 w-11 h-11 rounded-full bg-ember hover:bg-emberdeep text-white flex items-center justify-center shrink-0 shadow-[0_6px_16px_-4px_rgb(37_99_235/0.55)] transition-all ${
              isSecondaryActive || showMobileHub
                ? "ring-2 ring-ember/40 ring-offset-2 ring-offset-void"
                : ""
            }`}
          >
            <BrandLogoIcon className="w-7 h-7" />
          </motion.button>

          {/* Right 2 Primary Tabs Converging Inward */}
          <motion.div
            initial={false}
            animate={{
              width: mobileCompact ? 0 : "auto",
              opacity: mobileCompact ? 0 : 1,
              x: mobileCompact ? -20 : 0,
              scale: mobileCompact ? 0.65 : 1,
            }}
            transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
            className={`flex items-center gap-2 overflow-hidden shrink-0 ${
              mobileCompact ? "pointer-events-none" : "pointer-events-auto"
            }`}
          >
            {bottomRightItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-label={item.label}
                  title={item.label}
                  tabIndex={mobileCompact ? -1 : undefined}
                  aria-hidden={mobileCompact}
                  aria-current={isActive ? "location" : undefined}
                  onClick={handleMobileNavSelect}
                  className={`relative w-[50px] h-[44px] rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                    isActive
                      ? "bg-ember text-white shadow-sm"
                      : "text-ash hover:text-ivory"
                  }`}
                >
                  <span className="relative z-10 flex items-center justify-center">{item.icon}</span>
                </a>
              );
            })}
          </motion.div>
        </nav>
      </div>
    </>
  );
}
