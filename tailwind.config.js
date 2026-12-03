/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F3F5F2',
        sheet: '#FFFFFF',
        ink: '#12201B',
        muted: '#52615A',
        rule: '#CBD3CE',
        pine: { DEFAULT: '#0B5D4B', deep: '#083F33', night: '#0A2E27', wash: '#E2EEE9' },
        stamp: { DEFAULT: '#5B3FD1', wash: '#ECE8FB' },
      },
      fontFamily: {
        sans: ['"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
        kufi: ['"Noto Kufi Arabic Variable"', '"Noto Kufi Arabic"', '"IBM Plex Sans Arabic"', 'sans-serif'],
      },
      boxShadow: {
        sheet: '0 1px 2px rgb(18 32 27 / 0.06), 0 18px 40px -24px rgb(18 32 27 / 0.35)',
      },
    },
  },
  plugins: [],
};
