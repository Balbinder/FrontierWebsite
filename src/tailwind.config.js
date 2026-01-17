/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      // Your custom inline animations (shimmer, float, etc.)
      // are defined in <style> tags within your JSX,
      // so they will work automatically without config here.
    },
  },
  plugins: [require("tailwindcss-animate")],
};
