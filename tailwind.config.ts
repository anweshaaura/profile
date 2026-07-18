import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0A2540",
        sky: "#38BDF8",
        mist: "#F4FBFF",
        lavender: "#C4B5FD",
        ink: "#132238"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        premium: "0 24px 70px rgba(10, 37, 64, 0.12)",
        glow: "0 18px 60px rgba(56, 189, 248, 0.22)"
      },
      backgroundImage: {
        "premium-light":
          "radial-gradient(circle at top left, rgba(56, 189, 248, 0.24), transparent 30%), radial-gradient(circle at 85% 10%, rgba(196, 181, 253, 0.28), transparent 26%), linear-gradient(135deg, #ffffff 0%, #f4fbff 52%, #eef7ff 100%)",
        "premium-dark":
          "radial-gradient(circle at top left, rgba(56, 189, 248, 0.16), transparent 30%), radial-gradient(circle at 85% 10%, rgba(196, 181, 253, 0.15), transparent 26%), linear-gradient(135deg, #071827 0%, #0a2540 58%, #111827 100%)"
      }
    }
  },
  plugins: []
};

export default config;
