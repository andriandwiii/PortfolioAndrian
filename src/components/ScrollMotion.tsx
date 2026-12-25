import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export function useDesktopScrollMotion() {
  const prefersReduced = Boolean(useReducedMotion());
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.("(min-width: 1024px)");
    if (!mq) return;
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  return {
    isDesktop,
    prefersReduced,
    enableParallax: isDesktop && !prefersReduced,
  };
}

interface KineticHeadlineProps {
  prefix: string;
  accent: string;
  className?: string;
  accentClassName?: string;
}

/** Masked word-by-word upward editorial typography reveal driven by unclipped heading visibility. */
export function KineticHeadline({
  prefix,
  accent,
  className = "",
  accentClassName = "font-serif italic font-normal text-emberdeep",
}: KineticHeadlineProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const headingRef = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(headingRef, { once: true, amount: "some" });
  const prefixWords = prefix.trim().split(/\s+/).filter(Boolean);
  const accentWords = accent.trim().split(/\s+/).filter(Boolean);

  if (prefersReduced) {
    return (
      <h2 className={className}>
        {prefix} <span className={accentClassName}>{accent}</span>
      </h2>
    );
  }

  let wordIdx = 0;

  return (
    <h2 ref={headingRef} className={className}>
      {prefixWords.map((word) => {
        const idx = wordIdx++;
        const delay = Math.min(idx * 0.04, 0.28);
        return (
          <span
            key={`p-${idx}-${word}`}
            className="inline-block overflow-hidden align-bottom pt-[0.14em] -mt-[0.14em] pb-[0.28em] -mb-[0.28em]"
          >
            <motion.span
              initial={{ y: "120%", opacity: 0 }}
              animate={isInView ? { y: "0%", opacity: 1 } : { y: "120%", opacity: 0 }}
              transition={{ duration: 0.56, delay, ease: EASE_OUT_EXPO }}
              className="inline-block will-change-transform"
            >
              {word}
            </motion.span>
            {"\u00A0"}
          </span>
        );
      })}
      <span className={accentClassName}>
        {accentWords.map((word, aIdx) => {
          const idx = wordIdx++;
          const delay = Math.min(idx * 0.04, 0.34);
          const isLast = aIdx === accentWords.length - 1;
          return (
            <span
              key={`a-${idx}-${word}`}
              className="inline-block overflow-hidden align-bottom pt-[0.14em] -mt-[0.14em] pb-[0.28em] -mb-[0.28em] pr-[0.12em] -mr-[0.1em]"
            >
              <motion.span
                initial={{ y: "120%", opacity: 0 }}
                animate={isInView ? { y: "0%", opacity: 1 } : { y: "120%", opacity: 0 }}
                transition={{ duration: 0.6, delay, ease: EASE_OUT_EXPO }}
                className="inline-block will-change-transform"
              >
                {word}
              </motion.span>
              {!isLast ? "\u00A0" : ""}
            </span>
          );
        })}
      </span>
    </h2>
  );
}

interface SectionWatermarkProps {
  indexLabel: string;
  invert?: boolean;
}

/** Architectural index numeral with gentle linear scroll glide on large viewports. */
export function SectionWatermark({ indexLabel, invert = false }: SectionWatermarkProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { enableParallax } = useDesktopScrollMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [14, -14]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none select-none hidden lg:block absolute top-10 right-8 z-0 overflow-hidden"
    >
      <motion.span
        style={enableParallax ? { x } : undefined}
        className={`block font-display font-extrabold text-[10rem] xl:text-[12rem] leading-none tracking-[-0.06em] ${
          invert ? "text-white/[0.06]" : "text-ivory/[0.032]"
        }`}
      >
        {indexLabel}
      </motion.span>
    </div>
  );
}

