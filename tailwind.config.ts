import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#050816",
        panel: "#0b1224",
        cyanGlow: "#19d5ff",
        blueCore: "#1558ff",
        mint: "#54f5b6",
        gold: "#f6c177"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "Segoe UI", "Arial", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 42px rgba(25, 213, 255, 0.22)",
        "soft-blue": "0 24px 80px rgba(21, 88, 255, 0.22)"
      },
      backgroundImage: {
        "premium-radial":
          "radial-gradient(circle at 20% 10%, rgba(25, 213, 255, 0.17), transparent 32%), radial-gradient(circle at 80% 20%, rgba(84, 245, 182, 0.08), transparent 28%), linear-gradient(135deg, #050816 0%, #081126 46%, #02040d 100%)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        }
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        shimmer: "shimmer 8s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
