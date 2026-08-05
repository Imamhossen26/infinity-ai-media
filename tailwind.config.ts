import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      colors: {
        canvas: "#050816",
        surface: "#0B1222",
        elevated: "#111B31",
        border: {
          subtle: "rgba(148,163,184,0.18)",
          DEFAULT: "rgba(148,163,184,0.24)",
        },
        ink: {
          DEFAULT: "#F8FAFC",
          muted: "#9BA8BA",
          faint: "#64748B",
        },
        brand: {
          blue: "#2F6BFF",
          violet: "#7C3AED",
          cyan: "#22D3EE",
          emerald: "#10B981",
          warning: "#FBBF24",
          danger: "#FB7185",
        },
        light: {
          canvas: "#F7F8FB",
          surface: "#FFFFFF",
          ink: "#0B1222",
          muted: "#475569",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        content: "1200px",
        wide: "1360px",
      },
      borderRadius: {
        input: "8px",
        button: "8px",
        card: "16px",
        panel: "24px",
      },
      boxShadow: {
        sm2: "0 4px 16px rgba(2,6,23,0.18)",
        md2: "0 12px 40px rgba(2,6,23,0.24)",
        glow: "0 0 48px rgba(124,58,237,0.18)",
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
      },
      transitionTimingFunction: {
        system: "cubic-bezier(.2,.8,.2,1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "signal-flow": {
          "0%": { strokeDashoffset: "240" },
          "100%": { strokeDashoffset: "0" },
        },
        pulse2: {
          "0%,100%": { opacity: "0.35" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 480ms cubic-bezier(.2,.8,.2,1) both",
        "signal-flow": "signal-flow 2.6s cubic-bezier(.2,.8,.2,1) infinite",
        pulse2: "pulse2 3.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
