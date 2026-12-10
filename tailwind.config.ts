import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/styles/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Theme mapped colors using CSS variables
        background: "var(--background)",
        "background-alt": "var(--background-alt)",
        "background-alt-2": "var(--background-alt-2)",
        surface: "var(--surface)",
        "surface-raised": "var(--surface-raised)",
        "surface-border": "var(--surface-border)",
        
        primary: {
          DEFAULT: "var(--primary)",
          hover: "var(--primary-hover)",
          soft: "var(--primary-soft)",
          light: "var(--primary-light)",
        },
        
        heading: "var(--heading)",
        body: "var(--body)",
        muted: "var(--muted)",
        border: "var(--border)",

        // Brand accent (Amber)
        accent: {
          DEFAULT: "#FF9F1C",
          hover: "#E88C0E",
          soft: "rgba(255, 159, 28, 0.12)",
        },
      },
      borderRadius: {
        card: "16px",
        bento: "20px",
        pill: "9999px",
      },
      boxShadow: {
        soft: "var(--shadow-soft)",
        card: "var(--shadow-card)",
        elevated: "var(--shadow-elevated)",
      },
    },
  },
  plugins: [],
};

export default config;
