/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          300: '#fde68a',
          400: '#fce8a2',
          500: '#d4af37',
          600: '#b89325',
          700: '#947214',
        },
        obsidian: {
          900: '#070a0f',
          800: '#0d111a',
          700: '#141a26',
          600: '#1c2436',
        }
      }
    },
  },
  plugins: [],
};
