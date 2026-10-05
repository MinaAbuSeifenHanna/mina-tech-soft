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
        primary: "#19CFFC",
        cyanGlow: "#19CFFC",
        ink: "#0F172A",
        panel: "#FFFFFF",
        slateDark: "#0F172A",
        slateMuted: "#475569",
        bgLight: "#FFFFFF",
        bgSecondary: "#F8FAFC",
        borderLight: "#E2E8F0"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "Segoe UI", "Arial", "sans-serif"]
      },
      boxShadow: {
        glow: "0 4px 24px -2px rgba(25, 207, 252, 0.35)",
        card: "0 10px 30px -10px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.02)",
        "card-hover": "0 20px 40px -15px rgba(25, 207, 252, 0.2), 0 8px 16px -4px rgba(15, 23, 42, 0.06)"
      },
      backgroundImage: {
        "premium-radial":
          "radial-gradient(circle at 15% 10%, rgba(25, 207, 252, 0.08), transparent 35%), radial-gradient(circle at 85% 20%, rgba(25, 207, 252, 0.05), transparent 30%), linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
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
