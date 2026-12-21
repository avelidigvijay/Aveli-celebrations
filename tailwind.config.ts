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
        ivory: "#FCF9F2",
        cream: "#F7F0E2",
        sandalwood: "#EDE0C8",
        "sandalwood-dark": "#D8C39E",
        gold: {
          light: "#E6C77A",
          DEFAULT: "#B88A3B",
          antique: "#9A7028",
          deep: "#735016",
        },
        maroon: {
          light: "#8C3039",
          DEFAULT: "#6B1D26",
          deep: "#4A1118",
        },
        leaf: {
          light: "#5D8247",
          DEFAULT: "#3F6230",
          deep: "#2B461F",
        },
        terracotta: {
          light: "#C97553",
          DEFAULT: "#A85233",
          deep: "#803921",
        },
        ink: {
          DEFAULT: "#3A271B",
          muted: "#6B5240",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        script: ["var(--font-great-vibes)", "cursive"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #8F641D 0%, #D9B45A 42%, #F3DD9A 55%, #B88A3B 78%, #7E5617 100%)",
        "maroon-velvet":
          "radial-gradient(ellipse at top, #7E242E 0%, #56141C 55%, #3B0C12 100%)",
      },
      boxShadow: {
        temple: "0 18px 50px -15px rgba(74, 17, 24, 0.22)",
        gold: "0 10px 30px -10px rgba(154, 112, 40, 0.35)",
        card: "0 12px 35px -16px rgba(58, 39, 27, 0.2)",
      },
    },
  },
  plugins: [],
};

export default config;
