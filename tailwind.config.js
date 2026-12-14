/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        zerobriks: {
          maroon: '#760517',
          maroonDark: '#5A0311',
          gold: '#A57F38',
          charcoal: '#595957',
          cream: '#FAF7F2',
          ivory: '#FFFDF9',
          border: '#E8DFD1',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
