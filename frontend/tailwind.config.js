/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
  important: true, // Important for Vuetify compatibility
  corePlugins: {
    preflight: false, // Disable Tailwind's reset to avoid conflicts with Vuetify
  },
}
