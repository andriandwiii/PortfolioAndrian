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
        ivory: "rgb(var(--c-ivory) / <alpha-value>)",
        ash: "rgb(var(--c-ash) / <alpha-value>)",
        contrastink: "rgb(var(--c-contrastink) / <alpha-value>)",
        ember: "rgb(var(--c-ember) / <alpha-value>)",
        volt: "rgb(var(--c-volt) / <alpha-value>)",
      },
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        serif: ["'Instrument Serif'", "serif"],
        sans: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
