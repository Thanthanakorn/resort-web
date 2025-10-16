import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        resort: {
          primary: '#3B7A57',
          secondary: '#F2B880',
          accent: '#E2DCC5',
          dark: '#2F4F4F'
        }
      },
      fontFamily: {
        heading: ['"Noto Sans Thai"', 'sans-serif'],
        body: ['"Prompt"', 'sans-serif']
      }
    }
  },
  plugins: []
};

export default config;
