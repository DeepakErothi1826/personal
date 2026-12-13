/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        parchment: '#F4EFE6',
        kraft: '#C8B296',
        'kraft-dark': '#A68D6F',
        cardstock: '#FAF7F2',
        midnight: '#141B24',
        espresso: '#2B2623',
        sepia: '#6E6259',
        brass: '#B8925A',
        crimson: '#7A2E2E',
        blush: '#C86D6D',
        moss: '#1E2A26',
      },
      fontFamily: {
        script: ['"Caveat"', 'cursive'],
        apple: ['"Homemade Apple"', 'cursive'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        typewriter: ['"Special Elite"', '"Courier Prime"', 'monospace'],
        courier: ['"Courier Prime"', 'monospace'],
      },
      boxShadow: {
        polaroid:
          '0 10px 25px -5px rgba(43, 38, 35, 0.22), 0 4px 10px -2px rgba(43, 38, 35, 0.12)',
        'polaroid-hover':
          '0 24px 42px -8px rgba(43, 38, 35, 0.34), 0 10px 18px -4px rgba(43, 38, 35, 0.18)',
        'paper-sheet':
          '0 14px 36px rgba(43, 38, 35, 0.18), 0 2px 8px rgba(43, 38, 35, 0.08)',
        'wax-seal':
          'inset 0 2px 5px rgba(255, 255, 255, 0.28), inset 0 -4px 8px rgba(38, 8, 8, 0.65), 0 6px 14px rgba(43, 38, 35, 0.38)',
      },
    },
  },
  plugins: [],
};
