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
        brandBlue: "#143a66",
        brandOrange: "#f68b1f",
        brandDark: "#1f2937",
      },
      boxShadow: {
        premium: "0 18px 45px -20px rgba(20, 58, 102, 0.35)",
      },
      backgroundImage: {
        "soft-grid":
          "radial-gradient(circle at 1px 1px, rgba(20, 58, 102, 0.08) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};

export default config;
