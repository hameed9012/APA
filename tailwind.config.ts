import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0D1B3E",
        "navy-dk": "#060D1F",
        "navy-md": "#152A56",
        "navy-lt": "#223C6A",
        gold: "#C9A84C",
        "gold-dk": "#967729",
        "gold-lt": "#EDDBAF",
        cream: "#FAF7EF",
        steel: "#8FA9C8",
      },
    },
  },
  plugins: [],
};
export default config;
