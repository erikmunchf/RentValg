/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'eco-green': '#22c55e',
        'eco-blue': '#3b82f6',
        'eco-light-green': '#86efac',
        'eco-light-blue': '#93c5fd',
        'traffic-red': '#ef4444',
        'traffic-yellow': '#f59e0b',
        'traffic-green': '#10b981',
      },
    },
  },
  plugins: [],
}
