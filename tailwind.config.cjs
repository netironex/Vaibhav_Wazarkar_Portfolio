/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#050816',
        'bg-secondary': '#0f0f23',
        'bg-tertiary': '#151030',
        'accent-green': '#00ff88',
        'accent-blue': '#00bfff',
        'accent-pink': '#ff006e',
        'text-primary': '#f3f3f3',
        'text-secondary': '#aaa6c3',
        'border-color': '#333333',
        'status-online': '#00ff88',
        'status-error': '#ff0055',
      },
      fontFamily: {
        'mono': ['Space Mono', 'Courier New', 'monospace'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'code': ['Fira Code', 'Source Code Pro', 'monospace'],
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'type': 'type 3.5s steps(40, end)',
        'blink': 'blink 0.7s infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 20px rgba(0, 255, 136, 0.5)' },
          '50%': { opacity: '0.8', boxShadow: '0 0 30px rgba(0, 255, 136, 0.8)' },
        },
        'type': {
          'from': { width: '0' },
          'to': { width: '100%' },
        },
        'blink': {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(to right, #333333 1px, transparent 1px), linear-gradient(to bottom, #333333 1px, transparent 1px)',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(0, 255, 136, 0.3)',
        'glow-blue': '0 0 20px rgba(0, 191, 255, 0.3)',
        'glow-pink': '0 0 20px rgba(255, 0, 110, 0.3)',
      },
    },
  },
  plugins: [],
}
