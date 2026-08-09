import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        barca: {
          red: "#A50044",
          blue: "#004D98",
          gold: "#EDBB00",
          dark: "#0A0E1A",
          panel: "#111827",
          cream: "#F8FAFC",
          muted: "#94A3B8",
        },
      },
      backgroundImage: {
        "blaugrana-gradient": "linear-gradient(135deg, #A50044 0%, #004D98 100%)",
        "gold-gradient": "linear-gradient(135deg, #FFE066 0%, #EDBB00 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
