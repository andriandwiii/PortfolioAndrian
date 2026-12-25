import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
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

