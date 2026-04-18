/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    extend: {
      colors: {
        primary: "#00f5ff",
        secondary: "#ff00ff",
        background: "#0a0a0a",
        accent: "#39ff14",
      },

      fontFamily: {
        game: ["Orbitron", "sans-serif"],
        mono: ["Share Tech Mono", "monospace"],
      },

      boxShadow: {
        glow: "0 0 15px rgba(0,255,255,0.7)",
        neon: "0 0 20px rgba(255,0,255,0.6)",
      },

      animation: {
        fadeIn: "fadeIn 1s ease-in-out",
        float: "float 4s ease-in-out infinite",
        pulseGlow: "pulseGlow 2s infinite",
      },

      keyframes: {
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 10px #00f5ff" },
          "50%": { boxShadow: "0 0 25px #00f5ff" },
        },
      },

      backgroundImage: {
        cyberpunk: "linear-gradient(135deg, #0a0a0a, #1a1a2e)",
      },
    },
  },

  plugins: [],
};
