import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useTheme } from "../context/ThemeContext";
import { useLanguage } from "../context/LanguageContext";
import { socialLinks } from "../data/portfolio";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MoonIcon,
  SunIcon,
} from "./Icons";

export default function ContactStudio() {
  const { language, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [topic, setTopic] = useState("Full-Stack Web");
  const [message, setMessage] = useState("");
  const [wibTime, setWibTime] = useState("");

  const topics =
    language === "id"
      ? ["Full-Stack Web", "Mobile App", "IoT & AI", "Peluang Kerja / Magang"]
      : ["Full-Stack Web", "Mobile App", "IoT & AI", "Full-Time / Contract"];

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(now);
        setWibTime(formatted);
      } catch {
        setWibTime("--:--:--");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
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

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !message.trim()) {
      toast.error(
        language === "id"
          ? "Mohon isi nama dan pesan Anda terlebih dahulu."
          : "Please enter your name and brief message first."
      );
      return;
    }

    const subject = encodeURIComponent(`[Portfolio V2 · ${topic}] Inquiry from ${senderName.trim()}`);
    const body = encodeURIComponent(
      `Halo Andrian,\n\nNama: ${senderName.trim()}\nTopik: ${topic}\n\nPesan:\n${message.trim()}\n`
    );

    window.location.href = `mailto:${socialLinks.email}?subject=${subject}&body=${body}`;
    toast.success(
      language === "id"
        ? "Membuka aplikasi email dengan draf siap kirim."
        : "Opening your email client with a pre-filled draft."
    );
  };

  const socialCards = [
    {
      name: "LinkedIn",
      handle: "andrian-dwi-0250a3407",
      href: socialLinks.linkedin,
      icon: <LinkedInIcon className="w-4 h-4" />,
    },
    {
      name: "GitHub",
      handle: "@andriandwiii",
      href: socialLinks.github,
      icon: <GitHubIcon className="w-4 h-4" />,
    },
    {
      name: "Email",
      handle: socialLinks.email,
      href: `mailto:${socialLinks.email}`,
      icon: <MailIcon className="w-4 h-4" />,
    },
    {
      name: "Instagram",
      handle: "Instagram",
      href: socialLinks.instagram,
      icon: <ArrowUpRightIcon className="w-4 h-4" />,
    },
    {
      name: "Threads",
      handle: "Threads",
      href: socialLinks.threads,
      icon: <ArrowUpRightIcon className="w-4 h-4" />,
    },
    {
      name: "Facebook",
      handle: "Facebook",
      href: socialLinks.facebook,
      icon: <ArrowUpRightIcon className="w-4 h-4" />,
    },
  ];

  return (
    <footer
      id="contact"
      className="no-print w-full pt-14 sm:pt-20 md:pt-28 pb-8 sm:pb-10 bg-void bg-atelier-grid text-ivory"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Main Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 pb-12 sm:pb-16 border-b border-ivory/15">
          {/* Left Column: Headline, Quick Copy & Social Directory */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-ember mb-3">
                {t("contactEyebrow")}
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.05] text-ivory mb-5">
                {t("contactTitlePre")}{" "}
                <span className="font-serif italic font-normal text-ember">
                  {t("contactTitleAccent")}
                </span>
              </h2>
              <p className="text-base text-ash leading-relaxed max-w-xl mb-8">
                {t("contactSub")}
              </p>

              {/* Quick Email Console */}
              <div className="border border-ivory/20 bg-slatebase p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-ash">
                    DIRECT DISPATCH
                  </p>
                  <p className="font-mono text-sm sm:text-base text-ivory font-semibold mt-0.5">
                    {socialLinks.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-ember hover:bg-ivory text-void font-mono text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
                >
                  {copied ? (
                    <>
                      <CheckIcon className="w-3.5 h-3.5" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="w-3.5 h-3.5" />
                      <span>{t("copyEmail")}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Directory Matrix */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
              {socialCards.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group border border-ivory/12 hover:border-ember bg-slatebase/70 p-3.5 flex items-center justify-between gap-2 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="font-display font-bold text-sm text-ivory group-hover:text-ember transition-colors">
                      {item.name}
                    </p>
                    <p className="font-mono text-[10px] text-ash truncate mt-0.5">
                      {item.handle}
                    </p>
                  </div>
                  <span className="text-ash group-hover:text-ember transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0">
                    {item.icon}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Quick Inquiry Composer */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleComposeSubmit}
              className="border border-ivory/15 bg-slatebase p-4 sm:p-8 space-y-5"
            >
              <div className="flex items-center justify-between pb-4 border-b border-ivory/10">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-ivory font-semibold">
                  QUICK BRIEF COMPOSER
                </span>
                <span className="w-2 h-2 rounded-full bg-volt" />
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[11px] uppercase tracking-wider text-ash mb-2"
                >
                  {t("formName")}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder={language === "id" ? "Contoh: Budi Santoso" : "e.g. Alex Morgan"}
                  className="w-full px-4 py-3 bg-void border border-ivory/15 focus:border-ember text-sm text-ivory placeholder:text-ash/50 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-ash mb-2">
                  {t("formTopic")}
                </span>
                <div className="flex flex-wrap gap-2">
                  {topics.map((item) => {
                    const active = topic === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`px-3 py-1.5 font-mono text-xs border transition-colors ${
                          active
                            ? "border-ember bg-ember text-void font-bold"
                            : "border-ivory/15 bg-void text-ash hover:text-ivory"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-msg"
                  className="block font-mono text-[11px] uppercase tracking-wider text-ash mb-2"
                >
                  {t("formMessage")}
                </label>
                <textarea
                  id="contact-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    language === "id"
                      ? "Ceritakan proyek, peran, atau kebutuhan sistem Anda..."
                      : "Tell me about your project, role, or engineering needs..."
                  }
                  className="w-full px-4 py-3 bg-void border border-ivory/15 focus:border-ember text-sm text-ivory placeholder:text-ash/50 focus:outline-none resize-none transition-colors"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <span className="font-mono text-[11px] text-ash">{t("formHint")}</span>
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-ivory hover:bg-ember text-void font-mono text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
                >
                  <span>{t("formSend")}</span>
                  <ArrowUpRightIcon className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Architectural Footer Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-ash text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} Andrian Dwi Saputra, A.Md.Kom. · {t("rights")}
          </p>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2.5 sm:gap-5">
            <span>
              {t("localTime")}: <strong className="text-ivory tabular-nums">{wibTime}</strong>
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-ivory/15 hover:border-ember text-ivory hover:text-ember transition-colors"
            >
              {theme === "dark" ? (
                <>
                  <SunIcon className="w-3.5 h-3.5" />
                  <span>{t("themeLight")}</span>
                </>
              ) : (
                <>
                  <MoonIcon className="w-3.5 h-3.5" />
                  <span>{t("themeDark")}</span>
                </>
              )}
            </button>
            <a
              href="#intro"
              className="px-3 py-1.5 border border-ivory/15 hover:border-ember text-ivory hover:text-ember transition-colors"
            >
              ↑ {t("backToTop")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

