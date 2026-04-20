import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui"],
      },
      colors: {
        ink: {
          50: "#f7f8fa",
          100: "#eef0f4",
          200: "#d9dde5",
          300: "#b6bdcb",
          400: "#8791a5",
          500: "#636d83",
          600: "#4a5367",
          700: "#373e4e",
          800: "#242a36",
          900: "#161a22",
          950: "#0b0d13",
        },
        brand: {
          50: "#f3f1ff",
          100: "#e9e5ff",
          200: "#d4ccff",
          300: "#b4a5ff",
          400: "#8f76ff",
          500: "#6e4dff",
          600: "#5a33f5",
          700: "#4b25d8",
          800: "#3e1fae",
          900: "#34208a",
          950: "#1f1155",
        },
        accent: {
          400: "#4ad3ff",
          500: "#1ab8f5",
          600: "#0f93cc",
        },
      },
      boxShadow: {
        soft: "0 4px 24px -8px rgba(12, 14, 28, 0.35)",
        glow: "0 0 0 1px rgba(143, 118, 255, 0.15), 0 8px 32px -8px rgba(143, 118, 255, 0.35)",
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(ellipse at top, rgba(110, 77, 255, 0.15), transparent 60%)",
        aurora:
          "linear-gradient(135deg, #6e4dff 0%, #8f76ff 40%, #4ad3ff 100%)",
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        shimmer: "shimmer 2.2s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
