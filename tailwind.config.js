/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0F4C5C",
        secondary: "#1FA2A6",
        accent: "#F59E0B",
        dark: "#083344",
        light: "#F8FAFC",
      },
    },
  },
};
