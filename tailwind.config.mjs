/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        background: '#0D0D12',
        surface: '#141419',
        card: '#1A1A22',
        'card-border': 'rgba(255, 255, 255, 0.08)',
        netflixRed: '#E50914',
        netflixRedHover: '#B80710',
        textPrimary: '#F5F5F1',
        textSecondary: '#808080',
      },
      fontFamily: {
        sans: ['Inter', 'Satoshi', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 25px rgba(229, 9, 20, 0.4)',
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      }
    },
  },
  plugins: [],
}
