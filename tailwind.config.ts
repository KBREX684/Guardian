import type { Config } from "tailwindcss"

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        risk: {
          low: "#22c55e",
          moderate: "#eab308",
          high: "#f97316",
          extreme: "#ef4444",
        },
        surface: {
          primary: "#0f172a",
          secondary: "#1e293b",
          card: "#1e293b",
        },
        brand: {
          DEFAULT: "#3b82f6",
          light: "#93c5fd",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        glow: "0 0 20px rgba(59, 130, 246, 0.15)",
        "glow-sm": "0 0 12px rgba(59, 130, 246, 0.1)",
        "glow-lg": "0 0 40px rgba(59, 130, 246, 0.25)",
        "glow-green": "0 0 20px rgba(34, 197, 94, 0.2)",
        "glow-yellow": "0 0 20px rgba(234, 179, 8, 0.2)",
        "glow-orange": "0 0 30px rgba(249, 115, 22, 0.25)",
        "glow-red": "0 0 40px rgba(239, 68, 68, 0.3)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.5s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
}

export default config
