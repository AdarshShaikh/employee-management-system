import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './context/**/*.{ts,tsx}', './services/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#202124',
        brand: '#176B87',
        mint: '#38A169',
        coral: '#E76F51'
      },
      boxShadow: {
        soft: '0 14px 45px rgba(32,33,36,0.08)'
      }
    }
  },
  plugins: []
};

export default config;
