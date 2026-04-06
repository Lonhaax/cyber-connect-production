import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg:      '#050a0e',
          bg2:     '#0a1520',
          bg3:     '#0d1e2e',
          cyan:    '#00f0ff',
          magenta: '#ff00aa',
          green:   '#00ff88',
          yellow:  '#f0e040',
          text:    '#c8dce8',
          dim:     '#6a8fa8',
        },
      },
      fontFamily: {
        mono:  ['"Share Tech Mono"', 'monospace'],
        head:  ['Orbitron', 'sans-serif'],
        body:  ['Rajdhani', 'sans-serif'],
      },
      boxShadow: {
        glow:    '0 0 20px rgba(0, 240, 255, 0.4)',
        'glow-lg': '0 0 60px rgba(0, 240, 255, 0.2)',
        'glow-mg': '0 0 20px rgba(255, 0, 170, 0.4)',
      },
      animation: {
        blink:  'blink 1.1s step-end infinite',
        ping2:  'ping2 2s cubic-bezier(0,0,0.2,1) infinite',
        ticker: 'ticker 28s linear infinite',
        glitch: 'glitch 4s infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%':       { opacity: '0' },
        },
        ping2: {
          '0%':   { transform: 'scale(1)',   opacity: '1' },
          '100%': { transform: 'scale(3.5)', opacity: '0' },
        },
        ticker: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
