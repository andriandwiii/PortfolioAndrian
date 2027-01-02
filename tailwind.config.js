/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "rgb(var(--c-void) / <alpha-value>)",
        slatebase: "rgb(var(--c-slatebase) / <alpha-value>)",
        slateelev: "rgb(var(--c-slateelev) / <alpha-value>)",
        paper: "rgb(var(--c-paper) / <alpha-value>)",
        paperlight: "rgb(var(--c-paperlight) / <alpha-value>)",
        contrastink: "rgb(var(--c-contrastink) / <alpha-value>)",
        contrastash: "rgb(var(--c-contrastash) / <alpha-value>)",
        contrastember: "rgb(var(--c-contrastember) / <alpha-value>)",
        contrastemberink: "rgb(var(--c-contrastember-ink) / <alpha-value>)",
        ivory: "rgb(var(--c-ivory) / <alpha-value>)",
        ash: "rgb(var(--c-ash) / <alpha-value>)",
        ember: "rgb(var(--c-ember) / <alpha-value>)",
        emberdeep: "rgb(var(--c-ember-deep) / <alpha-value>)",
        volt: "rgb(var(--c-volt) / <alpha-value>)",
        sheetbg: "rgb(var(--c-sheet-bg) / <alpha-value>)",
        sheetsurface: "rgb(var(--c-sheet-surface) / <alpha-value>)",
        sheetink: "rgb(var(--c-sheet-ink) / <alpha-value>)",
        sheetmuted: "rgb(var(--c-sheet-muted) / <alpha-value>)",
        sheetaccent: "rgb(var(--c-sheet-accent) / <alpha-value>)",
      },
      fontFamily: {
        display: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        headline: [
          "'Neue Haas Grotesk Display Pro'",
          "'Helvetica Neue'",
          "Helvetica",
          "'Plus Jakarta Sans'",
          "system-ui",
          "sans-serif",
        ],
        serif: ["'Instrument Serif'", "serif"],
        sans: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      opacity: {
        12: "0.12",
        88: "0.88",
        92: "0.92",
      },
    },
  },
  plugins: [],
};
