/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        surface: {
          base: "var(--surface-base)",
          panel: "var(--surface-panel)",
          node: "var(--surface-node)",
          "node-header": "var(--surface-node-header)",
          subtle: "var(--surface-subtle)",
        },
        border: {
          subtle: "var(--border-subtle)",
          strong: "var(--border-strong)",
          focus: "var(--border-focus)",
        },
        text: {
          primary: "var(--text-primary)",
          secondary: "var(--text-secondary)",
          muted: "var(--text-muted)",
        },
        accent: {
          primary: "var(--accent-primary)",
          service: "var(--accent-service)",
          database: "var(--accent-database)",
          queue: "var(--accent-queue)",
          "flow-route": "var(--accent-flow-route)",
          "flow-action": "var(--accent-flow-action)",
          "flow-assert": "var(--accent-flow-assert)",
          error: "var(--accent-error)",
        },
      },
      fontFamily: {
        sans: ["Geist Sans", "Inter", "system-ui", "sans-serif"],
        mono: ["Geist Mono", "JetBrains Mono", "monospace"],
      },
      fontSize: {
        "mono-badge": ["10px", { lineHeight: "1" }],
        "mono-zoom": ["11px", { lineHeight: "1", letterSpacing: "0.05em" }],
        "node-title": ["13px", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        "node-body": ["12px", { lineHeight: "1.4" }],
      },
    },
  },
  plugins: [],
}
