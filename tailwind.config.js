/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Deep obsidian canvas shades
        obsidian: {
          DEFAULT: '#0B0C10',
          base: '#0B0C10',
          surface: '#12131C',
          card: '#1A1C24',
          low: '#1B1D25',
          border: '#2A2E3D',
          hover: '#313647',
        },
        // Brushed Copper metallic accents
        copper: {
          DEFAULT: '#C5A059',
          light: '#DFBE7B',
          dark: '#A6823C',
          amber: '#E2B13C',
        },
        // Neutral luxury slates
        slate: {
          text: '#F5F6F7',
          muted: '#8B95A5',
          light: '#DFE2E6',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
      },
      boxShadow: {
        'glow-copper': '0 0 15px rgba(197, 160, 89, 0.15)',
        'glow-amber': '0 0 20px rgba(226, 177, 60, 0.25)',
      },
      transitionTimingFunction: {
        'luxury': 'cubic-bezier(0.16, 1, 0.3, 1)',
      }
    },
  },
  plugins: [],
}
