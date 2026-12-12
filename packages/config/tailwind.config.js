/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    '../../apps/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/ui/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0A0A0A',
        surface: '#141414',
        'surface-border': '#2A2A2A',
        primary: '#D4AF37',
        'primary-hover': '#B5952F',
        'text-main': '#F5F5F5',
        'text-muted': '#A3A3A3',
        success: '#10B981',
        error: '#EF4444',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'studio-card': '0 12px 36px -16px rgba(0, 0, 0, 0.85)',
        'studio-gold': '0 8px 28px -8px rgba(212, 175, 55, 0.35)',
      },
      borderColor: {
        subtle: '#2A2A2A',
      },
    },
  },
  plugins: [],
};
