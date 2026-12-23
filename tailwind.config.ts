import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: {
          950: "#050714",
          900: "#080C20",
          850: "#0C122D",
          800: "#11193C",
          700: "#1A2454",
        },
        brand: {
          purple: "#8B5CF6",
          indigo: "#6366F1",
          blue: "#3B82F6",
          cyan: "#22D3EE",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        glow: "0 0 35px -5px rgba(124, 92, 255, 0.45)",
        "glow-cyan": "0 0 35px -5px rgba(34, 211, 238, 0.35)",
        glass: "0 8px 32px 0 rgba(3, 6, 23, 0.65)",
      },
      animation: {
        "float-slow": "floatSlow 7s ease-in-out infinite",
        "orbit-spin": "orbitSpin 26s linear infinite",
        "pulse-soft": "pulseSoft 4s ease-in-out infinite",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        orbitSpin: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "0.95" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
