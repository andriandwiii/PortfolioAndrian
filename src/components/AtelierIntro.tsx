import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import { CpuIcon } from "./Icons";

interface AtelierIntroProps {
  onComplete: () => void;
}

interface GlyphSpec {
  char: string;
  serif: boolean;
  accentDot?: boolean;
  dx: number;
  dy: number;
  rotate: number;
  scaleFrom: number;
  opacityFrom: number;
  startAt: number;
  endAt: number;
}

interface StackTileSpec {
  id: string;
  stackDetail: string;
  ariaLabel: string;
  positionClass: string;
  tooltipAlignClass: string;
  baseRotate: number;
  depthFactor: number;
  surfaceClass: string;
  icon: ReactNode;
}

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

const SCATTER_PRESETS = [
  { dx: -135, dy: -66, rotate: -22, scaleFrom: 0.72, opacityFrom: 0.16 },
  { dx: -68, dy: 72, rotate: 18, scaleFrom: 0.82, opacityFrom: 0.22 },
  { dx: -20, dy: -88, rotate: -14, scaleFrom: 0.76, opacityFrom: 0.2 },
  { dx: 36, dy: 64, rotate: 24, scaleFrom: 0.74, opacityFrom: 0.18 },
  { dx: 82, dy: -74, rotate: -26, scaleFrom: 0.7, opacityFrom: 0.15 },
  { dx: 128, dy: 44, rotate: 19, scaleFrom: 0.78, opacityFrom: 0.16 },
  { dx: 76, dy: 90, rotate: -18, scaleFrom: 0.74, opacityFrom: 0.13 },
  { dx: 158, dy: -46, rotate: 25, scaleFrom: 0.68, opacityFrom: 0.14 },
  { dx: 118, dy: -94, rotate: -20, scaleFrom: 0.72, opacityFrom: 0.12 },
  { dx: 174, dy: 76, rotate: 26, scaleFrom: 0.7, opacityFrom: 0.1 },
  { dx: 198, dy: -18, rotate: -16, scaleFrom: 0.66, opacityFrom: 0.14 },
] as const;

function buildGlyphs(language: "id" | "en", isMobile: boolean): GlyphSpec[] {
  const prefix = language === "id" ? "Porto" : "Port";
  const suffix = "folio";
  const chars: { char: string; serif: boolean; accentDot?: boolean }[] = [
    ...prefix.split("").map((char) => ({ char, serif: false })),
    ...suffix.split("").map((char) => ({ char, serif: true })),
    { char: ".", serif: false, accentDot: true },
  ];

  const xScale = isMobile ? 0.34 : 1;
  const yScale = isMobile ? 0.56 : 1;

  return chars.map((entry, idx) => {
    const preset = SCATTER_PRESETS[idx % SCATTER_PRESETS.length];
    return {
      ...entry,
      dx: Math.round(preset.dx * xScale),
      dy: Math.round(preset.dy * yScale),
      rotate: preset.rotate,
      scaleFrom: preset.scaleFrom,
      opacityFrom: preset.opacityFrom,
      startAt: idx * 0.032,
      endAt: Math.min(0.42 + idx * 0.046, 0.9),
    };
  });
}

