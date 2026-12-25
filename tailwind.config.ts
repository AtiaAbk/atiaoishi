import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        portfolio: {
          bg: "#181a1b",
          secondary: "#141718",
          card: "#1c1f20",
          border: "#2e3233",
          primary: "#d63e38",
          lavender: "#e85c3f",
          sky: "#b5b9bb",
          text: "#F4F5F6",
          muted: "#9DA3A8",
        },
      },
      fontFamily: {
        heading: ["var(--font-manrope)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        card: "0 18px 42px -12px rgba(0, 0, 0, 0.72)",
        accent: "0 10px 30px -6px rgba(214, 62, 56, 0.38)",
      },
    },
  },
  plugins: [],
};

export default config;
