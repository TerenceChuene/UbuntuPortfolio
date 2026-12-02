import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ubuntu: {
          orange: "#E95420",
          aubergine: "#77216F",
          dark: "#2C001E",
          warm: "#DEA584",
          grey: "#333333",
          light: "#F7F7F7",
          panel: "#3D3D3D",
          chrome: "#1E1E1E",
        },
      },
      fontFamily: {
        ubuntu: ["var(--font-ubuntu)", "Ubuntu", "sans-serif"],
        mono: ["var(--font-ubuntu-mono)", "Ubuntu Mono", "monospace"],
      },
      boxShadow: {
        window: "0 12px 40px rgba(0,0,0,0.45), 0 2px 8px rgba(0,0,0,0.25)",
        dock: "0 8px 32px rgba(0,0,0,0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
