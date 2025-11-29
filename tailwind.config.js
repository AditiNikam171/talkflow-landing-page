// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Add your custom theme colors here, e.g., for NovaSync's accent
      colors: {
        'nova-blue': '#4F46E5', // A vibrant accent color
      },
    },
  },
  plugins: [],
}