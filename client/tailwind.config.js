/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F52BA',
          light: '#3b82f6',
          dark: '#0a3a82',
        },
        secondary: {
          DEFAULT: '#14B8A6',
          light: '#2dd4bf',
          dark: '#0f766e',
        },
        accent: {
          DEFAULT: '#8B5CF6',
          light: '#a78bfa',
          dark: '#6d28d9',
        },
        success: '#22C55E',
        warning: '#F59E0B',
        danger: '#EF4444',
        bgLight: '#F8FAFC',
        bgDark: '#0B0F19',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
        'glass-hover': '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
        'glass-dark': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      backdropFilter: {
        'none': 'none',
        'blur': 'blur(20px)',
      },
    },
  },
  plugins: [],
}
