import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        main: ["var(--font-main)"],
        alt: ["var(--font-alt)"],
      },
      colors: {
        c1: "rgb(var(--c1) / <alpha-value>)",
        c2: "rgb(var(--c2) / <alpha-value>)",
        c3: "rgb(var(--c3) / <alpha-value>)",
        c4: "rgb(var(--c4) / <alpha-value>)",
        bg: "rgb(var(--bg) / <alpha-value>)",
        fg: "rgb(var(--fg) / <alpha-value>)",
      },
    },
  },
  plugins: [],
} satisfies Config;
