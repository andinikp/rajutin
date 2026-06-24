import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FFFDF8",
        sand: "#EEE1CE",
        taupe: { 50: "#F8F5F1", 100: "#EFE8DF", 300: "#CFC0AF", 500: "#927B68", 700: "#5E4A3A", 900: "#30251E" },
        mint: { 50: "#F0FAF5", 100: "#DBF3E6", 300: "#93D3B1", 500: "#4F9B70", 600: "#3B7D58", 700: "#2E6044" },
        lavender: { 100: "#EEE8FA", 300: "#C9BCE9", 500: "#9580C4" }
      },
      boxShadow: {
        soft: "0 8px 30px rgba(82, 62, 46, 0.08)",
        card: "0 3px 14px rgba(82, 62, 46, 0.06)"
      },
      borderRadius: {
        "4xl": "2rem"
      }
    }
  },
  plugins: []
};

export default config;
