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
          bg: "#0B1020",
          secondary: "#11182A",
          card: "#182238",
          border: "#29354B",
          primary: "#7468E8",
          lavender: "#8B91E8",
          sky: "#61B9E8",
          text: "#F3F5FC",
          muted: "#A1AABE",
        },
      },
      fontFamily: {
        heading: ["var(--font-manrope)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        card: "0 14px 36px -12px rgba(5, 9, 22, 0.65)",
        accent: "0 10px 30px -6px rgba(116, 104, 232, 0.42)",
      },
    },
  },
  plugins: [],
};

export default config;