function IntroGlyph({
  spec,
  progress,
  prefersReduced,
  pointerX,
  pointerY,
  interactiveReady,
}: {
  spec: GlyphSpec;
  progress: MotionValue<number>;
  prefersReduced: boolean;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  interactiveReady: boolean;
}) {
  const x = useTransform(progress, [spec.startAt, spec.endAt], [spec.dx, 0]);
  const y = useTransform(progress, [spec.startAt, spec.endAt], [spec.dy, 0]);
  const rotate = useTransform(progress, [spec.startAt, spec.endAt], [spec.rotate, 0]);
  const scale = useTransform(progress, [spec.startAt, spec.endAt], [spec.scaleFrom, 1]);
  const opacity = useTransform(
    progress,
    [spec.startAt, Math.min(spec.endAt, spec.startAt + 0.32)],
    [spec.opacityFrom, 1]
  );

  const hoverShiftX = useTransform(pointerX, (val) => val * ((spec.dx % 24) * 0.14));
  const hoverShiftY = useTransform(pointerY, (val) => val * ((spec.dy % 20) * 0.14));

  const glyphClasses = spec.accentDot
    ? "font-display font-extrabold text-ember"
    : spec.serif
      ? "font-serif italic font-normal text-emberdeep"
      : "font-display font-extrabold text-ivory";

  if (prefersReduced) {
    return (
      <span className={`inline-block ${glyphClasses} ${spec.char === "f" ? "pl-[0.04em]" : ""}`}>
        {spec.char}
      </span>
    );
  }

  return (
    <motion.span
      style={{ x, y, rotate, scale, opacity }}
      className={`inline-block will-change-transform ${glyphClasses} ${spec.char === "f" ? "pl-[0.04em]" : ""}`}
    >
      <motion.span
        style={interactiveReady ? { x: hoverShiftX, y: hoverShiftY } : undefined}
        whileHover={{ y: -8, scale: 1.07 }}
        transition={{ type: "spring", stiffness: 420, damping: 24 }}
        className="inline-block"
      >
        {spec.char}
      </motion.span>
    </motion.span>
  );
}

