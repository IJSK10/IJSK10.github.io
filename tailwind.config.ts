import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class', 
  theme: {
    extend: {
      // 1. Define the Font Family here
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-fira-code)', 'monospace'], // Great for code snippets
      },
      // 2. Define the Colors
      colors: {
        navy: {
          900: "#0a192f", // Main Background
          800: "#112240", // Card Background
          700: "#233554", // Borders
        },
        neon: "#64ffda", // Cyan Highlight
        slate: {
          300: "#8892b0", // Muted Text
          100: "#ccd6f6", // Bright Text
        }
      },
    },
  },
  plugins: [],
};
export default config;