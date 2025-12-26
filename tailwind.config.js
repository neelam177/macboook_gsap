/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./componenets/**/*.{js,ts,jsx,tsx,mdx}", // Note: keeping your typo in folder name
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0071e3",
        "dark-100": "#86868b",
        "dark-200": "#2e2e30",
        "light-100": "#adb5bd",
      },
      fontFamily: {
        regular: ["Regular", "sans-serif"],
        medium: ["Medium", "sans-serif"],
        semibold: ["SemiBold", "sans-serif"],
        bold: ["Bold", "sans-serif"],
      },
      maxWidth: {
        "2xs": "16rem",
      },
      zIndex: {
        "1": "1",
        "2": "2",
        "3": "3",
      },
      scale: {
        "150": "1.5",
      },
      width: {
        "7xl": "80rem",
      },
      height: {
        "dvh": "100dvh",
      },
      ringWidth: {
        "5": "5px",
      },
    },
  },
  plugins: [],
};

