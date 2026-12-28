import { useEffect, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { socialLinks } from "../data/portfolio";
import {
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  MoonIcon,
  SunIcon,
} from "./Icons";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export default function FooterBar() {
  const { language, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [brandHovered, setBrandHovered] = useState(false);
  const [copied, setCopied] = useState(false);
  const [wibTime, setWibTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setWibTime(formatted);
      } catch {
        setWibTime("--:--");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 15000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(socialLinks.email);
      setCopied(true);
      toast.success(t("emailCopied"));
      setTimeout(() => setCopied(false), 2400);
    } catch {
      toast.error(socialLinks.email);
    }
  };

  const navLinks = [
    { id: "intro", label: t("navIntro"), href: "#intro" },
    { id: "work", label: t("navWork"), href: "#work" },
    { id: "about", label: t("navAbout"), href: "#about" },
    { id: "chronicle", label: t("navJourney"), href: "#chronicle" },
    { id: "credentials", label: t("navCredentials"), href: "#credentials" },
  ];

  const socialButtons: { name: string; href: string; label: string; icon: ReactNode }[] = [
    {
      name: "GitHub",
      href: socialLinks.github,
      label: "GitHub (@andriandwiii)",
      icon: <GitHubIcon className="w-[18px] h-[18px]" />,
    },
    {
      name: "LinkedIn",
      href: socialLinks.linkedin,
      label: "LinkedIn (Andrian Dwi Saputra)",
      icon: <LinkedInIcon className="w-[18px] h-[18px]" />,
    },
    {
      name: "Instagram",
      href: socialLinks.instagram,
      label: "Instagram (@andriandwiiii)",
      icon: <InstagramIcon className="w-[18px] h-[18px]" />,
    },
    {
      name: "Email",
      href: `mailto:${socialLinks.email}`,
      label: `Email (${socialLinks.email})`,
      icon: <MailIcon className="w-[18px] h-[18px]" />,
    },
  ];

  return (
    <footer className="no-print w-full bg-slatebase bg-texture-dots bg-texture-noise pt-8 sm:pt-12 pb-28 lg:pb-14 px-4 sm:px-8 border-t border-ivory/10 overflow-x-clip">
      <div className="relative z-10 max-w-[1320px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="rounded-[28px] bg-paperlight border border-ivory/10 shadow-md lg:shadow-[0_20px_50px_-20px_rgb(15_23_42/0.12)] px-6 py-7 sm:px-10 sm:py-9"
        >
          {/* Top Row: Brand Wordmark, Glide Nav Links, Rounded Square Social Tiles */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            {/* Brand Wordmark with interactive cobalt accent dot */}
            <motion.a
              href="#intro"
              onMouseEnter={() => setBrandHovered(true)}
              onMouseLeave={() => setBrandHovered(false)}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-baseline font-display font-extrabold text-2xl sm:text-[28px] tracking-[-0.03em] text-ivory self-start lg:self-auto min-h-[44px]"
            >
              <span>Andrian</span>
              <motion.span
                aria-hidden="true"
                animate={
                  brandHovered
                    ? { scale: [1, 1.45, 1.15], y: [0, -4, 0] }
                    : { scale: 1, y: 0 }
                }
                transition={{ duration: 0.38, ease: EASE_OUT_EXPO }}
                className="inline-block w-2 h-2 rounded-full bg-ember ml-1 mb-0.5"
              />
            </motion.a>

            {/* Center Horizontal Nav with Shared Hover Glide Pill */}
            <nav
              aria-label={language === "id" ? "Navigasi Footer" : "Footer Navigation"}
              onMouseLeave={() => setHoveredNav(null)}
              className="flex flex-wrap items-center gap-1 sm:gap-1.5"
            >
              {navLinks.map((item) => {
                const isHover = hoveredNav === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    onMouseEnter={() => setHoveredNav(item.id)}
                    onFocus={() => setHoveredNav(item.id)}
                    onBlur={() => setHoveredNav(null)}
                    whileTap={{ scale: 0.96 }}
                    className="relative px-3.5 py-2.5 min-h-[44px] inline-flex items-center rounded-xl text-sm font-medium text-ivory/85 hover:text-emberdeep transition-colors"
                  >
                    {isHover && (
                      <motion.span
                        layoutId="footer-nav-hover-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-ember/10"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </motion.a>
                );
              })}
            </nav>

            {/* Right Exclusive Social Tiles */}
            <div className="flex flex-wrap items-center gap-2.5">
              {socialButtons.map((item, idx) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  aria-label={item.label}
                  title={item.label}
                  target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={item.href.startsWith("mailto:") ? undefined : "noreferrer"}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 + idx * 0.05, ease: EASE_OUT_EXPO }}
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.93 }}
                  className="w-11 h-11 rounded-xl border border-ivory/15 bg-void hover:border-ember/60 hover:text-emberdeep hover:shadow-[0_8px_20px_-8px_rgb(37_99_235/0.35)] text-ivory flex items-center justify-center transition-colors"
                >
                  {item.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Animated Hairline Divider */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT_EXPO }}
            style={{ transformOrigin: "left center" }}
            className="h-px w-full bg-ivory/10 my-6 sm:my-7"
          />

          {/* Bottom Row: Copyright, Copy Email, Theme Toggle, Back to Top */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs sm:text-[13px] text-ash">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>© {new Date().getFullYear()} Andrian Dwi Saputra.</span>
              <span className="text-ivory/25" aria-hidden="true">·</span>
              <span>
                Madiun <strong className="font-mono text-ivory/90 tabular-nums">{wibTime}</strong> WIB
              </span>
            </p>

            <div className="flex flex-wrap items-center gap-2 sm:gap-5">
              <motion.button
                type="button"
                onClick={handleCopyEmail}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-1.5 py-2 px-2.5 min-h-[44px] rounded-lg hover:bg-slatebase text-ash hover:text-emberdeep transition-colors font-medium"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      transition={{ duration: 0.18 }}
                      className="inline-flex items-center gap-1.5 text-volt font-semibold"
                    >
                      <CheckIcon className="w-3.5 h-3.5" />
                      <span>{language === "id" ? "Email Disalin" : "Email Copied"}</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      transition={{ duration: 0.18 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <CopyIcon className="w-3.5 h-3.5" />
                      <span>{t("copyEmail")}</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              <motion.button
                type="button"
                onClick={toggleTheme}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-1.5 py-2 px-2.5 min-h-[44px] rounded-lg hover:bg-slatebase text-ash hover:text-ivory transition-colors font-medium"
              >
                <motion.span
                  key={theme}
                  initial={{ rotate: -135, scale: 0.6, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  transition={{ duration: 0.68, ease: EASE_OUT_EXPO }}
                >
                  {theme === "dark" ? (
                    <SunIcon className="w-3.5 h-3.5" />
                  ) : (
                    <MoonIcon className="w-3.5 h-3.5" />
                  )}
                </motion.span>
                <span>{theme === "dark" ? t("themeLight") : t("themeDark")}</span>
              </motion.button>

              <motion.a
                href="#intro"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-1.5 py-2 px-2.5 min-h-[44px] rounded-lg hover:bg-slatebase text-ash hover:text-emberdeep transition-colors font-medium"
              >
                <span>{t("backToTop")}</span>
                <span aria-hidden="true">↑</span>
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
