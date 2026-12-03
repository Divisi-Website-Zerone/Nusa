import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: ["selector", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        nusa: "#1D4E9B",
        nusa2: "#123A75",
        nusaBright: "#2E7BE6",
        accent: "#8FBBFF",
        navybtn: "#0F2C57",
        page: "#EEF3FA",
        inkdark: "#050D1D",
        inktext: "#0E1B30",
      },
      fontFamily: {
        sans: ["DM Sans", "system-ui", "sans-serif"],
        inter: ["Inter", "system-ui", "sans-serif"],
      },
      maxWidth: { wrap: "1448px" },
    },
  },
  plugins: [],
};

export default config;
