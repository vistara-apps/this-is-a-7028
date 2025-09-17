/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220, 60%, 50%)',
        accent: 'hsl(130, 60%, 50%)',
        bg: 'hsl(220, 24%, 96%)',
        surface: 'hsl(220, 24%, 99%)',
        textPrimary: 'hsl(220, 24%, 10%)',
        textSecondary: 'hsl(220, 24%, 40%)',
        warm: {
          50: '#fef7ed',
          100: '#fef3e2',
          200: '#fce4c4',
          300: '#f9d09b',
          400: '#f5b370',
          500: '#f1954d',
          600: '#e2782c',
          700: '#bb5f22',
          800: '#954a21',
          900: '#783e1f',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'full': '9999px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(220, 24%, 10%, 0.12)',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}