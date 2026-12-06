/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Barlow Condensed"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#fef7ee',
          100: '#fdecd3',
          200: '#fad6a5',
          300: '#f6b96d',
          400: '#f19434',
          500: '#ec7717',
          600: '#d45c10',
          700: '#b0440e',
          800: '#8d3712',
          900: '#732f11',
          950: '#3d1507',
        },
        night: {
          50: '#f4f6f8',
          100: '#e4e9ef',
          200: '#cbd3e0',
          300: '#a2b3c9',
          400: '#728dad',
          500: '#517194',
          600: '#3f5a7b',
          700: '#354964',
          800: '#2f3e54',
          900: '#17263a',
          950: '#0d1828',
        },
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        truck: {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(12px)' },
        },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        'fade-up': 'fade-up 0.7s ease-out both',
        truck: 'truck 2.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
