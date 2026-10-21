import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': '475px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
      colors: {
        primary: "#ffd559",
        "primary-deep": "#f5c53c",
        "primary-light": "#ffe38a",
        charcoal: "#2A2A2A",
        ink: "#2A2A2A",
        "ink-soft": "#6b6b6b",
        "ink-faint": "#A6A6A0",
        card: "#FCFCFA",
        edge: "#F2F2ED",
        "chip-yellow": "#FFF3C4",
        "chip-coral": "#FFE9E5",
        "chip-coral-deep": "#FFDCD4",
        "chip-teal": "#E9F5F1",
        "chip-blue": "#DEE7FF",
        warm: {
          coral: "#FF9B85",
          teal: "#5EC8A8",
          periwinkle: "#8CA3F5",
        },
      },
      keyframes: {
        "fade-slide-in": {
          "0%": {
            opacity: "0",
            transform: "translateX(-10px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateX(0)",
          },
        },
        "fade-up": {
          "0%": {
            opacity: "0",
            transform: "translateY(14px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
        "gradient-x": {
          "0%, 100%": {
            "background-size": "200% 200%",
            "background-position": "left center",
          },
          "50%": {
            "background-size": "200% 200%",
            "background-position": "right center",
          },
        },
        wave: {
          "0%, 100%": {
            transform: "translateX(0%) rotate(-1deg)",
          },
          "50%": {
            transform: "translateX(-2%) rotate(-2deg)",
          },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "0.6", transform: "scale(1.05)" },
        },
      },
      animation: {
        "fade-slide-in": "fade-slide-in 0.6s ease-out forwards",
        "fade-up": "fade-up 0.6s cubic-bezier(0.16,1,0.3,1) forwards",
        "gradient-x": "gradient-x 4s ease-in-out infinite",
        wave: "wave 2s ease-in-out infinite",
        "glow-pulse": "glow-pulse 5s ease-in-out infinite",
      },
      fontFamily: {
        sans: ["var(--font-nunito)", "Nunito", "system-ui", "sans-serif"],
        display: ["var(--font-fredoka)", "Fredoka", "sans-serif"],
      },
      maxWidth: {
        "8xl": "88rem",
      },
      boxShadow: {
        card: "0 2px 10px rgba(0,0,0,0.04)",
        float: "0 20px 50px rgba(0,0,0,0.08)",
      },
      typography: {
        DEFAULT: {
          css: {
            color: "#6b6b6b",
            a: {
              color: "#2A2A2A",
              textDecoration: "underline",
              textDecorationColor: "#ffd559",
              textDecorationThickness: "2px",
              "&:hover": {
                color: "#2A2A2A",
              },
            },
            h1: {
              color: "#2A2A2A",
              fontFamily: "var(--font-fredoka), sans-serif",
            },
            h2: {
              color: "#2A2A2A",
              fontFamily: "var(--font-fredoka), sans-serif",
            },
            h3: {
              color: "#2A2A2A",
              fontFamily: "var(--font-fredoka), sans-serif",
            },
          },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
