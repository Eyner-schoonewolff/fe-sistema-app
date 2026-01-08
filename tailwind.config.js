/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#4f46e5',
          dark: '#4338ca',
        },
        secondary: '#6366f1',
        dark: {
          DEFAULT: '#1e293b',
          '2': '#334155',
        },
        'body-color': {
          DEFAULT: '#64748b',
          dark: '#94a3b8',
        },
        gray: {
          1: '#f8fafc',
          2: '#f1f5f9',
          3: '#e2e8f0',
          4: '#cbd5e1',
          5: '#94a3b8',
          6: '#64748b',
          7: '#475569',
          8: '#334155',
          9: '#1e293b',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
