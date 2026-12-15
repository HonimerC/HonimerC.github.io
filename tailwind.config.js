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
        // Naranja de marca Tonalisimo (CTA / acentos)
        primary: {
          50: '#fef7ee',
          100: '#fdedd6',
          200: '#fad8ad',
          300: '#f6be7a',
          400: '#f19d45',
          500: '#ed821e',
          600: '#e06813',
          700: '#b94f10',
          800: '#923f14',
          900: '#763515',
          950: '#3f1708',
        },
        // Vino / vino tinto de marca Tonalisimo (fondos oscuros)
        wine: {
          50: '#fbf3f7',
          100: '#f6e4ed',
          200: '#efc9da',
          300: '#e2a3bf',
          400: '#cf7299',
          500: '#b94a78',
          600: '#9a2f5c',
          700: '#7c2249',
          800: '#661d3c',
          900: '#4a1230',
          950: '#2d0a1d',
        },
        // Dorado / ámbar (destacados y promos)
        gold: {
          50: '#fefaf0',
          100: '#fdf2d9',
          200: '#fae5b0',
          300: '#f6d27d',
          400: '#f1bc4b',
          500: '#eda926',
          600: '#d18a16',
          700: '#a96712',
          800: '#885217',
          900: '#714417',
        },
        // Crema (fondos claros)
        cream: {
          50: '#fffdf8',
          100: '#fdf9ef',
          200: '#fdf6e3',
          300: '#f9edcf',
          400: '#f3dfb3',
        },
        // Neutros cálidos
        dark: {
          50: '#faf7f5',
          100: '#f3ede9',
          200: '#e7dbd5',
          300: '#d4bfb6',
          400: '#b1948a',
          500: '#8d6e64',
          600: '#6e534b',
          700: '#513b35',
          800: '#382722',
          900: '#241815',
          950: '#150d0b',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
      },
      container: {
        center: true,
        padding: '1.5rem',
        screens: {
          sm: '640px',
          md: '768px',
          lg: '1024px',
          xl: '1280px',
          '2xl': '1400px',
        },
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
}
