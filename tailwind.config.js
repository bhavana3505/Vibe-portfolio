/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#000000",
        secondary: "#0ea5e9",
        accent: "#f9fafb"
      },
      fontFamily: {
        heading: ["'Fjalla One'", "system-ui", "sans-serif"],
        script: ["'Dancing Script'", "cursive"],
        body: ["system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 45px rgba(15, 23, 42, 0.55)"
      }
    }
  },
  plugins: []
};

