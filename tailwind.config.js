/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563EB',
          light: '#60A5FA',
          dark: '#1E40AF',
        },
        background: '#F0F7FF',
        success: {
          DEFAULT: '#34D399',
          dark: '#059669',
        },
        warning: '#D97706',
        text: {
          primary: '#1E293B',
          secondary: '#64748B',
          muted: '#94A3B8',
        },
        border: '#CBD5E1',
      },
      borderRadius: {
        'card': '16px',
        'button': '10px',
        'tag': '20px',
      },
      boxShadow: {
        'card': '0 2px 8px rgba(37, 99, 235, 0.08)',
      },
    },
  },
  plugins: [],
}