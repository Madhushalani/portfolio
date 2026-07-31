import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        deep: "#080D18",
        panel: "#0F1A2E",
        panel2: "#131F38",
        line: "#1E2C48",
        pulse: {
          DEFAULT: "#34E8C4",
          soft: "#7FF3D9",
          dim: "#1B8F79"
        },
        signal: {
          DEFAULT: "#FF6B7A",
          soft: "#FF98A3"
        },
        ink: {
          DEFAULT: "#EAF2F5",
          muted: "#8CA6BA",
          faint: "#4E6178"
        }
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"]
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, transparent, rgba(8,13,24,1)), repeating-linear-gradient(0deg, rgba(30,44,72,0.35) 0px, rgba(30,44,72,0.35) 1px, transparent 1px, transparent 48px), repeating-linear-gradient(90deg, rgba(30,44,72,0.35) 0px, rgba(30,44,72,0.35) 1px, transparent 1px, transparent 48px)"
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0,0,0,0.35)",
        glow: "0 0 40px rgba(52,232,196,0.25)"
      },
      keyframes: {
        pulseLine: {
          "0%,100%": { opacity: "0.4" },
          "50%": { opacity: "1" }
        },
        floatY: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" }
        },
        blip: {
          "0%": { transform: "scale(0.6)", opacity: "0" },
          "40%": { transform: "scale(1.4)", opacity: "1" },
          "100%": { transform: "scale(1.8)", opacity: "0" }
        }
      },
      animation: {
        pulseLine: "pulseLine 2.4s ease-in-out infinite",
        floatY: "floatY 6s ease-in-out infinite",
        blip: "blip 1.2s ease-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
