import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";
import { useReducedMotion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

interface HeroMatrixBackgroundProps {
  containerRef: RefObject<HTMLElement | null>;
}

interface GlyphCell {
  x: number;
  y: number;
  baseGlyph: string;
  glyph: string;
  phase: number;
  speed: number;
  isAmbient: boolean;
  hoverEnergy: number;
  burstEnergy: number;
  mutateCooldown: number;
}

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/\\{}[]()*+#=~:.;|&?@$%";

function pickGlyph() {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
}

/**
 * Interactive Hero backdrop rendering random monospace letters, digits, and symbols.
 * Caches the resting matrix onto an offscreen canvas so each frame only updates
 * ambient shimmer nodes, random bursts, and hovered/tapped spotlight glyphs.
 */
export default function HeroMatrixBackground({ containerRef }: HeroMatrixBackgroundProps) {
  const { theme } = useTheme();
  const prefersReduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(theme);
  const themeRefreshRef = useRef<(() => void) | null>(null);

  useLayoutEffect(() => {
    themeRef.current = theme;
    themeRefreshRef.current?.();
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const baseCanvas = document.createElement("canvas");
    const baseCtx = baseCanvas.getContext("2d", { alpha: true });
    if (!baseCtx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let cellW = 22;
    let cellH = 24;
    let cols = 0;
    let rows = 0;
    let cells: GlyphCell[] = [];
    let ambientIndices: number[] = [];
    const glowSet = new Set<number>();

    let isVisible = true;
    let isTabVisible = !document.hidden;
    let rafId = 0;
    let lastFrameTime = 0;
    let lastBurstTime = 0;

    const pointer = {
      active: false,
      x: -9999,
      y: -9999,
      pulse: 0,
    };

    const renderBaseCache = () => {
      if (width <= 0 || height <= 0 || cells.length === 0) return;

      const isDark = themeRef.current === "dark";
      const isNarrow = width < 768;
      const fontSize = isNarrow ? 11 : 12;

      baseCanvas.width = canvas.width;
      baseCanvas.height = canvas.height;
      baseCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      baseCtx.clearRect(0, 0, width, height);

      baseCtx.font = `500 ${fontSize}px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`;
      baseCtx.textAlign = "center";
      baseCtx.textBaseline = "middle";
      baseCtx.fillStyle = isDark
        ? "rgba(148, 163, 184, 0.095)"
        : "rgba(15, 23, 42, 0.06)";

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        if (!prefersReduced && cell.isAmbient) continue;
        baseCtx.fillText(cell.baseGlyph, cell.x, cell.y);
      }

      if (prefersReduced) {
        baseCtx.fillStyle = isDark
          ? "rgba(96, 165, 250, 0.34)"
          : "rgba(29, 78, 216, 0.22)";
        for (let i = 0; i < ambientIndices.length; i++) {
          const cell = cells[ambientIndices[i]];
          baseCtx.fillText(cell.baseGlyph, cell.x, cell.y);
        }
      }
    };

    const buildGrid = () => {
      const rect = container.getBoundingClientRect();
      const nextWidth = Math.max(1, Math.floor(rect.width));
      const nextHeight = Math.max(1, Math.floor(rect.height));
      const isNarrow = nextWidth < 768;
      const nextDpr = Math.min(window.devicePixelRatio || 1, isNarrow ? 1.5 : 2);

      if (
        cells.length > 0 &&
        Math.abs(nextWidth - width) <= 2 &&
        Math.abs(nextHeight - height) <= 2 &&
        nextDpr === dpr
      ) {
        return;
      }

      width = nextWidth;
      height = nextHeight;
      dpr = nextDpr;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      cellW = isNarrow ? 25 : 22;
      cellH = isNarrow ? 27 : 24;
      cols = Math.ceil(width / cellW) + 1;
      rows = Math.ceil(height / cellH) + 1;

      const total = cols * rows;
      cells = new Array<GlyphCell>(total);
      ambientIndices = [];
      glowSet.clear();

      const ambientThreshold = isNarrow ? 0.92 : 0.86;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c;
          const g = pickGlyph();
          const isAmbient = Math.random() > ambientThreshold;
          const initialBurst = !prefersReduced && Math.random() < 0.03 ? 0.35 + Math.random() * 0.45 : 0;

          cells[idx] = {
            x: c * cellW + cellW * 0.5,
            y: r * cellH + cellH * 0.5,
            baseGlyph: g,
            glyph: g,
            phase: Math.random() * Math.PI * 2,
            speed: 0.65 + Math.random() * 1.15,
            isAmbient,
            hoverEnergy: 0,
            burstEnergy: initialBurst,
            mutateCooldown: 0,
          };

          if (isAmbient) ambientIndices.push(idx);
          if (initialBurst > 0) glowSet.add(idx);
        }
      }

      renderBaseCache();
    };

    const injectRadialEnergy = (
      px: number,
      py: number,
      radius: number,
      strength: number,
      allowMutate: boolean
    ) => {
      const minCol = Math.max(0, Math.floor((px - radius) / cellW));
      const maxCol = Math.min(cols - 1, Math.ceil((px + radius) / cellW));
      const minRow = Math.max(0, Math.floor((py - radius) / cellH));
      const maxRow = Math.min(rows - 1, Math.ceil((py + radius) / cellH));
      const radiusSq = radius * radius;

      for (let r = minRow; r <= maxRow; r++) {
        const rowOffset = r * cols;
        for (let c = minCol; c <= maxCol; c++) {
          const idx = rowOffset + c;
          const cell = cells[idx];
          const dx = cell.x - px;
          const dy = cell.y - py;
          const distSq = dx * dx + dy * dy;
          if (distSq > radiusSq) continue;

          const falloff = 1 - Math.sqrt(distSq) / radius;
          const target = Math.min(1, falloff * falloff * strength);
          if (target > cell.hoverEnergy) {
            cell.hoverEnergy = target;
          }
          glowSet.add(idx);

          if (allowMutate && cell.mutateCooldown <= 0 && falloff > 0.35 && Math.random() < 0.08) {
            cell.glyph = pickGlyph();
            cell.mutateCooldown = 14;
          }
        }
      }
    };

    const drawFrame = (now: number, advance: boolean) => {
      if (width <= 0 || height <= 0 || cells.length === 0) return;

      const isDark = themeRef.current === "dark";
      const isNarrow = width < 768;

      if (advance && !prefersReduced) {
        if (now - lastBurstTime > (isNarrow ? 360 : 190)) {
          lastBurstTime = now;
          const burstCount = isNarrow ? 2 : 4;
          for (let i = 0; i < burstCount; i++) {
            const idx = Math.floor(Math.random() * cells.length);
            const targetCell = cells[idx];
            targetCell.burstEnergy = 0.65 + Math.random() * 0.35;
            if (Math.random() < 0.6) {
              targetCell.glyph = pickGlyph();
              targetCell.mutateCooldown = 26;
            }
            glowSet.add(idx);
          }
        }

        if (pointer.active) {
          injectRadialEnergy(pointer.x, pointer.y, isNarrow ? 105 : 145, 0.95, true);
          pointer.pulse = Math.min(1, pointer.pulse + 0.14);
        } else {
          pointer.pulse *= 0.9;
        }
      }

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(baseCanvas, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (prefersReduced) return;

      if (!isNarrow && pointer.pulse > 0.02) {
        const spotRadius = 165;
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          spotRadius
        );
        const auraAlpha = (isDark ? 0.14 : 0.07) * pointer.pulse;
        grad.addColorStop(
          0,
          isDark ? `rgba(96, 165, 250, ${auraAlpha})` : `rgba(37, 99, 235, ${auraAlpha})`
        );
        grad.addColorStop(1, "rgba(37, 99, 235, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(
          pointer.x - spotRadius,
          pointer.y - spotRadius,
          spotRadius * 2,
          spotRadius * 2
        );
      }

      const fontSize = isNarrow ? 11 : 12;
      ctx.font = `500 ${fontSize}px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const halfW = cellW * 0.5;
      const halfH = cellH * 0.5;
      const clearW = cellW - 2;
      const clearH = cellH - 2;
      const t = now * 0.0014;
      const r = isDark ? 96 : 29;
      const g = isDark ? 165 : 78;
      const b = isDark ? 250 : 216;

      glowSet.forEach((idx) => {
        const cell = cells[idx];

        if (advance) {
          cell.hoverEnergy *= 0.9;
          cell.burstEnergy *= 0.968;
          if (cell.mutateCooldown > 0) {
            cell.mutateCooldown -= 1;
            if (cell.mutateCooldown === 0 && cell.hoverEnergy < 0.1 && Math.random() < 0.5) {
              cell.glyph = cell.baseGlyph;
            }
          }
        }

        if (!cell.isAmbient) {
          ctx.clearRect(cell.x - halfW + 1, cell.y - halfH + 1, clearW, clearH);
        }

        const glow = Math.min(1, Math.max(cell.hoverEnergy, cell.burstEnergy));

        if (glow > 0.02) {
          const alpha = isDark ? 0.22 + glow * 0.72 : 0.13 + glow * 0.58;
          if (!isNarrow && glow > 0.48) {
            ctx.fillStyle = isDark
              ? `rgba(147, 197, 253, ${glow * 0.22})`
              : `rgba(37, 99, 235, ${glow * 0.15})`;
            ctx.fillText(cell.glyph, cell.x + 0.6, cell.y + 0.6);
          }
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
          ctx.fillText(cell.glyph, cell.x, cell.y);
        } else {
          cell.hoverEnergy = 0;
          cell.burstEnergy = 0;
          cell.glyph = cell.baseGlyph;
          glowSet.delete(idx);

          if (!cell.isAmbient) {
            ctx.fillStyle = isDark
              ? "rgba(148, 163, 184, 0.095)"
              : "rgba(15, 23, 42, 0.06)";
            ctx.fillText(cell.baseGlyph, cell.x, cell.y);
          }
        }
      });

      for (let i = 0; i < ambientIndices.length; i++) {
        const idx = ambientIndices[i];
        if (glowSet.has(idx)) continue;

        const cell = cells[idx];
        const wave = 0.5 + 0.5 * Math.sin(t * cell.speed + cell.phase);

        if (wave > 0.55) {
          const pulse = (wave - 0.55) / 0.45;
          const alpha = isDark ? 0.16 + pulse * 0.34 : 0.1 + pulse * 0.24;
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
        } else {
          const alpha = isDark ? 0.07 + wave * 0.09 : 0.045 + wave * 0.055;
          ctx.fillStyle = isDark
            ? `rgba(148, 163, 184, ${alpha})`
            : `rgba(15, 23, 42, ${alpha})`;
        }
        ctx.fillText(cell.glyph, cell.x, cell.y);
      }
    };

    themeRefreshRef.current = () => {
      renderBaseCache();
      drawFrame(performance.now(), false);
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!isVisible || !isTabVisible || prefersReduced) return;

      if (width >= 768 || now - lastFrameTime >= 40) {
        lastFrameTime = now;
        drawFrame(now, true);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const ensureLoop = () => {
      if (prefersReduced) {
        drawFrame(performance.now(), false);
        return;
      }
      if (!rafId && isVisible && isTabVisible) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    buildGrid();
    ensureLoop();

    const resizeObserver = new ResizeObserver(() => {
      buildGrid();
      drawFrame(performance.now(), false);
    });
    resizeObserver.observe(container);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisible = entry.isIntersecting;
        if (isVisible) {
          ensureLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 }
    );
    visibilityObserver.observe(container);

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) {
        ensureLoop();
      } else {
        stopLoop();
      }
    };

    const updatePointerFromEvent = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (prefersReduced) return;
      updatePointerFromEvent(e);
      if (e.pointerType !== "touch") {
        pointer.active = true;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (prefersReduced) return;
      updatePointerFromEvent(e);
      if (Number.isFinite(pointer.x) && Number.isFinite(pointer.y)) {
        injectRadialEnergy(pointer.x, pointer.y, width < 768 ? 105 : 130, 1, true);
        pointer.pulse = 0.85;
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerdown", onPointerDown, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      stopLoop();
      themeRefreshRef.current = null;
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [containerRef, prefersReduced]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
      <canvas ref={canvasRef} className="block w-full h-full" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-void/85 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-void via-void/65 to-transparent" />
    </div>
  );
}