function FloatingStackTile({
  tile,
  index,
  isSelected,
  onSelect,
  pointerX,
  pointerY,
  prefersReduced,
}: {
  tile: StackTileSpec;
  index: number;
  isSelected: boolean;
  onSelect: (tile: StackTileSpec) => void;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  prefersReduced: boolean;
}) {
  const px = useTransform(pointerX, (v) => v * tile.depthFactor);
  const py = useTransform(pointerY, (v) => v * tile.depthFactor);

  return (
    <motion.div
      style={prefersReduced ? undefined : { x: px, y: py }}
      initial={
        prefersReduced
          ? { opacity: 1 }
          : { opacity: 0, scale: 0.72, y: 18 }
      }
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.1 + index * 0.09, ease: EASE_OUT_EXPO }}
      className={`absolute z-20 ${tile.positionClass}`}
    >
      <motion.button
        type="button"
        data-intro-tile={tile.id}
        onClick={() => onSelect(tile)}
        onMouseEnter={() => onSelect(tile)}
        initial={prefersReduced ? { rotate: tile.baseRotate } : { rotate: tile.baseRotate * 1.5 }}
        animate={{ rotate: tile.baseRotate }}
        whileHover={prefersReduced ? undefined : { scale: 1.1, rotate: 0, y: -4 }}
        whileTap={prefersReduced ? undefined : { scale: 0.94, y: 3 }}
        transition={{ type: "spring", stiffness: 360, damping: 22 }}
        aria-label={tile.ariaLabel}
        aria-pressed={isSelected}
        className={`relative w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center transition-shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ember ${tile.surfaceClass} ${
          isSelected ? "ring-2 ring-ember ring-offset-2 ring-offset-void" : ""
        }`}
      >
        {tile.icon}
      </motion.button>

      <AnimatePresence>
        {isSelected && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 2, scale: 0.95 }}
            transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
            className={`hidden sm:block pointer-events-none absolute top-full mt-2.5 whitespace-nowrap px-2.5 py-1 rounded-lg border border-ivory/15 bg-paperlight text-[10px] font-mono font-semibold text-ivory shadow-sm ${tile.tooltipAlignClass}`}
          >
            {tile.stackDetail}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function AtelierIntro({ onComplete }: AtelierIntroProps) {
  const { language, t } = useLanguage();
  const prefersReduced = Boolean(useReducedMotion());
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? Boolean(window.matchMedia?.("(max-width: 639px)").matches) : false
  );
  const [assembledReady, setAssembledReady] = useState(prefersReduced);
  const [activeTile, setActiveTile] = useState<StackTileSpec | null>(null);
  const [isExiting, setIsExiting] = useState(false);

  const progressMv = useMotionValue(prefersReduced ? 1 : 0);
  const scaleXProgress = useSpring(progressMv, { stiffness: 260, damping: 32, mass: 0.35 });
  const counterRef = useRef<HTMLSpanElement>(null);
  const finishedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const rawPointerX = useMotionValue(0);
  const rawPointerY = useMotionValue(0);
  const pointerX = useSpring(rawPointerX, { stiffness: 120, damping: 22 });
  const pointerY = useSpring(rawPointerY, { stiffness: 120, damping: 22 });

  const triggerExit = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    progressMv.set(1);
    if (counterRef.current) {
      counterRef.current.textContent = "100";
    }
    setAssembledReady(true);
    setIsExiting(true);
  }, [progressMv]);

  useEffect(() => {
    const mq = window.matchMedia?.("(max-width: 639px)");
    if (!mq) return;
    const sync = () => setIsMobile(mq.matches);
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  // Prevent browser scroll restoration or stale URL #hash from leaving the user down the page after intro
  useEffect(() => {
    const resetToTopInstant = () => {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      if (window.location.hash) {
        window.history.replaceState(
          null,
          "",
          window.location.pathname + window.location.search
        );
      }
      const html = document.documentElement;
      const prevBehavior = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";
      window.scrollTo(0, 0);
      html.scrollTop = 0;
      document.body.scrollTop = 0;
      html.style.scrollBehavior = prevBehavior;
    };

    resetToTopInstant();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("load", resetToTopInstant);
    window.addEventListener("pageshow", resetToTopInstant);

    return () => {
      window.removeEventListener("load", resetToTopInstant);
      window.removeEventListener("pageshow", resetToTopInstant);
      resetToTopInstant();
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Ensure exit completes even if tab loses focus during transition
  useEffect(() => {
    if (!isExiting) return;
    const fallback = window.setTimeout(() => {
      onCompleteRef.current();
    }, 650);
    return () => window.clearTimeout(fallback);
  }, [isExiting]);

  // Allow keyboard Escape to skip directly to Hero
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        triggerExit();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [triggerExit]);

  // Smooth loading progression tied to font readiness + 2.45s visual assembly cadence
  useEffect(() => {
    if (prefersReduced) {
      if (counterRef.current) counterRef.current.textContent = "100";
      const tShort = window.setTimeout(triggerExit, 220);
      return () => window.clearTimeout(tShort);
    }

    let rafId = 0;
    let holdTimer = 0;
    let fontsLoaded = false;
    let assembledMark = false;
    const TOTAL_MS = 2450;
    const HOLD_AT_COMPLETE_MS = 340;
    const start = performance.now();

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        fontsLoaded = true;
      });
    } else {
      fontsLoaded = true;
    }

    const tick = (now: number) => {
      if (finishedRef.current) return;
      const elapsed = now - start;
      const linearT = Math.min(elapsed / TOTAL_MS, 1);
      let val =
        linearT < 0.5
          ? 4 * linearT * linearT * linearT
          : 1 - Math.pow(-2 * linearT + 2, 3) / 2;

      if (!fontsLoaded && val > 0.93 && elapsed < 3300) {
        val = 0.93;
      }

      progressMv.set(val);

      if (counterRef.current) {
        counterRef.current.textContent = String(Math.min(100, Math.round(val * 100))).padStart(3, "0");
      }

      if (!assembledMark && val >= 0.72) {
        assembledMark = true;
        setAssembledReady(true);
      }

      if (val >= 0.999 && (fontsLoaded || elapsed >= 3300)) {
        progressMv.set(1);
        if (counterRef.current) counterRef.current.textContent = "100";
        holdTimer = window.setTimeout(triggerExit, HOLD_AT_COMPLETE_MS);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (holdTimer) window.clearTimeout(holdTimer);
    };
  }, [prefersReduced, progressMv, triggerExit]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    rawPointerX.set(nx);
    rawPointerY.set(ny);
  };

  const stackTiles: StackTileSpec[] = [
    {
      id: "ts-nextjs",
      stackDetail: "Next.js & TypeScript · Full-Stack Web",
      ariaLabel: "Next.js dan TypeScript",
      positionClass: "top-[10%] left-[6%] sm:top-[13%] sm:left-[11%]",
      tooltipAlignClass: "left-0",
      baseRotate: -11,
      depthFactor: 14,
      surfaceClass:
        "bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8] text-white border border-white/30 shadow-[0_6px_0_#1E3A8A,0_16px_28px_-8px_rgba(37,99,235,0.45)]",
      icon: (
        <span className="font-display font-extrabold text-sm sm:text-base tracking-tight select-none">
          TS
        </span>
      ),
    },
    {
      id: "react-native",
      stackDetail: "React & React Native · Web & Mobile",
      ariaLabel: "React dan React Native",
      positionClass: "top-[11%] right-[6%] sm:top-[14%] sm:right-[11%]",
      tooltipAlignClass: "right-0",
      baseRotate: 10,
      depthFactor: -16,
      surfaceClass:
        "bg-gradient-to-br from-[#1E293B] to-[#0F172A] text-[#93C5FD] border border-[#60A5FA]/35 shadow-[0_6px_0_#020617,0_16px_28px_-8px_rgba(15,23,42,0.4)]",
      icon: (
        <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      ),
    },
    {
      id: "iot-ai",
      stackDetail: "ESP32 IoT · FastAPI & YOLOv11s AI",
      ariaLabel: "IoT ESP32 dan Visi AI",
      positionClass: "bottom-[19%] left-[6%] sm:bottom-[21%] sm:left-[14%]",
      tooltipAlignClass: "left-0",
      baseRotate: 9,
      depthFactor: -13,
      surfaceClass:
        "bg-gradient-to-br from-[#1E40AF] to-[#1E3A8A] text-white border border-white/20 shadow-[0_6px_0_#172554,0_16px_28px_-8px_rgba(30,58,138,0.42)]",
      icon: <CpuIcon className="w-6 h-6 sm:w-7 sm:h-7" />,
    },
    {
      id: "backend-sql",
      stackDetail: "Express.js · MySQL & RESTful API",
      ariaLabel: "Express.js dan Basis Data MySQL",
      positionClass: "bottom-[18%] right-[6%] sm:bottom-[22%] sm:right-[14%]",
      tooltipAlignClass: "right-0",
      baseRotate: -10,
      depthFactor: 15,
      surfaceClass:
        "bg-paperlight text-emberdeep border border-ivory/15 shadow-[0_6px_0_rgb(var(--c-ivory)/0.14),0_16px_28px_-8px_rgb(var(--c-ivory)/0.16)]",
      icon: (
        <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
          <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
        </svg>
      ),
    },
  ];

  const glyphs = buildGlyphs(language, isMobile);

  return (
    <motion.div
      data-intro-overlay="true"
      aria-label={language === "id" ? "Animasi pembuka portofolio" : "Portfolio opening animation"}
      onPointerMove={handlePointerMove}
      initial={{ opacity: 1, y: 0 }}
      animate={isExiting ? { opacity: 0, y: -32 } : { opacity: 1, y: 0 }}
      transition={{ duration: 0.48, ease: EASE_OUT_EXPO }}
      onAnimationComplete={() => {
        if (isExiting) {
          onCompleteRef.current();
        }
      }}
      className="no-print fixed inset-0 z-[100] w-full h-[100dvh] flex flex-col justify-between bg-void text-ivory px-4 sm:px-8 pt-6 sm:pt-8 pb-5 sm:pb-7 overflow-hidden select-none"
    >
      {/* Pre-rendered grain layer placed inside an absolute wrapper so fixed inset-0 stays pinned */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="w-full h-full bg-texture-noise" />
      </div>
      {/* Subtle Architectural Blueprint Grid & Centered Cobalt Focal Wash */}
      <div
        aria-hidden="true"
        style={{
          maskImage: "radial-gradient(ellipse 72% 65% at 50% 48%, rgba(0,0,0,1) 20%, transparent 92%)",
          WebkitMaskImage: "radial-gradient(ellipse 72% 65% at 50% 48%, rgba(0,0,0,1) 20%, transparent 92%)",
        }}
        className="pointer-events-none absolute inset-0 bg-texture-grid"
      />
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 58% 44% at 50% 48%, rgb(var(--c-ember) / 0.095), transparent 72%)",
        }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Tactile Corner 3D Stack Tiles */}
      {stackTiles.map((tile, idx) => (
        <FloatingStackTile
          key={tile.id}
          tile={tile}
          index={idx}
          isSelected={activeTile?.id === tile.id}
          onSelect={(chosen) => setActiveTile(chosen)}
          pointerX={pointerX}
          pointerY={pointerY}
          prefersReduced={prefersReduced}
        />
      ))}

      {/* Center Typographic Assembly Stage */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-2">
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="flex flex-col items-center gap-1 mb-3 sm:mb-4"
        >
          <div className="inline-flex items-center gap-3">
            <span className="w-6 sm:w-10 h-px bg-ivory/20" aria-hidden="true" />
            <span className="font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.22em] text-ash uppercase">
              {t("introEyebrow")}
            </span>
            <span className="w-6 sm:w-10 h-px bg-ivory/20" aria-hidden="true" />
          </div>
          <span className="font-mono text-[10px] text-emberdeep font-semibold tracking-[0.18em]">
            2026
          </span>
        </motion.div>

        {/* Scattered-to-Assembled Bilingual Two-Typeface Wordmark */}
        <div
          aria-label={language === "id" ? "Portofolio." : "Portfolio."}
          className="relative inline-flex items-baseline justify-center text-[clamp(2.85rem,9.5vw,6.25rem)] leading-[1.02] tracking-[-0.03em] py-2"
        >
          {glyphs.map((spec, idx) => (
            <IntroGlyph
              key={`${language}-${idx}-${spec.char}-${isMobile ? "m" : "d"}`}
              spec={spec}
              progress={progressMv}
              prefersReduced={prefersReduced}
              pointerX={pointerX}
              pointerY={pointerY}
              interactiveReady={assembledReady}
            />
          ))}

          {/* Precision Cobalt Brush Accent Sweeping Beneath Assembled Wordmark */}
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={assembledReady ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.52, ease: EASE_OUT_EXPO }}
            style={{ transformOrigin: "left center" }}
            className="absolute right-[0.06em] bottom-0 h-[3px] sm:h-[4px] w-[42%] rounded-full bg-ember/45"
          />
        </div>

        {/* Author Signature Settling Right Below Wordmark */}
        <motion.p
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={assembledReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="mt-5 sm:mt-6 text-xs sm:text-sm font-semibold text-ivory/90 tracking-wide"
        >
          {t("introRole")}
        </motion.p>
      </div>

      {/* Bottom Precision Loading Rail & Interactive Telemetry Readout */}
      <div className="relative z-20 w-full max-w-2xl mx-auto pb-2 sm:pb-4">
        <div className="flex items-center justify-between gap-3 text-[10px] sm:text-[11px] font-mono tracking-[0.14em] uppercase mb-2.5">
          <span data-intro-status="true" className="text-ash truncate">
            {activeTile ? `STACK · ${activeTile.stackDetail}` : t("introLoading")}
          </span>
          <span
            ref={counterRef}
            data-intro-counter="true"
            className="tabular-nums font-semibold text-emberdeep shrink-0"
          >
            {prefersReduced ? "100" : "000"}
          </span>
        </div>

        <div className="h-[2.5px] w-full rounded-full bg-ivory/10 overflow-hidden">
          <motion.div
            style={{ scaleX: prefersReduced ? 1 : scaleXProgress, transformOrigin: "left center" }}
            className="h-full w-full rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#3B82F6]"
          />
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-2 text-[10px] font-mono text-ash">
          <span>{t("introHint")}</span>
          <span aria-hidden="true" className="text-ivory/25">·</span>
          <button
            type="button"
            data-intro-skip="true"
            onClick={triggerExit}
            className="min-h-[44px] px-2 -my-2 inline-flex items-center font-mono text-[10px] uppercase tracking-[0.12em] text-ash hover:text-emberdeep underline decoration-ivory/25 underline-offset-4 transition-colors"
          >
            {t("introSkip")}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
