/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Neutral / charcoal ramp
        ink: {
          50: '#f5f5f7',
          100: '#e5e5e8',
          200: '#c9c9cf',
          300: '#9a9aa6',
          400: '#6b6b78',
          500: '#494955',
          600: '#33333d',
          700: '#23232b',
          800: '#16161c',
          900: '#0c0c10',
          950: '#060608',
        },
        // Electric accent
        volt: {
          50: '#eefcff',
          100: '#d4f8ff',
          200: '#aaf0ff',
          300: '#6ee4ff',
          400: '#2fd0ff',
          500: '#06b8e6',
          600: '#0293c0',
          700: '#047499',
          800: '#0a5d7d',
          900: '#0e4d68',
        },
        // Secondary cool
        steel: {
          400: '#8a9bb4',
          500: '#5d7191',
          600: '#41526e',
        },
        // Semantic
        success: '#3ddc97',
        warning: '#ffb547',
        error: '#ff5a5f',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
