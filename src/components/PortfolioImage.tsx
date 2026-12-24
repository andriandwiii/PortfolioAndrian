import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { IMAGE_DIMENSIONS } from "../data/portfolio";

interface PortfolioImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  width?: number;
  height?: number;
  loading?: "eager" | "lazy";
  priority?: boolean;
  wipeDirection?: "left" | "up";
}

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export default function PortfolioImage({
  src,
  alt,
  className = "w-full h-full object-cover",
  wrapperClassName = "w-full h-full",
  width,
  height,
  loading = "lazy",
  priority = false,
  wipeDirection = "left",
}: PortfolioImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [wipeDone, setWipeDone] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" && Boolean(window.matchMedia?.("(min-width: 1024px)").matches)
  );
  const imgRef = useRef<HTMLImageElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia?.("(min-width: 1024px)");
    if (!mq) return;
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  useEffect(() => {
    setFailed(false);
    setLoaded(false);
    setWipeDone(false);
  }, [src]);

  useLayoutEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  useEffect(() => {
    if (!loaded) return;
    if (prefersReduced) {
      setWipeDone(true);
      return;
    }
    const timer = setTimeout(() => setWipeDone(true), 650);
    return () => clearTimeout(timer);
  }, [loaded, prefersReduced]);

  const dims = IMAGE_DIMENSIONS[src];
  const resolvedWidth = width ?? dims?.width;
  const resolvedHeight = height ?? dims?.height;

  const isIntrinsicFlow =
    !wrapperClassName.includes("h-full") &&
    !className.includes("h-full") &&
    Boolean(resolvedWidth && resolvedHeight);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${wrapperClassName} min-h-[160px] flex flex-col items-center justify-center p-4 text-center bg-slatebase border border-ivory/15 text-ash font-mono text-xs`}
      >
        <span className="text-ember font-bold uppercase tracking-wider mb-1">
          IMAGE UNAVAILABLE
        </span>
        <span className="max-w-xs line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <span
      aria-busy={!loaded}
      style={
        !loaded && isIntrinsicFlow && resolvedWidth && resolvedHeight
          ? { aspectRatio: `${resolvedWidth} / ${resolvedHeight}` }
          : undefined
      }
      className={`relative block overflow-hidden bg-slateelev ${wrapperClassName}`}
    >
      {/* Skeleton loading surface until media completes */}
      <AnimatePresence>
        {!loaded && (
          <motion.span
            key={`skeleton-${src}`}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.25, ease: "easeOut" }}
            aria-hidden="true"
            className="skeleton-shimmer pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 p-4"
          >
            <span className="w-12 h-1 rounded-full bg-ember/35" />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ash/85">
              Loading Visual
            </span>
          </motion.span>
        )}
      </AnimatePresence>

      {/* Directional wipe curtain: 0.6s + Cobalt edge glow on desktop; lightweight 0.5s flat beam on mobile */}
      <AnimatePresence>
        {loaded && !wipeDone && !prefersReduced && (
          <motion.span
            key={`wipe-${src}`}
            aria-hidden="true"
            initial={wipeDirection === "up" ? { y: "0%" } : { x: "0%" }}
            animate={wipeDirection === "up" ? { y: "-105%" } : { x: "105%" }}
            exit={{ opacity: 0 }}
            transition={{ duration: isDesktop ? 0.6 : 0.5, ease: EASE_OUT_EXPO }}
            className="pointer-events-none absolute inset-0 z-20 bg-slateelev"
          >
            <span
              className={
                wipeDirection === "up"
                  ? "absolute inset-x-0 bottom-0 h-[2px] bg-ember lg:shadow-[0_0_12px_rgb(var(--c-ember)/0.55)]"
                  : "absolute inset-y-0 left-0 w-[2px] bg-ember lg:shadow-[0_0_12px_rgb(var(--c-ember)/0.55)]"
              }
            />
          </motion.span>
        )}
      </AnimatePresence>

      {/* Desktop uses scale settle (1.04 -> 1); mobile uses GPU-cheap opacity fade */}
      <motion.span
        key={`frame-${src}`}
        initial={
          prefersReduced
            ? false
            : isDesktop
              ? { scale: 1.04 }
              : { opacity: 0.85 }
        }
        animate={
          isDesktop
            ? { scale: loaded ? 1 : 1.04, opacity: 1 }
            : { opacity: loaded ? 1 : 0.85 }
        }
        transition={{
          duration: prefersReduced ? 0 : isDesktop ? 0.6 : 0.35,
          ease: isDesktop ? EASE_OUT_EXPO : "easeOut",
        }}
        className={`block ${wrapperClassName.includes("h-full") ? "w-full h-full" : "w-full"}`}
      >
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={resolvedWidth}
          height={resolvedHeight}
          loading={priority ? "eager" : loading}
          decoding="async"
          {...(priority ? { fetchPriority: "high" } : {})}
          onLoad={() => setLoaded(true)}
          onError={() => {
            setFailed(true);
            setLoaded(true);
          }}
          className={className}
        />
      </motion.span>
    </span>
  );
}
