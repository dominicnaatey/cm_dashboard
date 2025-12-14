import type { Config } from "tailwindcss";
import nextAdminPreset from "@premieroctet/next-admin/preset";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@premieroctet/next-admin/dist/**/*.{js,ts,jsx,tsx}",
  ],
  presets: [nextAdminPreset],
  darkMode: "class",
  theme: {
    extend: {},
  },
  plugins: [],
};
export default config;
