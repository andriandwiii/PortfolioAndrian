import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface HeroPortraitBrushProps {
  hoverSrc?: string;
  naturalWidth?: number;
  naturalHeight?: number;
  ariaLabel: string;
}

/**
 * Interactive radial lens spotlight reveal over the Hero portrait.
 * Follows the pointer with damped spring smoothing and a subtle perimeter halo,
 * fading cleanly back on pointer leave and toggling full reveal on click/tap/keyboard.
 */
export default function HeroPortraitBrush({
  hoverSrc = "/img/profile-hover.webp",
  naturalWidth = 890,
  naturalHeight = 1112,
  ariaLabel,
}: HeroPortraitBrushProps) {
  const prefersReduced = useReducedMotion() ?? false;
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hoverImageRef = useRef<HTMLImageElement | null>(null);

  const [isLoaded, setIsLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isLocked, setIsLocked] = useState(false);

  const stateRef = useRef({
    width: 0,
    height: 0,
    dpr: 1,
    isHovered: false,
    isLocked: false,
    curX: 0,
    curY: 0,
    targetX: 0,
    targetY: 0,
    curR: 0,
    targetR: 0,
    ringOpacity: 0,
    targetRingOpacity: 0,
    lastFrameTime: 0,
    rafId: 0,
  });

  // Load hover image on idle so it never competes with Hero LCP (profile.webp).
  const ensureHoverImage = () => {
    if (hoverImageRef.current) return;
    const img = new Image();
    img.decoding = "async";
    img.src = hoverSrc;
    const finish = () => {
      hoverImageRef.current = img;
      setIsLoaded(true);
    };
    if (img.complete && img.naturalWidth > 0) {
      finish();
    } else {
      img.onload = finish;
    }
    hoverImageRef.current = img;
  };

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    let idleId: number | undefined;
    let timerId: number | undefined;

    if (win.requestIdleCallback) {
      idleId = win.requestIdleCallback(() => ensureHoverImage(), { timeout: 1200 });
    } else {
      timerId = window.setTimeout(() => ensureHoverImage(), 450);
    }

    return () => {
      if (idleId !== undefined && win.cancelIdleCallback) win.cancelIdleCallback(idleId);
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hoverSrc]);

  const getLensRadius = (width: number) => {
    return Math.max(120, Math.min(185, width * 0.42));
  };

  const getFullCoverRadius = (x: number, y: number, w: number, h: number) => {
    return Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) + 80;
  };

  const drawFrame = () => {
    const canvas = canvasRef.current;
    const img = hoverImageRef.current;
    const st = stateRef.current;
    if (!canvas || st.width <= 0 || st.height <= 0) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.save();
    ctx.setTransform(st.dpr, 0, 0, st.dpr, 0, 0);
    ctx.clearRect(0, 0, st.width, st.height);

    if (st.curR <= 0.5 || !img || !img.complete || img.naturalWidth === 0) {
      ctx.restore();
      return;
    }

    // Draw feathered radial spotlight mask matching reference reveal softness.
    const maskGrad = ctx.createRadialGradient(st.curX, st.curY, 0, st.curX, st.curY, st.curR);
    maskGrad.addColorStop(0, "rgba(255,255,255,1)");
    maskGrad.addColorStop(0.52, "rgba(255,255,255,0.96)");
    maskGrad.addColorStop(0.76, "rgba(255,255,255,0.58)");
    maskGrad.addColorStop(0.92, "rgba(255,255,255,0.16)");
    maskGrad.addColorStop(1, "rgba(255,255,255,0)");

    ctx.fillStyle = maskGrad;
    ctx.beginPath();
    ctx.arc(st.curX, st.curY, st.curR, 0, Math.PI * 2);
    ctx.fill();

    // Composite monochrome hover image inside the radial mask using CSS object-cover object-top math.
    ctx.globalCompositeOperation = "source-in";
    const iw = img.naturalWidth || naturalWidth;
    const ih = img.naturalHeight || naturalHeight;
    const coverScale = Math.max(st.width / iw, st.height / ih);
    const dw = iw * coverScale;
    const dh = ih * coverScale;
    const dx = (st.width - dw) * 0.5;
    ctx.drawImage(img, dx, 0, dw, dh);

    // Subtle atmospheric perimeter halo ring around active lens (fades out when locked full).
    if (st.ringOpacity > 0.01 && st.curR > 12) {
      ctx.globalCompositeOperation = "source-over";
      const ringRadius = st.curR * 0.8;
      const ringBand = Math.max(18, ringRadius * 0.24);
      const innerR = Math.max(0, ringRadius - ringBand);
      const outerR = ringRadius + ringBand;

      const haloGrad = ctx.createRadialGradient(st.curX, st.curY, innerR, st.curX, st.curY, outerR);
      const alpha = 0.2 * st.ringOpacity;
      haloGrad.addColorStop(0, "rgba(255,255,255,0)");
      haloGrad.addColorStop(0.45, `rgba(226,232,240,${alpha.toFixed(3)})`);
      haloGrad.addColorStop(0.55, `rgba(255,255,255,${(alpha * 1.15).toFixed(3)})`);
      haloGrad.addColorStop(1, "rgba(255,255,255,0)");

      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(st.curX, st.curY, outerR, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  };

  const stopLoop = () => {
    if (stateRef.current.rafId) {
      cancelAnimationFrame(stateRef.current.rafId);
      stateRef.current.rafId = 0;
    }
    stateRef.current.lastFrameTime = 0;
  };

  const tick = (now: number) => {
    const st = stateRef.current;
    const dt = st.lastFrameTime ? Math.min(0.05, (now - st.lastFrameTime) / 1000) : 0.016;
    st.lastFrameTime = now;

    // Frame-rate independent smooth damping so spotlight glides smoothly without snapping.
    const posAlpha = 1 - Math.exp(-dt * 14);
    const radiusRate = st.isLocked ? 9.5 : st.targetR > st.curR ? 13 : 11;
    const radAlpha = 1 - Math.exp(-dt * radiusRate);

    st.curX += (st.targetX - st.curX) * posAlpha;
    st.curY += (st.targetY - st.curY) * posAlpha;
    st.curR += (st.targetR - st.curR) * radAlpha;
    st.ringOpacity += (st.targetRingOpacity - st.ringOpacity) * radAlpha;

    const posSettled =
      Math.abs(st.targetX - st.curX) < 0.3 && Math.abs(st.targetY - st.curY) < 0.3;
    const radSettled = Math.abs(st.targetR - st.curR) < 0.5;
    const ringSettled = Math.abs(st.targetRingOpacity - st.ringOpacity) < 0.01;

    if (posSettled) {
      st.curX = st.targetX;
      st.curY = st.targetY;
    }
    if (radSettled) {
      st.curR = st.targetR;
    }
    if (ringSettled) {
      st.ringOpacity = st.targetRingOpacity;
    }

    drawFrame();

    if (posSettled && radSettled && ringSettled) {
      stopLoop();
      return;
    }

    st.rafId = requestAnimationFrame(tick);
  };

  const ensureLoop = () => {
    if (prefersReduced || stateRef.current.rafId) return;
    stateRef.current.lastFrameTime = 0;
    stateRef.current.rafId = requestAnimationFrame(tick);
  };

  // Sync canvas dimensions and DPR cap on container resize.
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const pw = Math.round(rect.width * dpr);
      const ph = Math.round(rect.height * dpr);

      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }

      const st = stateRef.current;
      st.width = rect.width;
      st.height = rect.height;
      st.dpr = dpr;

      if (st.isLocked) {
        const fullR = getFullCoverRadius(st.curX, st.curY, rect.width, rect.height);
        st.curR = fullR;
        st.targetR = fullR;
      }

      drawFrame();
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(container);

    return () => {
      ro.disconnect();
      stopLoop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    drawFrame();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoaded]);

  const handlePointerEnter = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === "touch") return;
    ensureHoverImage();
    setIsHovered(true);
    const st = stateRef.current;
    st.isHovered = true;

    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (st.curR <= 1) {
        st.curX = x;
        st.curY = y;
      }
      st.targetX = x;
      st.targetY = y;
    }

    if (!st.isLocked) {
      st.targetR = getLensRadius(st.width || 360);
      st.targetRingOpacity = 1;
      ensureLoop();
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === "touch") return;
    ensureHoverImage();
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const st = stateRef.current;

    if (st.curR <= 1) {
      st.curX = x;
      st.curY = y;
    }
    st.targetX = x;
    st.targetY = y;

    if (!prefersReduced && !st.isLocked) {
      st.targetR = getLensRadius(rect.width);
      st.targetRingOpacity = 1;
      ensureLoop();
    }
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    const st = stateRef.current;
    st.isHovered = false;
    if (!st.isLocked && !prefersReduced) {
      st.targetR = 0;
      st.targetRingOpacity = 0;
      ensureLoop();
    }
  };

  const handleToggleLock = (e: React.MouseEvent<HTMLButtonElement>) => {
    ensureHoverImage();
    const nextLocked = !isLocked;
    setIsLocked(nextLocked);
    const st = stateRef.current;
    st.isLocked = nextLocked;

    if (prefersReduced) return;

    const rect = containerRef.current?.getBoundingClientRect();
    const w = st.width || rect?.width || 360;
    const h = st.height || rect?.height || 387;

    const isKeyboard = e.detail === 0;
    const cx = !isKeyboard && rect ? e.clientX - rect.left : w * 0.5;
    const cy = !isKeyboard && rect ? e.clientY - rect.top : h * 0.42;

    if (st.curR <= 1) {
      st.curX = cx;
      st.curY = cy;
    }
    st.targetX = cx;
    st.targetY = cy;

    if (nextLocked) {
      st.targetR = getFullCoverRadius(cx, cy, w, h);
      st.targetRingOpacity = 0;
    } else if (st.isHovered) {
      st.targetR = getLensRadius(w);
      st.targetRingOpacity = 1;
    } else {
      st.targetR = 0;
      st.targetRingOpacity = 0;
    }

    ensureLoop();
  };

  return (
    <div ref={containerRef} className="absolute inset-0 z-10 overflow-hidden">
      {prefersReduced ? (
        <img
          src={hoverSrc}
          alt=""
          aria-hidden="true"
          className={`w-full h-full object-cover object-top pointer-events-none transition-opacity duration-200 ${
            isLocked || isHovered ? "opacity-100" : "opacity-0"
          }`}
        />
      ) : (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="w-full h-full pointer-events-none block"
        />
      )}

      <button
        type="button"
        onClick={handleToggleLock}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        aria-pressed={isLocked}
        aria-label={ariaLabel}
        className="absolute inset-0 z-10 w-full h-full rounded-2xl cursor-pointer bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ember"
      />
    </div>
  );
}
