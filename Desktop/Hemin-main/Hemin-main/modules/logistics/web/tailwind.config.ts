import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        hemin: {
          50: '#f0f4fd',
          100: '#e6eef9',
          200: '#c4d5f2',
          300: '#a1bceb',
          400: '#5e8fe0',
          500: '#3159d9',
          600: '#2446c3',
          700: '#1d36a3',
          800: '#182a82',
          900: '#131f5d',
        },
        status: {
          success: '#10b981',
          warning: '#f59e0b',
          danger: '#ef4444',
          info: '#3b82f6',
        },
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      maxHeight: {
        '70vh': '70vh',
        '80vh': '80vh',
      },
      fontSize: {
        xs: ['0.75rem', { lineHeight: '1rem' }],
        sm: ['0.875rem', { lineHeight: '1.25rem' }],
        base: ['1rem', { lineHeight: '1.5rem' }],
        lg: ['1.125rem', { lineHeight: '1.75rem' }],
        xl: ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
      },
      borderRadius: {
        DEFAULT: '0.375rem',
      },
    },
  },
  plugins: [],
};

export default config;
