/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "space-navy": "#0f172a",
        "midnight-gray": "#1e293b",
        "soft-white": "#e2e8f0",
        "light-gray": "#e2e8f0",
        "dark-charcoal": "#1e293b",
        "off-white": "#f8fafc",
      },
      gradientColorStops: {
        cyan: "#60a5fa",
        indigo: "#818cf8",
        violet: "#a78bfa",
        blue: "#3b82f6",
        purple: "#6366f1",
      },
      animation: {
        gradientFlow: "gradientFlow 8s ease infinite",
      },
      keyframes: {
        gradientFlow: {
          "0%, 100%": { "background-position": "0% 50%" },
          "50%": { "background-position": "100% 50%" },
        },
      },
    },
  },
  plugins: [],
};
