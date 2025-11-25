/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cyber-black': '#0a0b14',
        'cyber-gray': '#131521',
        'neon-blue': '#3b82f6',
        'neon-purple': '#8b5cf6',
      }
    },
  },
  plugins: [],
}