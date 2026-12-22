/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        obsidian: '#04060e',
        navy: {
          950: '#050814',
          900: '#0a1026',
          800: '#101836',
          700: '#18244d',
        },
        electric: {
          cyan: '#22d3ee',
          blue: '#3b82f6',
          purple: '#a855f7',
          violet: '#8b5cf6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 36px -10px rgba(34, 211, 238, 0.45), 0 0 24px -12px rgba(168, 85, 247, 0.4)',
        'glow-purple': '0 0 40px -10px rgba(168, 85, 247, 0.5)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
