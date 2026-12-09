/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        milk: '#F5F0E8',
        coffee: '#6B4226',
        espresso: '#29211D',
        sand: '#D8C3A5',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      maxWidth: { site: '1240px' },
      boxShadow: {
        soft: '0 24px 60px -24px rgba(41,33,29,0.35)',
        card: '0 10px 30px -12px rgba(41,33,29,0.25)',
      },
    },
  },
  plugins: [],
}
