/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./src/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': '475px',
        '3xl': '1600px',
        '4xl': '1920px',
      },
    },
  },
  safelist: [
    'bg-black',
    'text-white',
    'text-gray-900',
    'bg-white',
    'bg-white/95',
    'bg-white/10',
    'text-white/85',
    'text-white/90',
    'text-white/75',
    'border-white/10',
    'border-white/20',
    'border-white/40',
    'from-orange-400',
    'to-yellow-400',
    'hover:from-orange-500',
    'hover:to-yellow-500',
    'focus:ring-white/20',
    'backdrop-blur-2xl',
    'placeholder:text-gray-500'
  ],
  plugins: [],
}
