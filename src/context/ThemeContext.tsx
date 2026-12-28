import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";

export type Theme = "light" | "dark";

export interface ThemeTransitionOrigin {
  x: number;
  y: number;
}

export type ThemeOriginInput =
  | ThemeTransitionOrigin
  | ReactMouseEvent<HTMLElement>
  | MouseEvent
  | undefined;

interface ViewTransitionHandle {
  finished: Promise<void>;
  ready: Promise<void>;
  skipTransition?: () => void;
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (updateCallback: () => void) => ViewTransitionHandle;
};

interface ThemeContextProps {
  theme: Theme;
  setTheme: (theme: Theme, origin?: ThemeOriginInput) => void;
  toggleTheme: (origin?: ThemeOriginInput) => void;
}

const STORAGE_KEY = "portfolio-theme-alabaster";

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "light";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "dark" || saved === "light") return saved;
  } catch {
    // Ignore storage access errors
  }
  return "light";
}

function applyThemeToDom(nextTheme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("light", nextTheme === "light");
  root.classList.toggle("dark", nextTheme === "dark");
  root.style.colorScheme = nextTheme;

  try {
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
  } catch {
    // Ignore storage access errors
  }

  const metaColorScheme = document.querySelector('meta[name="color-scheme"]');
  if (metaColorScheme) {
    metaColorScheme.setAttribute("content", nextTheme);
  }

  const themeColor = nextTheme === "dark" ? "#090D16" : "#FFFFFF";
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", themeColor);
  }
}

function resolveOrigin(origin?: ThemeOriginInput): ThemeTransitionOrigin {
  if (origin && !("clientX" in origin) && "x" in origin && "y" in origin) {
    return { x: origin.x, y: origin.y };
  }

  if (origin && "clientX" in origin && "clientY" in origin) {
    if (origin.clientX !== 0 || origin.clientY !== 0) {
      return { x: origin.clientX, y: origin.clientY };
    }
    const el =
      origin.currentTarget instanceof HTMLElement
        ? origin.currentTarget
        : origin.target instanceof HTMLElement
          ? origin.target
          : null;
    if (el) {
      const rect = el.getBoundingClientRect();
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    }
  }

  return {
    x: typeof window !== "undefined" ? window.innerWidth / 2 : 0,
    y: typeof window !== "undefined" ? window.innerHeight / 2 : 0,
  };
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(getInitialTheme);
  const activeTransitionRef = useRef<ViewTransitionHandle | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);
  const fallbackRafRef = useRef<number>(0);

  useEffect(() => {
    applyThemeToDom(theme);
  }, [theme]);

  useEffect(() => {
    return () => {
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
      }
      if (fallbackRafRef.current) {
        window.cancelAnimationFrame(fallbackRafRef.current);
      }
      document.documentElement.removeAttribute("data-theme-transitioning");
      document.documentElement.classList.remove("theme-animating");
    };
  }, []);

  const clearFallbackTransition = useCallback(() => {
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (fallbackRafRef.current) {
      window.cancelAnimationFrame(fallbackRafRef.current);
      fallbackRafRef.current = 0;
    }
    document.documentElement.classList.remove("theme-animating");
  }, []);

  const setTheme = useCallback(
    (nextTheme: Theme, originInput?: ThemeOriginInput) => {
      if (nextTheme === theme) return;

      const root = document.documentElement;
      const prefersReduced =
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

      if (prefersReduced) {
        clearFallbackTransition();
        applyThemeToDom(nextTheme);
        setThemeState(nextTheme);
        return;
      }

      const doc = document as DocumentWithViewTransition;
      if (
        typeof doc.startViewTransition === "function" &&
        typeof root.animate === "function"
      ) {
        clearFallbackTransition();
        try {
          activeTransitionRef.current?.skipTransition?.();
        } catch {
          // Ignore skip errors from already finished transitions
        }

        const { x, y } = resolveOrigin(originInput);
        const endRadius = Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y)
        );
        const toDark = nextTheme === "dark";

        root.setAttribute("data-theme-transitioning", "true");

        try {
          const transition = doc.startViewTransition(() => {
            flushSync(() => {
              applyThemeToDom(nextTheme);
              setThemeState(nextTheme);
            });
          });
          activeTransitionRef.current = transition;

          transition.ready
            .then(() => {
              const easing = "cubic-bezier(0.32, 0.02, 0.16, 1)";
              const duration = 950;
              const finalRadius = Math.ceil(endRadius * 1.12);

              if (toDark) {
                // Dusk eclipse: gentle circular veil expanding calmly from clicked control
                root.animate(
                  [
                    { clipPath: `circle(0px at ${x}px ${y}px)`, opacity: 0.14, offset: 0 },
                    {
                      clipPath: `circle(${Math.round(finalRadius * 0.24)}px at ${x}px ${y}px)`,
                      opacity: 0.88,
                      offset: 0.28,
                    },
                    { clipPath: `circle(${finalRadius}px at ${x}px ${y}px)`, opacity: 1, offset: 1 },
                  ],
                  {
                    duration,
                    easing,
                    pseudoElement: "::view-transition-new(root)",
                  }
                );
              } else {
                // Dawn horizon: wide elliptical daylight wave gliding outward from the toggle
                root.animate(
                  [
                    { clipPath: `ellipse(0px 0px at ${x}px ${y}px)`, opacity: 0.12, offset: 0 },
                    {
                      clipPath: `ellipse(${Math.round(finalRadius * 0.56)}px ${Math.round(finalRadius * 0.34)}px at ${x}px ${y}px)`,
                      opacity: 0.9,
                      offset: 0.38,
                    },
                    {
                      clipPath: `ellipse(${finalRadius}px ${finalRadius}px at ${x}px ${y}px)`,
                      opacity: 1,
                      offset: 1,
                    },
                  ],
                  {
                    duration,
                    easing,
                    pseudoElement: "::view-transition-new(root)",
                  }
                );
              }
            })
            .catch(() => {
              // Ignore aborted or skipped view transition animations
            });

          transition.finished.finally(() => {
            if (activeTransitionRef.current === transition) {
              activeTransitionRef.current = null;
              root.removeAttribute("data-theme-transitioning");
            }
          });
          return;
        } catch {
          root.removeAttribute("data-theme-transitioning");
        }
      }

      // Smooth CSS color-interpolation fallback when View Transitions are unsupported
      clearFallbackTransition();
      root.classList.add("theme-animating");
      fallbackRafRef.current = window.requestAnimationFrame(() => {
        fallbackRafRef.current = 0;
        applyThemeToDom(nextTheme);
        setThemeState(nextTheme);
      });
      fallbackTimerRef.current = window.setTimeout(() => {
        root.classList.remove("theme-animating");
        fallbackTimerRef.current = null;
      }, 820);
    },
    [theme, clearFallbackTransition]
  );

  const toggleTheme = useCallback(
    (originInput?: ThemeOriginInput) => {
      setTheme(theme === "light" ? "dark" : "light", originInput);
    },
    [theme, setTheme]
  );

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
