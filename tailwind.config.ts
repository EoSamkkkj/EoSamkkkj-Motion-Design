import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./sections/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#1F6AEC",
          soft: "#9CCBFF",
          dark: "#1B5FD0",
          deep: "#123F8F",
          light: "#DDEEFF",
          mist: "#F3F8FF",
        },
        verde: {
          DEFAULT: "#00A651",
          dark: "#007A3E",
          neon: "#3BE477",
          deep: "#00401F",
          light: "#D1F0D7",
        },
        noite: { DEFAULT: "#06150D", azul: "#0B1B3D" },
        ink: "#1F2430",
        graphite: "#3A4152",
        steel: "#6B7280",
        cloud: "#F4F7FB",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        tela: "0 24px 60px -18px rgba(0, 0, 0, 0.45)",
        soft: "0 1px 2px rgba(31, 36, 48, 0.04), 0 8px 24px -8px rgba(31, 36, 48, 0.08)",
        glow: "0 0 0 1px rgba(47, 123, 245, 0.15), 0 12px 40px -12px rgba(47, 123, 245, 0.35)",
      },
      maxWidth: {
        content: "1280px",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.16, 1, 0.3, 1)",
        bounce: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "pulse-slow": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "pulse-slow": "pulse-slow 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
