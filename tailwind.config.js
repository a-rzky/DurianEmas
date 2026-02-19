/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts}'],
  theme: {
    extend: {
      colors: {
        // Primary: Black shades
        ink: {
          50:  '#f5f5f5',
          100: '#e8e8e8',
          200: '#d1d1d1',
          300: '#a8a8a8',
          400: '#737373',
          500: '#4a4a4a',
          600: '#333333',
          700: '#1f1f1f',
          800: '#141414',
          900: '#0a0a0a',
          950: '#050505',
        },
        // Secondary: Gold
        gold: {
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },
        offwhite: '#fafaf8',
        cream:    '#fdf6e3',
        bark:     '#1a1a1a',
        // Keep forest as alias for dark sections (now mapped to ink)
        forest: {
          50:  '#f5f5f5',
          100: '#e8e8e8',
          200: '#d1d1d1',
          300: '#a8a8a8',
          400: '#737373',
          500: '#4a4a4a',
          600: '#333333',
          700: '#1f1f1f',
          800: '#141414',
          900: '#0a0a0a',
          950: '#050505',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Inter"', 'ui-sans-serif', 'sans-serif'],
        body:    ['"Inter"', 'ui-sans-serif', 'sans-serif'],
        accent:  ['"Outfit"', '"Inter"', 'ui-sans-serif', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 45%, #d97706 100%)',
        'dark-gradient': 'linear-gradient(160deg, #050505 0%, #0a0a0a 60%, #141414 100%)',
        'hero-gradient': 'linear-gradient(180deg, rgba(5,5,5,0.88) 0%, rgba(10,10,10,0.65) 50%, rgba(5,5,5,0.95) 100%)',
        'gold-shine':    'linear-gradient(105deg, #fbbf24 0%, #fde68a 40%, #f59e0b 60%, #fbbf24 100%)',
      },
    },
  },
  plugins: [],
}