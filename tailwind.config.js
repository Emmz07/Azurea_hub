module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}'
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        neon: '#00FF7F',
        gold: '#D4AF37',
        jet: '#0b0b0b',
        charcoal: '#0f1724'
      },
      boxShadow: {
        'neon-green': '0 8px 30px rgba(0,255,127,0.12), 0 2px 6px rgba(0,255,127,0.08)'
      },
      fontFamily: {
        display: ['"Orbitron"', 'ui-sans-serif', 'system-ui']
      }
    }
  },
  plugins: [],
}
