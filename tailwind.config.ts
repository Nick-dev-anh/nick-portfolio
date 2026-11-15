import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: "#05070A",
          surface: "#0B0F17",
          card: "#0E1420",
          elevated: "#141C2B",
          border: "#1E293B",
          highlight: "#2A374D",
        },
        lime: {
          DEFAULT: "#39FF14",
          neon: "#39FF14",
          vibrant: "#16E064",
          emerald: "#10B981",
          muted: "rgba(57, 255, 20, 0.15)",
          glow: "rgba(57, 255, 20, 0.35)",
        },
        slate: {
          light: "#F0F6FC",
          muted: "#94A3B8",
          dim: "#64748B",
        },
        silver: {
          50: "#E8EDF3",
          100: "#D6DFE8",
          200: "#C4CFDA",
          300: "#A8B5C4",
          400: "#8695A6",
          500: "#5F6F82",
          DEFAULT: "#A8B5C4",
          canvas: "#A8B5C4",
          surface: "#C4CFDA",
          elevated: "#D0D9E3",
          border: "#64748B",
          dark: "#0F172A",
          black: "#05070A",
        },
      },
      fontFamily: {
        sans: ["system-ui", "-apple-system", "BlinkMacSystemFont", "'Segoe UI'", "Roboto", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
      },
      boxShadow: {
        "lime-sm": "0 0 10px rgba(57, 255, 20, 0.25)",
        "lime-md": "0 0 20px rgba(57, 255, 20, 0.35)",
        "lime-lg": "0 0 30px rgba(57, 255, 20, 0.45)",
        "glass": "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
      },
      keyframes: {
        pulseLime: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.5", transform: "scale(1.05)" },
        },
        radarPing: {
          "0%": { transform: "scale(0.95)", opacity: "0.8" },
          "70%": { transform: "scale(2.2)", opacity: "0" },
          "100%": { transform: "scale(2.2)", opacity: "0" },
        },
      },
      animation: {
        "pulse-lime": "pulseLime 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "radar-ping": "radarPing 2s cubic-bezier(0, 0, 0.2, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
