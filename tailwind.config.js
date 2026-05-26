/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        emerald: { 500: "#10B981" },
        teal: { 500: "#14B8A6" },
        dark: { bg: "#0A1512", card: "#0F1F1A", border: "#1A332B", hover: "#152B23" },
      },
    },
  },
  plugins: [],
};
