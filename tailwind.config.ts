import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#070B14",
          50: "#E8EAF0",
          100: "#C5CAD6",
          200: "#8B95AD",
          300: "#556080",
          400: "#2A3550",
          500: "#141B2D",
          600: "#0F1523",
          700: "#0B101B",
          800: "#070B14",
          900: "#04060C",
          950: "#020308",
        },
        gold: {
          DEFAULT: "#D4A843",
          50: "#FBF5E8",
          100: "#F5E7C5",
          200: "#EDCF8B",
          300: "#E4B856",
          400: "#D4A843",
          500: "#B8902F",
          600: "#9A7726",
          700: "#7A5E1D",
          800: "#5C4616",
          900: "#3D2F0E",
        },
        cream: "#FAF8F2",
        steel: {
          DEFAULT: "#8FA9C8",
          light: "#B3C7DC",
          dark: "#6B8BAB",
        },
        surface: {
          DEFAULT: "rgba(255,255,255,0.04)",
          hover: "rgba(255,255,255,0.08)",
          border: "rgba(255,255,255,0.08)",
          "border-hover": "rgba(255,255,255,0.15)",
        },
        glass: {
          DEFAULT: "rgba(7,11,20,0.6)",
          light: "rgba(255,255,255,0.05)",
          border: "rgba(255,255,255,0.1)",
        },
        success: "#22C55E",
        warning: "#F59E0B",
        danger: "#EF4444",
      },
      fontFamily: {
        display: ["var(--font-syne)", "system-ui", "sans-serif"],
        body: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #D4A843 0%, #F0D78C 50%, #D4A843 100%)",
        "gold-shine": "linear-gradient(90deg, transparent 0%, rgba(212,168,67,0.3) 50%, transparent 100%)",
        "navy-gradient": "linear-gradient(180deg, #070B14 0%, #0F1523 100%)",
        "glass-gradient": "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)",
        "hero-radial": "radial-gradient(ellipse at 50% 0%, rgba(212,168,67,0.08) 0%, transparent 60%)",
        "card-glow": "radial-gradient(ellipse at 50% -20%, rgba(212,168,67,0.15) 0%, transparent 70%)",
      },
      boxShadow: {
        glow: "0 0 20px rgba(212,168,67,0.15)",
        "glow-lg": "0 0 40px rgba(212,168,67,0.2)",
        "glow-sm": "0 0 10px rgba(212,168,67,0.1)",
        glass: "0 8px 32px rgba(0,0,0,0.3)",
        "card": "0 1px 3px rgba(0,0,0,0.3), 0 4px 20px rgba(0,0,0,0.15)",
        "card-hover": "0 4px 12px rgba(0,0,0,0.4), 0 8px 40px rgba(0,0,0,0.25)",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "slide-in-right": "slideInRight 0.5s ease-out forwards",
        "slide-in-left": "slideInLeft 0.5s ease-out forwards",
        "scale-in": "scaleIn 0.4s ease-out forwards",
        "pulse-soft": "pulseSoft 3s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
        "glow-pulse": "glowPulse 2s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "counter": "counter 1.5s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(212,168,67,0.15)" },
          "50%": { boxShadow: "0 0 30px rgba(212,168,67,0.3)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
