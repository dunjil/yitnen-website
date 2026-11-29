import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "bg-ground": "var(--color-bg-ground)",
        "bg-sunken": "var(--color-bg-sunken)",
        "bg-panel": "var(--color-bg-panel)",
        "bg-raised": "var(--color-bg-raised)",
        "bg-nav": "var(--color-bg-nav)",
        "line-subtle": "var(--color-line-subtle)",
        "line-strong": "var(--color-line-strong)",
        ink: "var(--color-ink)",
        "ink-soft": "var(--color-ink-soft)",
        "ink-muted": "var(--color-ink-muted)",
        "ink-label": "var(--color-ink-label)",
        action: "var(--color-action)",
        "action-hover": "var(--color-action-hover)",
        "action-border": "var(--color-action-border)",
        "action-link": "var(--color-action-link)",
        ok: "var(--color-ok)",
        warn: "var(--color-warn)",
        crit: "var(--color-crit)",
        info: "var(--color-info)",
      },
      fontFamily: {
        sans: ["var(--font-ibm-plex-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
