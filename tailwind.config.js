/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F8F1E0',
        // Emerald (#059669) là màu chủ đạo; dùng tông đậm cho chữ nhỏ để đạt AA
        brand: { DEFAULT: '#059669', dark: '#047857', darker: '#065F46', light: '#34D399' },
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', '"Times New Roman"', 'serif'],
      },
    },
  },
  plugins: [],
};
