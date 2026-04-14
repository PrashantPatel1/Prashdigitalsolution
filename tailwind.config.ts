import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#0f172a',
        accent: '#38bdf8',
        surface: '#f8fafc'
      }
    }
  },
  plugins: []
};

export default config;
