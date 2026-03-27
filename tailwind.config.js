/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        'theme-black': '#1c1c22',
        'theme-black2': '#2a2a33',
        'theme-green': '#00ff99',
        'theme-green2': '#00e187',
      },
      fontFamily: {
        'main': ['"MainFont"', 'Roboto', 'sans-serif'],
        'roboto': ['Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
};
